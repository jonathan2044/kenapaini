import { useLocation, Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MOCK_ARTICLES } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon } from "lucide-react";

export default function Search() {
  const [location] = useLocation();
  // Extract query param manually since wouter doesn't have useSearchParams
  const query = new URLSearchParams(window.location.search).get("q") || "";
  
  const results = MOCK_ARTICLES.filter(a => 
    a.title.toLowerCase().includes(query.toLowerCase()) || 
    a.excerpt.toLowerCase().includes(query.toLowerCase()) ||
    a.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
  );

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
                onChange={(e) => {
                  // Simple live search effect could go here, but for now we just rely on the form submit in Header
                  // or Enter key if we wrapped this.
                }}
              />
              <SearchIcon className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
           </div>
        </div>

        <div className="space-y-8">
           <h2 className="text-muted-foreground font-medium border-b pb-4">
             Menampilkan {results.length} hasil untuk "{query}"
           </h2>

           {results.length > 0 ? (
             <div className="grid gap-8">
               {results.map(article => (
                 <Link key={article.id} href={`/a/${article.slug}`}>
                   <div className="group cursor-pointer flex flex-col md:flex-row gap-6 items-start">
                      <div className="w-full md:w-48 aspect-video rounded-lg overflow-hidden bg-muted flex-shrink-0">
                         <img src={article.coverImage} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      </div>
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
           ) : (
             <div className="text-center py-12 text-muted-foreground">
               <p className="text-lg">Tidak ada artikel yang ditemukan.</p>
               <Button variant="link" onClick={() => window.history.back()}>Kembali</Button>
             </div>
           )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
