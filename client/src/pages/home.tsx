import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getArticles } from "@/lib/api";
import { estimateReadTime, formatDate } from "@/lib/utils";
import { Clock, ArrowUpRight, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const TOPICS = [
  { name: "Sains", slug: "sains" },
  { name: "Teknologi", slug: "teknologi" },
  { name: "Sosial", slug: "sosial" },
  { name: "Ekonomi", slug: "ekonomi" },
  { name: "Kesehatan", slug: "kesehatan" },
];

export default function Home() {
  const { data: latestArticles = [] } = useQuery({
    queryKey: ["articles", "latest"],
    queryFn: () => getArticles({ sort: "latest", limit: 10 }),
  });

  const { data: trendingArticles = [] } = useQuery({
    queryKey: ["articles", "trending"],
    queryFn: () => getArticles({ sort: "trending", limit: 3 }),
  });

  const featuredArticle = latestArticles[0];
  const otherLatest = latestArticles.slice(1, 4);

  if (!featuredArticle) {
    return (
      <div className="min-h-screen flex flex-col bg-background font-sans">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Memuat artikel...</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <Header />

      <main className="flex-1">
        <section className="container mx-auto px-4 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 group cursor-pointer">
              <Link href={`/a/${featuredArticle.slug}`}>
                <div className="relative overflow-hidden rounded-xl aspect-[16/9] mb-4 shadow-sm hover:shadow-md transition-shadow">
                  <img 
                    src={featuredArticle.coverImageUrl || "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80"} 
                    alt={featuredArticle.title} 
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm text-foreground hover:bg-background">
                      Featured
                    </Badge>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-semibold text-primary">{featuredArticle.tags[0]}</span>
                    <span>•</span>
                    <span>{estimateReadTime(featuredArticle.contentMarkdown)} read</span>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-serif font-bold leading-tight group-hover:text-primary transition-colors">
                    {featuredArticle.title}
                  </h1>
                  <p className="text-lg text-muted-foreground line-clamp-2">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-medium mt-2">
                    <span>{featuredArticle.authorName}</span>
                  </div>
                </div>
              </Link>
            </div>

            <div className="bg-secondary/30 rounded-xl p-6 h-fit border">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="h-5 w-5 text-primary" />
                <h2 className="font-serif font-bold text-xl">Trending</h2>
              </div>
              <div className="flex flex-col gap-6">
                {trendingArticles.map((article, i) => (
                  <Link key={article.id} href={`/a/${article.slug}`}>
                    <div className="group cursor-pointer">
                      <div className="flex gap-4 items-start">
                        <span className="text-3xl font-black text-muted-foreground/20 leading-none -mt-1">{i + 1}</span>
                        <div>
                          <h3 className="font-bold leading-snug mb-1 group-hover:text-primary transition-colors line-clamp-2">
                            {article.title}
                          </h3>
                          <p className="text-xs text-muted-foreground">{estimateReadTime(article.contentMarkdown)} read</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t">
                <h3 className="font-bold text-sm mb-4 uppercase tracking-wider text-muted-foreground">Topik Populer</h3>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((topic) => (
                    <Link key={topic.slug} href={`/t/${topic.slug}`}>
                      <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-3 py-1">
                        {topic.name}
                      </Badge>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-secondary/20 py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-serif font-bold">Terbaru</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {otherLatest.map((article) => (
                <Link key={article.id} href={`/a/${article.slug}`}>
                  <div className="group cursor-pointer flex flex-col h-full">
                    <div className="overflow-hidden rounded-lg aspect-[3/2] mb-4 bg-muted">
                      <img 
                        src={article.coverImageUrl || "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80"} 
                        alt={article.title} 
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <span className="font-semibold text-primary">{article.tags[0]}</span>
                      <span>•</span>
                      <Clock className="h-3 w-3" /> {estimateReadTime(article.contentMarkdown)}
                    </div>
                    <h3 className="font-serif font-bold text-xl mb-2 group-hover:text-primary transition-colors leading-tight">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">
                      {article.excerpt}
                    </p>
                    <div className="text-xs font-medium text-foreground/80">
                      {article.authorName}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
