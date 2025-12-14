import { Link, useLocation } from "wouter";
import { LayoutDashboard, FileText, BarChart, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/articles", label: "Articles", icon: FileText },
    { href: "/admin/analytics", label: "Analytics", icon: BarChart },
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen flex bg-muted/20">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-card hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b">
           <Link href="/" className="font-serif font-black text-xl tracking-tight text-primary flex items-center">
              Kenapa<span className="text-foreground">Ini?</span>
              <span className="text-xs font-sans font-normal text-muted-foreground ml-2">Admin</span>
           </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => (
            <Link key={item.href} href={item.href} className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                location.startsWith(item.href) 
                  ? "bg-primary/10 text-primary" 
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}>
                <item.icon className="h-4 w-4" />
                {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t">
          <Link href="/admin">
            <Button variant="outline" className="w-full gap-2 justify-start text-muted-foreground hover:text-destructive hover:border-destructive/50">
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 border-b bg-card flex items-center justify-between px-8 md:hidden">
           <span className="font-bold">Admin Panel</span>
           {/* Mobile menu trigger could go here */}
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
