import type { Article } from "./types";
import skyImage from "@assets/generated_images/abstract_scientific_illustration_of_sky_atmosphere.png";
import viralImage from "@assets/generated_images/viral_social_media_concept_art.png";
import cryptoImage from "@assets/generated_images/financial_crypto_crash_abstract_art.png";

export interface Article {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  tags: string[];
  author: string;
  publishedAt: string;
  readTime: string;
  views: number;
  status: "draft" | "published";
}

export const MOCK_ARTICLES: Article[] = [
  {
    id: 1,
    slug: "kenapa-langit-berwarna-biru",
    title: "Kenapa Langit Berwarna Biru? Penjelasan Fisika Sederhana",
    excerpt: "Sering melihat ke atas dan bertanya-tanya? Jawabannya ada pada fenomena yang disebut Rayleigh Scattering.",
    content: `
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
    coverImage: skyImage,
    tags: ["Sains", "Fisika", "Alam"],
    author: "Dr. Sarah Ika",
    publishedAt: "2024-05-15T10:00:00Z",
    readTime: "5 min",
    views: 12500,
    status: "published",
  },
  {
    id: 2,
    slug: "kenapa-konten-bisa-viral",
    title: "Psikologi di Balik 'Viral': Kenapa Kita Share?",
    excerpt: "Viral bukan kebetulan. Ada emosi spesifik yang memicu orang untuk menekan tombol share.",
    content: `
# Kenapa Konten Bisa Viral?

Setiap hari kita melihat video atau artikel yang tiba-tiba dibicarakan semua orang. Tapi apa rahasianya?

## Emosi High-Arousal

Penelitian menunjukkan bahwa konten yang memicu emosi "high-arousal" (keterbangkitan tinggi) lebih mungkin dibagikan. Emosi ini meliputi:

-   **Kekaguman (Awe):** "Wow, luar biasa!"
-   **Kemarahan (Anger):** "Ini tidak adil!"
-   **Kecemasan (Anxiety):** "Apa yang akan terjadi?"

Sebaliknya, emosi "low-arousal" seperti kesedihan (sadness) cenderung membuat orang menyimpan konten untuk diri sendiri.

## Nilai Sosial (Social Currency)

Kita membagikan hal-hal yang membuat kita terlihat pintar, lucu, atau "in-the-know". Ini disebut mata uang sosial. Jika sebuah artikel membuat pembacanya terlihat berwawasan, mereka akan membagikannya.

## Pemicu (Triggers)

Konten yang sering diingat akan sering dibicarakan. Pemicu adalah rangsangan lingkungan yang mengingatkan kita pada sesuatu. Contoh: Lagu "Friday" dari Rebecca Black menjadi viral setiap hari Jumat.
    `,
    coverImage: viralImage,
    tags: ["Sosial Media", "Psikologi", "Marketing"],
    author: "Rian Strategi",
    publishedAt: "2024-05-14T14:30:00Z",
    readTime: "7 min",
    views: 8400,
    status: "published",
  },
  {
    id: 3,
    slug: "kenapa-crypto-crash",
    title: "Kenapa Pasar Kripto Bisa Crash Dalam Semalam?",
    excerpt: "Volatilitas pasar kripto bisa mengerikan. Apa faktor utama yang menyebabkan harga terjun bebas?",
    content: `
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
    coverImage: cryptoImage,
    tags: ["Keuangan", "Kripto", "Ekonomi"],
    author: "Budi Koin",
    publishedAt: "2024-05-10T09:15:00Z",
    readTime: "6 min",
    views: 25300,
    status: "published",
  },
  {
    id: 4,
    slug: "kenapa-kucing-mendengkur",
    title: "Kenapa Kucing Mendengkur? Bukan Cuma Karena Senang",
    excerpt: "Mendengkur adalah cara komunikasi misterius kucing. Ternyata bisa juga berarti mereka kesakitan.",
    content: "Konten dummy...",
    coverImage: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
    tags: ["Hewan", "Biologi"],
    author: "Dr. Vetty",
    publishedAt: "2024-05-12T11:00:00Z",
    readTime: "4 min",
    views: 5200,
    status: "published",
  },
   {
    id: 5,
    slug: "kenapa-pesawat-terbang",
    title: "Kenapa Pesawat Besi Bisa Terbang?",
    excerpt: "Hukum Bernoulli dan Hukum Newton bekerja sama mengangkat berton-ton logam ke udara.",
    content: "Konten dummy...",
    coverImage: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
    tags: ["Fisika", "Teknologi"],
    author: "Pilot Budi",
    publishedAt: "2024-05-01T08:00:00Z",
    readTime: "8 min",
    views: 15000,
    status: "published",
  },
];

export const TOPICS = [
  { name: "Sains", count: 12 },
  { name: "Teknologi", count: 8 },
  { name: "Sosial", count: 15 },
  { name: "Kesehatan", count: 6 },
  { name: "Sejarah", count: 9 },
  { name: "Ekonomi", count: 4 },
];
