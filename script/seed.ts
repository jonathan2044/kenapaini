import { db, storage } from "../server/storage";
import { articles, users } from "../shared/schema";
import bcrypt from "bcrypt";
import { sql } from "drizzle-orm";

const MOCK_ARTICLES = [
  {
    title: "Kenapa Langit Berwarna Biru? Penjelasan Fisika Sederhana",
    slug: "kenapa-langit-berwarna-biru",
    excerpt: "Sering melihat ke atas dan bertanya-tanya? Jawabannya ada pada fenomena yang disebut Rayleigh Scattering.",
    contentMarkdown: `
# Kenapa Langit Berwarna Biru?

Pernahkah Anda bertanya-tanya mengapa langit berwarna biru di siang hari, tetapi berubah menjadi merah atau jingga saat matahari terbenam? Jawabannya bukan karena pantulan laut, melainkan karena fisika cahaya dan atmosfer bumi.

## Cahaya Putih Matahari

Cahaya dari matahari terlihat putih, tetapi sebenarnya terdiri dari semua warna pelangi. Kita bisa melihat ini jika cahaya melewati prisma.

## Rayleigh Scattering

Ketika cahaya matahari mencapai atmosfer bumi, ia bertabrakan dengan gas dan partikel di udara. Cahaya dengan gelombang lebih pendek (biru dan ungu) tersebar lebih kuat daripada cahaya dengan gelombang lebih panjang (merah).

> "Fenomena ini disebut Rayleigh Scattering, dinamai dari Lord Rayleigh yang menemukannya pada abad ke-19."

Meskipun cahaya ungu tersebar lebih banyak daripada biru, mata kita lebih sensitif terhadap warna biru, dan matahari memancarkan lebih banyak energi di bagian biru spektrum daripada ungu. Itulah sebabnya langit terlihat biru!

## Bagaimana dengan Sunset?

Saat matahari terbenam, cahaya harus menempuh jarak yang lebih jauh melalui atmosfer untuk mencapai mata kita. Sebagian besar cahaya biru telah tersebar ke arah lain, menyisakan cahaya merah dan jingga untuk kita nikmati.
    `,
    coverImageUrl: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=800&q=80",
    tags: ["Sains", "Fisika", "Alam"],
    authorName: "Dr. Sarah Ika",
    status: "published" as const,
  },
  {
    title: "Psikologi di Balik 'Viral': Kenapa Kita Share?",
    slug: "kenapa-konten-bisa-viral",
    excerpt: "Viral bukan kebetulan. Ada emosi spesifik yang memicu orang untuk menekan tombol share.",
    contentMarkdown: `
# Kenapa Konten Bisa Viral?

Setiap hari kita melihat video atau artikel yang tiba-tiba dibicarakan semua orang. Tapi apa rahasianya?

## Emosi High-Arousal

Penelitian menunjukkan bahwa konten yang memicu emosi "high-arousal" (keterbangkitan tinggi) lebih mungkin dibagikan. Emosi ini meliputi:

- **Kekaguman (Awe):** "Wow, luar biasa!"
- **Kemarahan (Anger):** "Ini tidak adil!"
- **Kecemasan (Anxiety):** "Apa yang akan terjadi?"

Sebaliknya, emosi "low-arousal" seperti kesedihan (sadness) cenderung membuat orang menyimpan konten untuk diri sendiri.

## Nilai Sosial (Social Currency)

Kita membagikan hal-hal yang membuat kita terlihat pintar, lucu, atau "in-the-know". Ini disebut mata uang sosial. Jika sebuah artikel membuat pembacanya terlihat berwawasan, mereka akan membagikannya.

## Pemicu (Triggers)

Konten yang sering diingat akan sering dibicarakan. Pemicu adalah rangsangan lingkungan yang mengingatkan kita pada sesuatu. Contoh: Lagu "Friday" dari Rebecca Black menjadi viral setiap hari Jumat.
    `,
    coverImageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
    tags: ["Sosial Media", "Psikologi", "Marketing"],
    authorName: "Rian Strategi",
    status: "published" as const,
  },
  {
    title: "Kenapa Pasar Kripto Bisa Crash Dalam Semalam?",
    slug: "kenapa-crypto-crash",
    excerpt: "Volatilitas pasar kripto bisa mengerikan. Apa faktor utama yang menyebabkan harga terjun bebas?",
    contentMarkdown: `
# Kenapa Pasar Kripto Bisa Crash?

Pasar mata uang kripto dikenal dengan volatilitasnya yang ekstrem. Hari ini untung besar, besok bisa rugi total. Kenapa ini terjadi?

## 1. Tidak Ada Aset Dasar (Underlying Asset)

Berbeda dengan saham yang mewakili kepemilikan di perusahaan nyata, banyak kripto murni spekulatif. Harganya didorong oleh sentimen pasar, bukan performa bisnis.

## 2. Regulasi Pemerintah

Setiap kali negara besar seperti China atau AS mengumumkan regulasi ketat atau larangan, pasar panik. Ketidakpastian hukum adalah musuh utama investor.

## 3. Leverage Berlebihan

Banyak trader menggunakan "leverage" (utang) untuk trading. Ketika harga turun sedikit, posisi mereka terlikuidasi otomatis, memicu penjualan massal berantai (cascade liquidation).

> "Jangan investasikan uang yang Anda tidak rela kehilangan."

## Kesimpulan

Pasar kripto masih sangat muda dan belum matang. Crash adalah fitur, bukan bug, dari sistem yang sedang mencari keseimbangan.
    `,
    coverImageUrl: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=800&q=80",
    tags: ["Keuangan", "Kripto", "Ekonomi"],
    authorName: "Budi Koin",
    status: "published" as const,
  },
  {
    title: "Kenapa Kucing Mendengkur? Bukan Cuma Karena Senang",
    slug: "kenapa-kucing-mendengkur",
    excerpt: "Mendengkur adalah cara komunikasi misterius kucing. Ternyata bisa juga berarti mereka kesakitan.",
    contentMarkdown: `
# Kenapa Kucing Mendengkur?

Suara mendengkur kucing adalah salah satu suara paling menenangkan di dunia. Tapi tahukah Anda bahwa dengkuran tidak selalu berarti kucing sedang senang?

## Mekanisme Dengkuran

Kucing mendengkur dengan menggetarkan otot laring (voice box) mereka saat menghirup dan menghembuskan napas. Frekuensi dengkuran berkisar 25-150 Hz.

## Bukan Hanya Kebahagiaan

Penelitian menunjukkan kucing mendengkur dalam berbagai situasi:
- Saat rileks dan nyaman
- Saat sedang makan
- Saat sakit atau terluka
- Saat melahirkan

## Teori Penyembuhan

Beberapa ilmuwan percaya bahwa frekuensi dengkuran memiliki efek terapeutik, membantu penyembuhan tulang dan jaringan. Ini bisa menjelaskan mengapa kucing mendengkur saat terluka.
    `,
    coverImageUrl: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
    tags: ["Hewan", "Biologi", "Sains"],
    authorName: "Dr. Vetty",
    status: "published" as const,
  },
  {
    title: "Kenapa Pesawat Besi Bisa Terbang?",
    slug: "kenapa-pesawat-terbang",
    excerpt: "Hukum Bernoulli dan Hukum Newton bekerja sama mengangkat berton-ton logam ke udara.",
    contentMarkdown: `
# Kenapa Pesawat Bisa Terbang?

Pesawat komersial modern memiliki berat hingga 500 ton, namun bisa terbang melintasi benua. Bagaimana mungkin?

## Prinsip Bernoulli

Sayap pesawat dirancang dengan bentuk khusus (airfoil). Udara yang mengalir di atas sayap bergerak lebih cepat daripada di bawahnya, menciptakan perbedaan tekanan yang menghasilkan gaya angkat (lift).

## Hukum Newton

Sayap mendorong udara ke bawah, dan sebagai reaksi, udara mendorong sayap ke atas. Ini adalah aplikasi langsung dari Hukum Ketiga Newton: setiap aksi memiliki reaksi yang sama dan berlawanan.

## Empat Gaya

Pesawat dalam penerbangan mengalami empat gaya:
- **Lift** (angkat)
- **Weight** (berat)
- **Thrust** (dorong mesin)
- **Drag** (hambatan udara)

Pilot mengontrol keseimbangan keempat gaya ini untuk terbang dengan aman.
    `,
    coverImageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
    tags: ["Fisika", "Teknologi", "Transportasi"],
    authorName: "Pilot Budi",
    status: "published" as const,
  },
];

async function seed() {
  console.log("🌱 Starting database seed...");

  try {
    // Create admin user
    console.log("👤 Creating admin user...");
    const adminUsername = process.env.ADMIN_USERNAME || "admin";
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
    
    const existingAdmin = await storage.getUserByUsername(adminUsername);
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await storage.createUser({
        username: adminUsername,
        password: hashedPassword,
      });
      console.log(`✅ Admin user created: ${adminUsername}`);
      console.log(`   Password: ${adminPassword}`);
    } else {
      console.log(`ℹ️  Admin user already exists: ${adminUsername}`);
    }

    // Insert articles
    console.log("\n📝 Inserting articles...");
    for (const article of MOCK_ARTICLES) {
      const existing = await storage.getArticleBySlug(article.slug);
      if (!existing) {
        await storage.createArticle(article);
        console.log(`✅ Created: ${article.title}`);
      } else {
        console.log(`⏭️  Skipped (exists): ${article.title}`);
      }
    }

    console.log("\n🎉 Seed completed successfully!");
    console.log(`\nAdmin credentials:`);
    console.log(`   Username: ${adminUsername}`);
    console.log(`   Password: ${adminPassword}`);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  }
}

seed();
