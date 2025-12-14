import type { Article } from "@shared/schema";

const API_BASE = "/api";

// Article APIs
export async function getArticles(params?: {
  tag?: string;
  sort?: "latest" | "trending";
  limit?: number;
  offset?: number;
}): Promise<Article[]> {
  const query = new URLSearchParams();
  if (params?.tag) query.set("tag", params.tag);
  if (params?.sort) query.set("sort", params.sort);
  if (params?.limit) query.set("limit", params.limit.toString());
  if (params?.offset) query.set("offset", params.offset.toString());
  
  const url = `${API_BASE}/articles${query.toString() ? `?${query}` : ""}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch articles");
  return res.json();
}

export async function getArticleBySlug(slug: string): Promise<Article> {
  const res = await fetch(`${API_BASE}/articles/${slug}`);
  if (!res.ok) throw new Error("Article not found");
  return res.json();
}

export async function incrementViewCount(slug: string): Promise<void> {
  await fetch(`${API_BASE}/articles/${slug}/view`, { method: "POST" });
}

export async function searchArticles(query: string): Promise<Article[]> {
  const res = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error("Search failed");
  return res.json();
}

export async function getArticlesByTag(tag: string): Promise<Article[]> {
  const res = await fetch(`${API_BASE}/tags/${tag}`);
  if (!res.ok) throw new Error("Failed to fetch articles by tag");
  return res.json();
}

// Admin APIs
export async function login(username: string, password: string) {
  const res = await fetch(`${API_BASE}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || "Login failed");
  }
  return res.json();
}

export async function logout() {
  const res = await fetch(`${API_BASE}/admin/logout`, { method: "POST" });
  if (!res.ok) throw new Error("Logout failed");
  return res.json();
}

export async function checkAuth() {
  const res = await fetch(`${API_BASE}/admin/me`);
  if (!res.ok) throw new Error("Auth check failed");
  return res.json();
}

export async function getAdminArticles(params?: {
  status?: "draft" | "published";
  sort?: "latest" | "trending";
}): Promise<Article[]> {
  const query = new URLSearchParams();
  if (params?.status) query.set("status", params.status);
  if (params?.sort) query.set("sort", params.sort);
  
  const url = `${API_BASE}/admin/articles${query.toString() ? `?${query}` : ""}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch admin articles");
  return res.json();
}

export async function createArticle(article: any): Promise<Article> {
  const res = await fetch(`${API_BASE}/admin/articles`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(article),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || "Failed to create article");
  }
  return res.json();
}

export async function updateArticle(id: number, article: any): Promise<Article> {
  const res = await fetch(`${API_BASE}/admin/articles/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(article),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || "Failed to update article");
  }
  return res.json();
}

export async function deleteArticle(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/admin/articles/${id}`, { method: "DELETE" });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || "Failed to delete article");
  }
}
