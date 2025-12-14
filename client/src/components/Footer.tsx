import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="font-serif font-black text-xl tracking-tight text-primary">
              Kenapa<span className="text-foreground">Ini?</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Platform explainer untuk memahami dunia di sekitar kita. Dari fenomena viral hingga sains rumit, dijelaskan dengan sederhana.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif font-bold mb-4">Topik</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/t/sains" className="hover:text-primary">Sains & Alam</Link></li>
              <li><Link href="/t/teknologi" className="hover:text-primary">Teknologi</Link></li>
              <li><Link href="/t/sosial" className="hover:text-primary">Sosial & Budaya</Link></li>
              <li><Link href="/t/ekonomi" className="hover:text-primary">Ekonomi</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold mb-4">Tentang</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Tentang Kami</a></li>
              <li><a href="#" className="hover:text-primary">Panduan Penulis</a></li>
              <li><a href="#" className="hover:text-primary">Karir</a></li>
              <li><a href="#" className="hover:text-primary">Kontak</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Dapatkan penjelasan terbaru setiap minggu.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email kamu" 
                className="flex-1 min-w-0 px-3 py-2 text-sm rounded-md border bg-background focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button className="px-4 py-2 text-sm font-semibold text-primary-foreground bg-primary rounded-md hover:bg-primary/90 transition-colors">
                Langganan
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} KenapaIni? Media. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
