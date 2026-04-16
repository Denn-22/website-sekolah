import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, ArrowRight } from "lucide-react"

const newsItems = [
  {
    slug: "semarak-hari-sumpah-pemuda",
    title: "Semarak Hari Sumpah Pemuda",
    excerpt: "Peringatan Hari Sumpah Pemuda di SMA Bina Bangsa-01 berlangsung meriah dengan berbagai kegiatan yang menumbuhkan semangat nasionalisme.",
    date: "28 Oktober 2024",
    category: "Kegiatan",
  },
  {
    slug: "peringatan-maulid-nabi",
    title: "Peringatan Maulid Nabi Muhammad SAW 1446 H",
    excerpt: "Kegiatan peringatan Maulid Nabi Muhammad SAW yang diselenggarakan dengan penuh khidmat dan bermakna bagi seluruh warga sekolah.",
    date: "15 September 2024",
    category: "Keagamaan",
  },
  {
    slug: "apresiasi-siswa-berprestasi",
    title: "Apresiasi bagi Siswa Berprestasi",
    excerpt: "Pemberian penghargaan kepada siswa-siswi yang telah mengharumkan nama sekolah di berbagai kompetisi akademik dan non-akademik.",
    date: "20 Agustus 2024",
    category: "Prestasi",
  },
]

export function NewsSection() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <div>
            <span className="inline-block mb-2 text-sm font-semibold text-secondary uppercase tracking-wider">
              Berita Terbaru
            </span>
            <h2 className="font-serif text-3xl font-bold text-foreground lg:text-4xl text-balance">
              Kabar Sekolah
            </h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/berita">
              Lihat Semua Berita
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* News Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {newsItems.map((news, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-lg transition-shadow border-border bg-card">
              {/* Image Placeholder */}
              <div className="aspect-[16/10] bg-muted relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-primary/10 flex items-center justify-center">
                      <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                      </svg>
                    </div>
                    <span className="text-xs text-muted-foreground">Berita</span>
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-accent text-accent-foreground">
                    {news.category}
                  </span>
                </div>
              </div>
              
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>{news.date}</span>
                </div>
                <Link 
                  href={`/berita/${news.slug}`}
                  className="font-serif text-lg font-semibold text-foreground hover:text-primary transition-colors line-clamp-2"
                >
                  {news.title}
                </Link>
              </CardHeader>
              
              <CardContent className="pb-4">
                <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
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
  )
}
