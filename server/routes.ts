import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertArticleSchema, updateArticleSchema, insertUserSchema } from "@shared/schema";
import { fromError } from "zod-validation-error";
import bcrypt from "bcrypt";

// Type declarations for session
declare module 'express-session' {
  interface SessionData {
    userId?: string;
    username?: string;
  }
}

// Authentication middleware
function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Authentication required" });
  }
  next();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // ============ PUBLIC ROUTES ============
  
  // Get published articles (with optional filters)
  app.get("/api/articles", async (req, res) => {
    try {
      const { tag, sort, limit, offset } = req.query;
      const articles = await storage.getArticles({
        status: "published",
        tag: tag as string | undefined,
        sort: (sort as "latest" | "trending") || "latest",
        limit: limit ? parseInt(limit as string) : 50,
        offset: offset ? parseInt(offset as string) : 0,
      });
      res.json(articles);
    } catch (error) {
      console.error("Error fetching articles:", error);
      res.status(500).json({ error: "Failed to fetch articles" });
    }
  });

  // Get single article by slug
  app.get("/api/articles/:slug", async (req, res) => {
    try {
      const article = await storage.getArticleBySlug(req.params.slug);
      if (!article) {
        return res.status(404).json({ error: "Article not found" });
      }
      res.json(article);
    } catch (error) {
      console.error("Error fetching article:", error);
      res.status(500).json({ error: "Failed to fetch article" });
    }
  });

  // Increment view count
  app.post("/api/articles/:slug/view", async (req, res) => {
    try {
      const article = await storage.getArticleBySlug(req.params.slug);
      if (!article) {
        return res.status(404).json({ error: "Article not found" });
      }
      await storage.incrementViewCount(article.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error incrementing view count:", error);
      res.status(500).json({ error: "Failed to update view count" });
    }
  });

  // Search articles
  app.get("/api/search", async (req, res) => {
    try {
      const { q } = req.query;
      if (!q || typeof q !== "string") {
        return res.status(400).json({ error: "Query parameter 'q' is required" });
      }
      const articles = await storage.searchArticles(q);
      res.json(articles);
    } catch (error) {
      console.error("Error searching articles:", error);
      res.status(500).json({ error: "Failed to search articles" });
    }
  });

  // Get articles by tag
  app.get("/api/tags/:tag", async (req, res) => {
    try {
      const articles = await storage.getArticlesByTag(req.params.tag);
      res.json(articles);
    } catch (error) {
      console.error("Error fetching articles by tag:", error);
      res.status(500).json({ error: "Failed to fetch articles" });
    }
  });

  // ============ ADMIN AUTH ROUTES ============

  // Admin login
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required" });
      }

      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      req.session.userId = user.id;
      req.session.username = user.username;
      
      res.json({ 
        success: true, 
        user: { 
          id: user.id, 
          username: user.username 
        } 
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  // Admin logout
  app.post("/api/admin/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Logout failed" });
      }
      res.json({ success: true });
    });
  });

  // Check auth status
  app.get("/api/admin/me", (req, res) => {
    if (req.session.userId) {
      res.json({ 
        authenticated: true, 
        user: { 
          id: req.session.userId, 
          username: req.session.username 
        } 
      });
    } else {
      res.json({ authenticated: false });
    }
  });

  // ============ ADMIN ARTICLE ROUTES (Protected) ============

  // Get all articles (including drafts) - Admin only
  app.get("/api/admin/articles", requireAuth, async (req, res) => {
    try {
      const { status, sort, limit, offset } = req.query;
      const articles = await storage.getArticles({
        status: status as "draft" | "published" | undefined,
        sort: (sort as "latest" | "trending") || "latest",
        limit: limit ? parseInt(limit as string) : 50,
        offset: offset ? parseInt(offset as string) : 0,
      });
      res.json(articles);
    } catch (error) {
      console.error("Error fetching admin articles:", error);
      res.status(500).json({ error: "Failed to fetch articles" });
    }
  });

  // Get single article by ID - Admin only
  app.get("/api/admin/articles/:id", requireAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const article = await storage.getArticleById(id);
      if (!article) {
        return res.status(404).json({ error: "Article not found" });
      }
      res.json(article);
    } catch (error) {
      console.error("Error fetching article:", error);
      res.status(500).json({ error: "Failed to fetch article" });
    }
  });

  // Create article - Admin only
  app.post("/api/admin/articles", requireAuth, async (req, res) => {
    try {
      const validationResult = insertArticleSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        const errorMessage = fromError(validationResult.error).toString();
        return res.status(400).json({ error: errorMessage });
      }

      const article = await storage.createArticle(validationResult.data);
      res.status(201).json(article);
    } catch (error: any) {
      console.error("Error creating article:", error);
      if (error.code === '23505') { // Unique constraint violation
        return res.status(409).json({ error: "Article with this slug already exists" });
      }
      res.status(500).json({ error: "Failed to create article" });
    }
  });

  // Update article - Admin only
  app.patch("/api/admin/articles/:id", requireAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validationResult = updateArticleSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        const errorMessage = fromError(validationResult.error).toString();
        return res.status(400).json({ error: errorMessage });
      }

      const article = await storage.updateArticle(id, validationResult.data);
      if (!article) {
        return res.status(404).json({ error: "Article not found" });
      }
      
      res.json(article);
    } catch (error: any) {
      console.error("Error updating article:", error);
      if (error.code === '23505') {
        return res.status(409).json({ error: "Article with this slug already exists" });
      }
      res.status(500).json({ error: "Failed to update article" });
    }
  });

  // Delete article - Admin only
  app.delete("/api/admin/articles/:id", requireAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteArticle(id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Article not found" });
      }
      
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting article:", error);
      res.status(500).json({ error: "Failed to delete article" });
    }
  });

  // ============ UTILITY ROUTE (Create admin user - for setup) ============
  app.post("/api/setup/admin", async (req, res) => {
    try {
      // Check if any users exist
      const existingUsers = await storage.getArticles({ limit: 1 });
      const adminUsername = process.env.ADMIN_USERNAME || "admin";
      const existingAdmin = await storage.getUserByUsername(adminUsername);
      
      if (existingAdmin) {
        return res.status(400).json({ error: "Admin user already exists" });
      }

      const validationResult = insertUserSchema.safeParse(req.body);
      if (!validationResult.success) {
        const errorMessage = fromError(validationResult.error).toString();
        return res.status(400).json({ error: errorMessage });
      }

      const hashedPassword = await bcrypt.hash(validationResult.data.password, 10);
      const user = await storage.createUser({
        username: validationResult.data.username,
        password: hashedPassword,
      });

      res.status(201).json({ 
        success: true, 
        user: { 
          id: user.id, 
          username: user.username 
        } 
      });
    } catch (error) {
      console.error("Error creating admin user:", error);
      res.status(500).json({ error: "Failed to create admin user" });
    }
  });

  return httpServer;
}
