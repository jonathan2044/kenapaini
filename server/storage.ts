import { 
  type User, 
  type InsertUser, 
  type Article, 
  type InsertArticle,
  type UpdateArticle,
  users,
  articles 
} from "@shared/schema";
import { drizzle } from "drizzle-orm/node-postgres";
import { eq, desc, asc, or, ilike, sql, and } from "drizzle-orm";
import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool);

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Article methods
  getArticles(params: { 
    status?: "draft" | "published"; 
    tag?: string;
    sort?: "latest" | "trending";
    limit?: number;
    offset?: number;
  }): Promise<Article[]>;
  getArticleBySlug(slug: string): Promise<Article | undefined>;
  getArticleById(id: number): Promise<Article | undefined>;
  createArticle(article: InsertArticle): Promise<Article>;
  updateArticle(id: number, article: UpdateArticle): Promise<Article | undefined>;
  deleteArticle(id: number): Promise<boolean>;
  incrementViewCount(id: number): Promise<void>;
  searchArticles(query: string): Promise<Article[]>;
  getArticlesByTag(tag: string): Promise<Article[]>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  // Article methods
  async getArticles(params: { 
    status?: "draft" | "published"; 
    tag?: string;
    sort?: "latest" | "trending";
    limit?: number;
    offset?: number;
  }): Promise<Article[]> {
    const { status, tag, sort = "latest", limit = 50, offset = 0 } = params;
    
    let query = db.select().from(articles);
    
    const conditions = [];
    if (status) {
      conditions.push(eq(articles.status, status));
    }
    if (tag) {
      conditions.push(sql`${tag} = ANY(${articles.tags})`);
    }
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions)) as any;
    }
    
    if (sort === "trending") {
      query = query.orderBy(desc(articles.viewCount), desc(articles.publishedAt)) as any;
    } else {
      query = query.orderBy(desc(articles.publishedAt)) as any;
    }
    
    return query.limit(limit).offset(offset);
  }

  async getArticleBySlug(slug: string): Promise<Article | undefined> {
    const result = await db.select().from(articles).where(eq(articles.slug, slug)).limit(1);
    return result[0];
  }

  async getArticleById(id: number): Promise<Article | undefined> {
    const result = await db.select().from(articles).where(eq(articles.id, id)).limit(1);
    return result[0];
  }

  async createArticle(article: InsertArticle): Promise<Article> {
    const now = new Date();
    const publishedAt = article.status === "published" ? now : null;
    
    const result = await db.insert(articles).values({
      ...article,
      publishedAt,
    }).returning();
    return result[0];
  }

  async updateArticle(id: number, articleUpdate: UpdateArticle): Promise<Article | undefined> {
    const existing = await this.getArticleById(id);
    if (!existing) return undefined;
    
    const now = new Date();
    const shouldSetPublishedAt = articleUpdate.status === "published" && !existing.publishedAt;
    
    const result = await db
      .update(articles)
      .set({
        ...articleUpdate,
        publishedAt: shouldSetPublishedAt ? now : existing.publishedAt,
      })
      .where(eq(articles.id, id))
      .returning();
    
    return result[0];
  }

  async deleteArticle(id: number): Promise<boolean> {
    const result = await db.delete(articles).where(eq(articles.id, id)).returning();
    return result.length > 0;
  }

  async incrementViewCount(id: number): Promise<void> {
    await db
      .update(articles)
      .set({ viewCount: sql`${articles.viewCount} + 1` })
      .where(eq(articles.id, id));
  }

  async searchArticles(query: string): Promise<Article[]> {
    const searchPattern = `%${query}%`;
    return db
      .select()
      .from(articles)
      .where(
        and(
          eq(articles.status, "published"),
          or(
            ilike(articles.title, searchPattern),
            ilike(articles.excerpt, searchPattern),
            sql`EXISTS (SELECT 1 FROM unnest(${articles.tags}) tag WHERE tag ILIKE ${searchPattern})`
          )
        )
      )
      .orderBy(desc(articles.publishedAt))
      .limit(50);
  }

  async getArticlesByTag(tag: string): Promise<Article[]> {
    return db
      .select()
      .from(articles)
      .where(
        and(
          eq(articles.status, "published"),
          sql`${tag} = ANY(${articles.tags})`
        )
      )
      .orderBy(desc(articles.publishedAt))
      .limit(50);
  }
}

export const storage = new DatabaseStorage();
