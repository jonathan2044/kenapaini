import { useRoute, Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MOCK_ARTICLES } from "@/lib/mockData";
import { Clock, Calendar, Share2, Eye } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import NotFound from "./not-found";

export default function ArticlePage() {
  const [match, params] = useRoute("/a/:slug");
  
  if (!match) return <NotFound />;

  const article = MOCK_ARTICLES.find(a => a.slug === params.slug);
  
  if (!article) return <NotFound />;

  // Mock related articles (just filtering out current one)
  const relatedArticles = MOCK_ARTICLES.filter(a => a.id !== article.id).slice(0, 2);

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <Header />

      <main className="flex-1 pb-16">
        {/* Article Header */}
        <header className="pt-8 pb-8 md:pt-12 md:pb-12 bg-secondary/10 border-b">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              {article.tags.map(tag => (
                <Badge key={tag} variant="secondary" className="text-primary bg-primary/10 hover:bg-primary/20">
                  {tag}
                </Badge>
              ))}
            </div>
            
            <h1 className="text-3xl md:text-5xl font-serif font-black leading-tight mb-6 text-foreground">
              {article.title}
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto font-serif italic">
              {article.excerpt}
            </p>

            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                  {article.author.charAt(0)}
                </div>
                <span className="font-medium text-foreground">{article.author}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(article.publishedAt).toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {article.readTime}
              </div>
               <div className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                {article.views.toLocaleString()}
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 max-w-5xl mt-8 md:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content */}
          <article className="lg:col-span-8">
            <div className="rounded-xl overflow-hidden mb-10 shadow-sm">
              <img src={article.coverImage} alt={article.title} className="w-full h-auto object-cover aspect-video" />
            </div>

            <div className="prose prose-lg prose-slate dark:prose-invert max-w-none 
              prose-headings:font-serif prose-headings:font-bold prose-h1:text-4xl prose-h2:text-2xl prose-h2:mt-10 
              prose-p:leading-relaxed prose-p:text-muted-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-secondary/30 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:not-italic prose-blockquote:rounded-r-lg">
              <ReactMarkdown>{article.content}</ReactMarkdown>
            </div>

            {/* Share Section */}
            <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="font-serif font-bold text-lg">Bagikan artikel ini:</span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-2">Twitter</Button>
                <Button variant="outline" size="sm" className="gap-2">Facebook</Button>
                <Button variant="outline" size="sm" className="gap-2">WhatsApp</Button>
                <Button variant="outline" size="icon"><Share2 className="h-4 w-4" /></Button>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Author Box */}
            <div className="bg-secondary/20 p-6 rounded-xl border">
              <h3 className="font-bold font-serif mb-4 text-lg">Tentang Penulis</h3>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl flex-shrink-0">
                  {article.author.charAt(0)}
                </div>
                <div>
                  <p className="font-bold">{article.author}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Senior Explainer di KenapaIni. Menulis tentang sains dan fenomena internet.
                  </p>
                  <Button variant="link" className="p-0 h-auto mt-2 text-primary">Lihat Profil</Button>
                </div>
              </div>
            </div>

            {/* Table of Contents (Static Mock) */}
            <div className="bg-background border rounded-xl p-6 sticky top-24">
              <h3 className="font-bold font-serif mb-4 text-sm uppercase tracking-wider text-muted-foreground">Daftar Isi</h3>
              <ul className="space-y-3 text-sm">
                <li className="pl-0 border-l-2 border-primary font-medium text-primary">Pengantar</li>
                <li className="pl-3 border-l-2 border-transparent hover:border-muted-foreground/30 text-muted-foreground hover:text-foreground cursor-pointer transition-colors">Bagian Pertama</li>
                <li className="pl-3 border-l-2 border-transparent hover:border-muted-foreground/30 text-muted-foreground hover:text-foreground cursor-pointer transition-colors">Penjelasan Mendalam</li>
                <li className="pl-3 border-l-2 border-transparent hover:border-muted-foreground/30 text-muted-foreground hover:text-foreground cursor-pointer transition-colors">Kesimpulan</li>
              </ul>
            </div>

             {/* Related */}
            <div>
               <h3 className="font-bold font-serif mb-4 text-lg">Baca Juga</h3>
               <div className="space-y-4">
                 {relatedArticles.map(rel => (
                   <Link key={rel.id} href={`/a/${rel.slug}`}>
                     <div className="group cursor-pointer flex gap-3 items-start">
                        <div className="w-20 h-20 rounded-md overflow-hidden flex-shrink-0 bg-muted">
                           <img src={rel.coverImage} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">{rel.title}</h4>
                          <span className="text-xs text-muted-foreground mt-1 block">{rel.readTime} read</span>
                        </div>
                     </div>
                   </Link>
                 ))}
               </div>
            </div>
          </aside>

        </div>
      </main>

      <Footer />
    </div>
  );
}
