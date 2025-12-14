import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { searchArticles } from "@/lib/api";
import { estimateReadTime } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon } from "lucide-react";

export default function Search() {
  const query = new URLSearchParams(window.location.search).get("q") || "";
  
  const { data: results = [], isLoading } = useQuery({
    queryKey: ["search", query],
    queryFn: () => searchArticles(query),
    enabled: query.length > 0,
  });

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-serif font-bold mb-6">Pencarian</h1>
          <div className="relative max-w-xl mx-auto">
            <Input 
              defaultValue={query} 
              className="pl-10 h-12 text-lg" 
              placeholder="Cari artikel..."
            />
            <SearchIcon className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-muted-foreground font-medium border-b pb-4">
            {isLoading ? "Mencari..." : `Menampilkan ${results.length} hasil untuk "${query}"`}
          </h2>

          {!isLoading && results.length > 0 ? (
            <div className="grid gap-8">
              {results.map(article => (
                <Link key={article.id} href={`/a/${article.slug}`}>
                  <div className="group cursor-pointer flex flex-col md:flex-row gap-6 items-start">
                    {article.coverImageUrl && (
                      <div className="w-full md:w-48 aspect-video rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <img src={article.coverImageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-2 text-xs text-primary font-semibold mb-2">
                        {article.tags.map(t => <span key={t}>#{t}</span>)}
                      </div>
                      <h3 className="text-xl font-serif font-bold mb-2 group-hover:text-primary transition-colors">{article.title}</h3>
                      <p className="text-muted-foreground leading-relaxed line-clamp-2">{article.excerpt}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : !isLoading ? (
            <div className="text-center py-12 text-muted-foreground">
              <p className="text-lg">Tidak ada artikel yang ditemukan.</p>
              <Button variant="link" onClick={() => window.history.back()}>Kembali</Button>
            </div>
          ) : null}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
