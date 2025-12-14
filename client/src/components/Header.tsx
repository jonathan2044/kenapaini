import { Link, useLocation } from "wouter";
import { Search, Menu, X, Bell } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Header() {
  const [location, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/" className="font-serif font-black text-2xl tracking-tight text-primary hover:opacity-90 transition-opacity">
            Kenapa<span className="text-foreground">Ini?</span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className={cn("text-sm font-medium hover:text-primary transition-colors", location === "/" ? "text-primary" : "text-muted-foreground")}>Beranda</Link>
          <Link href="/t/sains" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Sains</Link>
          <Link href="/t/teknologi" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Teknologi</Link>
          <Link href="/t/sosial" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Sosial</Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Mobile Search Toggle */}
          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(!isSearchOpen)}>
              <Search className="h-5 w-5" />
            </Button>
          </div>

          {/* Desktop Search */}
          <form onSubmit={handleSearch} className="hidden md:flex relative w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              type="search" 
              placeholder="Cari penjelasan..." 
              className="pl-9 h-9 bg-secondary/50 border-transparent focus:bg-background focus:border-primary transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          <div className="hidden md:block">
            <Link href="/admin">
              <Button variant="ghost" size="sm" className="text-xs font-semibold">
                 Masuk
              </Button>
            </Link>
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/" className="text-lg font-medium hover:text-primary">Beranda</Link>
                <div className="h-px bg-border my-2" />
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Topik</p>
                <Link href="/t/sains" className="text-lg text-muted-foreground hover:text-primary">Sains</Link>
                <Link href="/t/teknologi" className="text-lg text-muted-foreground hover:text-primary">Teknologi</Link>
                <Link href="/t/sosial" className="text-lg text-muted-foreground hover:text-primary">Sosial</Link>
                <div className="h-px bg-border my-2" />
                <Link href="/admin" className="text-lg font-medium text-primary">Admin Login</Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Mobile Search Bar (Expandable) */}
      {isSearchOpen && (
        <div className="md:hidden border-t p-4 bg-background animate-in slide-in-from-top-2">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input 
              autoFocus
              type="search" 
              placeholder="Apa yang ingin kamu tahu?" 
              className="pl-10 w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </div>
      )}
    </header>
  );
}
