import { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, ArrowRight, User } from "lucide-react"

export const metadata: Metadata = {
  title: "Berita Sekolah | SMA Swasta Bina Bangsa-01",
  description: "Berita dan kegiatan terbaru dari SMA Swasta Bina Bangsa-01",
}

const newsItems = [
  {
    slug: "visi-misi-tujuan",
    title: "Visi, Misi dan Tujuan SMAS Bina Bangsa 01",
    excerpt: "Mengenal lebih dekat visi, misi, dan tujuan SMA Swasta Bina Bangsa-01 dalam mewujudkan pendidikan berkualitas.",
    date: "26 Juli 2024",
    category: "Profil",
    author: "Admin",
    featured: true,
  },
  {
    slug: "semarak-hari-sumpah-pemuda",
    title: "Semarak Hari Sumpah Pemuda",
    excerpt: "Peringatan Hari Sumpah Pemuda di SMA Bina Bangsa-01 berlangsung meriah dengan berbagai kegiatan yang menumbuhkan semangat nasionalisme dan persatuan.",
    date: "28 Oktober 2024",
    category: "Kegiatan",
    author: "OSIS",
    featured: true,
  },
  {
    slug: "peringatan-maulid-nabi",
    title: "Peringatan Maulid Nabi Muhammad SAW Tahun 1446 H",
    excerpt: "Kegiatan peringatan Maulid Nabi Muhammad SAW yang diselenggarakan dengan penuh khidmat dan bermakna bagi seluruh warga sekolah.",
    date: "15 September 2024",
    category: "Keagamaan",
    author: "Rohis",
    featured: false,
  },
  {
    slug: "ujian-terbuka-seni-tari",
    title: "Ujian Terbuka Seni Tari",
    excerpt: "Siswa-siswi menampilkan kemampuan seni tari mereka dalam ujian terbuka yang dihadiri oleh guru dan tamu undangan.",
    date: "20 November 2024",
    category: "Seni",
    author: "Ekskul Seni",
    featured: false,
  },
  {
    slug: "apresiasi-siswa-berprestasi",
    title: "Apresiasi bagi Siswa Berprestasi",
    excerpt: "Pemberian penghargaan kepada siswa-siswi yang telah mengharumkan nama sekolah di berbagai kompetisi akademik dan non-akademik.",
    date: "20 Agustus 2024",
    category: "Prestasi",
    author: "Kesiswaan",
    featured: true,
  },
  {
    slug: "pemilu-osis",
    title: "Pemilihan Umum Ketua dan Wakil OSIS",
    excerpt: "Pelaksanaan pemilihan umum ketua dan wakil ketua OSIS periode baru dengan proses demokratis yang melibatkan seluruh siswa.",
    date: "15 Oktober 2024",
    category: "OSIS",
    author: "Pembina OSIS",
    featured: false,
  },
  {
    slug: "gelar-karya-p5",
    title: "Gelar Karya Projek Penguatan Profil Pelajar Pancasila",
    excerpt: "Pameran hasil karya siswa dari projek P5 yang menampilkan kreativitas dan implementasi nilai-nilai Pancasila.",
    date: "10 Desember 2024",
    category: "Akademik",
    author: "Kurikulum",
    featured: false,
  },
]

const categories = ["Semua", "Profil", "Kegiatan", "Keagamaan", "Seni", "Prestasi", "OSIS", "Akademik"]

const categoryColors: Record<string, string> = {
  "Profil": "bg-primary text-primary-foreground",
  "Kegiatan": "bg-secondary text-secondary-foreground",
  "Keagamaan": "bg-green-100 text-green-700",
  "Seni": "bg-accent text-accent-foreground",
  "Prestasi": "bg-amber-100 text-amber-700",
  "OSIS": "bg-blue-100 text-blue-700",
  "Akademik": "bg-purple-100 text-purple-700",
}

export default function BeritaPage() {
  const featuredNews = newsItems.filter(news => news.featured)
  const regularNews = newsItems.filter(news => !news.featured)

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Berita Sekolah"
          description="Kabar dan kegiatan terbaru dari SMA Swasta Bina Bangsa-01"
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Berita" },
          ]}
        />

        {/* Category Filter */}
        <section className="py-8 bg-background border-b border-border">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={category === "Semua" ? "default" : "outline"}
                  className="px-4 py-2 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Featured News */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8">
              Berita Utama
            </h2>
            <div className="grid gap-6 lg:grid-cols-3">
              {featuredNews.map((news, index) => (
                <Card 
                  key={index}
                  className={`group border-border bg-card hover:shadow-lg transition-shadow overflow-hidden ${
                    index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
                  }`}
                >
                  {/* Image */}
                  <div className={`bg-muted relative overflow-hidden ${
                    index === 0 ? 'aspect-[16/9] lg:aspect-[16/10]' : 'aspect-[16/10]'
                  }`}>
                    <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-primary/10 flex items-center justify-center">
                          <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <Badge className={categoryColors[news.category] || "bg-muted text-muted-foreground"}>
                        {news.category}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardHeader className={index === 0 ? 'pb-3' : 'pb-2'}>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{news.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        <span>{news.author}</span>
                      </div>
                    </div>
                    <Link 
                      href={`/berita/${news.slug}`}
                      className={`font-serif font-semibold text-foreground hover:text-primary transition-colors ${
                        index === 0 ? 'text-xl lg:text-2xl' : 'text-lg'
                      } line-clamp-2`}
                    >
                      {news.title}
                    </Link>
                  </CardHeader>
                  
                  <CardContent className="pb-4">
                    <p className={`text-muted-foreground leading-relaxed ${
                      index === 0 ? 'line-clamp-4' : 'line-clamp-3 text-sm'
                    }`}>
                      {news.excerpt}
                    </p>
                  </CardContent>
                  
                  <CardFooter className="pt-0">
                    <Link 
                      href={`/berita/${news.slug}`}
                      className="text-sm font-medium text-primary hover:text-primary/80 inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                    >
                      Baca Selengkapnya
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* All News */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8">
              Berita Lainnya
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {regularNews.map((news, index) => (
                <Card 
                  key={index}
                  className="group border-border bg-card hover:shadow-lg transition-shadow overflow-hidden"
                >
                  {/* Image */}
                  <div className="aspect-[16/10] bg-muted relative overflow-hidden">
                    <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute top-3 left-3">
                      <Badge className={categoryColors[news.category] || "bg-muted text-muted-foreground"} variant="secondary">
                        {news.category}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <Calendar className="h-3 w-3" />
                      <span>{news.date}</span>
                    </div>
                    <Link 
                      href={`/berita/${news.slug}`}
                      className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-2"
                    >
                      {news.title}
                    </Link>
                  </CardHeader>
                  
                  <CardContent className="pb-4">
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                      {news.excerpt}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
