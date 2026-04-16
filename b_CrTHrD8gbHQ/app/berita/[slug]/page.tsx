import { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Calendar, 
  User, 
  ArrowLeft, 
  Share2,
  ChevronRight 
} from "lucide-react"

// Simulated news data
const newsData: Record<string, {
  title: string
  excerpt: string
  content: string[]
  date: string
  category: string
  author: string
}> = {
  "visi-misi-tujuan": {
    title: "Visi, Misi dan Tujuan SMAS Bina Bangsa 01",
    excerpt: "Mengenal lebih dekat visi, misi, dan tujuan SMA Swasta Bina Bangsa-01 dalam mewujudkan pendidikan berkualitas.",
    content: [
      "SMA Swasta Bina Bangsa-01 hadir dengan visi yang jelas dan terarah untuk mewujudkan generasi muda yang berkualitas. Sebagai lembaga pendidikan yang berdiri sejak tahun 2021, kami berkomitmen untuk memberikan pendidikan terbaik bagi putra-putri daerah Kotawaringin Timur.",
      "Visi kami adalah \"Mewujudkan Insan Intelek, Unggul, Berdaya Saing, Berwawasan Lingkungan dan Iptek Berlandaskan Iman dan Taqwa\". Visi ini menjadi landasan bagi setiap program dan kegiatan yang kami laksanakan.",
      "Untuk mencapai visi tersebut, kami menjabarkannya dalam misi-misi strategis yang meliputi pengembangan akademik, pembentukan karakter, penguasaan teknologi, dan pembiasaan nilai-nilai keagamaan.",
      "Kami percaya bahwa dengan sinergi antara pihak sekolah, orang tua, dan masyarakat, cita-cita untuk mencetak generasi unggul dapat terwujud. Mari bersama-sama membangun masa depan yang lebih baik melalui pendidikan berkualitas."
    ],
    date: "26 Juli 2024",
    category: "Profil",
    author: "Admin",
  },
  "semarak-hari-sumpah-pemuda": {
    title: "Semarak Hari Sumpah Pemuda",
    excerpt: "Peringatan Hari Sumpah Pemuda di SMA Bina Bangsa-01 berlangsung meriah dengan berbagai kegiatan.",
    content: [
      "Dalam rangka memperingati Hari Sumpah Pemuda ke-96, SMA Swasta Bina Bangsa-01 menggelar berbagai kegiatan yang melibatkan seluruh warga sekolah. Peringatan ini menjadi momentum untuk menumbuhkan semangat nasionalisme dan persatuan di kalangan siswa.",
      "Rangkaian kegiatan dimulai dengan upacara bendera khusus yang dilaksanakan di lapangan sekolah. Para siswa mengikuti upacara dengan khidmat sambil mengenakan pakaian adat dari berbagai daerah di Indonesia.",
      "Setelah upacara, dilanjutkan dengan lomba-lomba yang bertema kebangsaan seperti lomba baca puisi, lomba poster, dan pentas seni budaya. Para siswa menampilkan kreativitas mereka dengan penuh semangat.",
      "Kepala Sekolah dalam sambutannya mengajak seluruh siswa untuk meneladani semangat para pemuda tahun 1928 yang mengikrarkan sumpah pemuda. \"Mari kita jaga persatuan dan kesatuan bangsa,\" ujarnya."
    ],
    date: "28 Oktober 2024",
    category: "Kegiatan",
    author: "OSIS",
  },
  "peringatan-maulid-nabi": {
    title: "Peringatan Maulid Nabi Muhammad SAW Tahun 1446 H",
    excerpt: "Kegiatan peringatan Maulid Nabi Muhammad SAW yang diselenggarakan dengan penuh khidmat.",
    content: [
      "SMA Swasta Bina Bangsa-01 menggelar peringatan Maulid Nabi Muhammad SAW 1446 H dengan penuh khidmat. Kegiatan ini dihadiri oleh seluruh siswa, guru, dan tenaga kependidikan.",
      "Acara dimulai dengan pembacaan Al-Quran dan shalawat bersama. Selanjutnya, ceramah agama disampaikan oleh ustadz yang memberikan tausiyah tentang teladan Rasulullah SAW.",
      "Para siswa juga menampilkan berbagai kreativitas seperti pembacaan puisi tentang Nabi Muhammad SAW dan penampilan grup shalawat. Kegiatan ini bertujuan untuk meningkatkan kecintaan kepada Rasulullah SAW.",
      "Kegiatan ditutup dengan doa bersama dan makan bersama. Semoga peringatan ini dapat meningkatkan keimanan dan ketaqwaan seluruh warga sekolah."
    ],
    date: "15 September 2024",
    category: "Keagamaan",
    author: "Rohis",
  },
  "ujian-terbuka-seni-tari": {
    title: "Ujian Terbuka Seni Tari",
    excerpt: "Siswa-siswi menampilkan kemampuan seni tari mereka dalam ujian terbuka.",
    content: [
      "Ekstrakurikuler Seni Tari SMA Bina Bangsa-01 menggelar ujian terbuka yang menampilkan hasil latihan para siswa selama satu semester. Acara ini menjadi wadah bagi siswa untuk menunjukkan kemampuan mereka di bidang seni tari.",
      "Berbagai tarian daerah ditampilkan dengan apik oleh para siswa. Tarian tradisional Kalimantan menjadi salah satu yang paling ditunggu, menunjukkan kekayaan budaya daerah setempat.",
      "Para penari menunjukkan gerakan yang kompak dan penuh penghayatan. Kostum tradisional yang dikenakan menambah keindahan penampilan mereka.",
      "Kegiatan ini juga dihadiri oleh orang tua siswa dan tamu undangan. Apresiasi tinggi diberikan kepada para penari atas kerja keras dan dedikasi mereka dalam melestarikan seni tari tradisional."
    ],
    date: "20 November 2024",
    category: "Seni",
    author: "Ekskul Seni",
  },
  "apresiasi-siswa-berprestasi": {
    title: "Apresiasi bagi Siswa Berprestasi",
    excerpt: "Pemberian penghargaan kepada siswa-siswi yang telah mengharumkan nama sekolah.",
    content: [
      "SMA Swasta Bina Bangsa-01 memberikan apresiasi kepada siswa-siswi yang telah meraih prestasi di berbagai kompetisi. Penghargaan ini diberikan sebagai bentuk apresiasi dan motivasi bagi siswa lainnya.",
      "Beberapa prestasi yang diraih antara lain juara dalam olimpiade sains tingkat kabupaten, juara lomba debat, dan prestasi di bidang olahraga. Para siswa ini telah mengharumkan nama sekolah di tingkat regional.",
      "Kepala Sekolah menyampaikan ucapan selamat dan terima kasih kepada para siswa berprestasi. Beliau juga mengajak siswa lain untuk terus bersemangat dan tidak takut untuk berkompetisi.",
      "Hadiah berupa piagam penghargaan, beasiswa, dan peralatan sekolah diberikan kepada para pemenang. Semoga prestasi ini dapat menjadi inspirasi bagi seluruh siswa SMA Bina Bangsa-01."
    ],
    date: "20 Agustus 2024",
    category: "Prestasi",
    author: "Kesiswaan",
  },
  "pemilu-osis": {
    title: "Pemilihan Umum Ketua dan Wakil OSIS",
    excerpt: "Pelaksanaan pemilihan umum ketua dan wakil ketua OSIS periode baru.",
    content: [
      "Pemilihan Ketua dan Wakil Ketua OSIS SMA Bina Bangsa-01 periode baru telah dilaksanakan dengan sukses. Kegiatan ini menjadi sarana pembelajaran demokrasi bagi siswa.",
      "Tiga pasangan calon mengikuti pemilihan ini dengan berbagai visi dan misi yang ditawarkan. Kampanye dilaksanakan secara sehat dan sportif selama seminggu sebelum hari pemungutan suara.",
      "Seluruh siswa menggunakan hak pilihnya dengan antusias. Proses pemilihan berlangsung lancar dan transparan dengan pengawasan dari panitia dan guru pembina.",
      "Pasangan terpilih akan memimpin OSIS selama satu tahun ke depan. Selamat kepada ketua dan wakil ketua OSIS terpilih, semoga dapat membawa OSIS ke arah yang lebih baik."
    ],
    date: "15 Oktober 2024",
    category: "OSIS",
    author: "Pembina OSIS",
  },
  "gelar-karya-p5": {
    title: "Gelar Karya Projek Penguatan Profil Pelajar Pancasila",
    excerpt: "Pameran hasil karya siswa dari projek P5 yang menampilkan kreativitas.",
    content: [
      "SMA Bina Bangsa-01 menggelar pameran Gelar Karya P5 (Projek Penguatan Profil Pelajar Pancasila) yang menampilkan hasil kreativitas siswa. Kegiatan ini merupakan bagian dari implementasi Kurikulum Merdeka.",
      "Berbagai karya dipamerkan, mulai dari karya seni, produk kewirausahaan, hingga proyek lingkungan. Para siswa menunjukkan kreativitas dan inovasi mereka dalam mengimplementasikan nilai-nilai Pancasila.",
      "Pameran ini dihadiri oleh orang tua siswa, perwakilan dinas pendidikan, dan masyarakat umum. Banyak apresiasi positif yang diberikan terhadap hasil karya para siswa.",
      "Kegiatan Gelar Karya P5 ini diharapkan dapat memotivasi siswa untuk terus berkarya dan mengembangkan potensi mereka. Selamat kepada seluruh siswa atas karya-karya yang luar biasa!"
    ],
    date: "10 Desember 2024",
    category: "Akademik",
    author: "Kurikulum",
  },
}

const categoryColors: Record<string, string> = {
  "Profil": "bg-primary text-primary-foreground",
  "Kegiatan": "bg-secondary text-secondary-foreground",
  "Keagamaan": "bg-green-100 text-green-700",
  "Seni": "bg-accent text-accent-foreground",
  "Prestasi": "bg-amber-100 text-amber-700",
  "OSIS": "bg-blue-100 text-blue-700",
  "Akademik": "bg-purple-100 text-purple-700",
}

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const news = newsData[slug]
  
  if (!news) {
    return {
      title: "Berita Tidak Ditemukan | SMA Swasta Bina Bangsa-01",
    }
  }

  return {
    title: `${news.title} | SMA Swasta Bina Bangsa-01`,
    description: news.excerpt,
  }
}

export default async function BeritaDetailPage({ params }: PageProps) {
  const { slug } = await params
  const news = newsData[slug]

  if (!news) {
    notFound()
  }

  // Get related news (excluding current)
  const relatedNews = Object.entries(newsData)
    .filter(([key]) => key !== slug)
    .slice(0, 3)
    .map(([key, value]) => ({ slug: key, ...value }))

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative bg-primary py-16 lg:py-24 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>

          <div className="container relative mx-auto px-4 lg:px-8">
            {/* Breadcrumb */}
            <nav className="mb-6" aria-label="Breadcrumb">
              <ol className="flex items-center flex-wrap gap-1 text-sm">
                <li>
                  <Link href="/" className="text-primary-foreground/70 hover:text-primary-foreground">
                    Beranda
                  </Link>
                </li>
                <li className="flex items-center gap-1">
                  <ChevronRight className="h-4 w-4 text-primary-foreground/50" />
                  <Link href="/berita" className="text-primary-foreground/70 hover:text-primary-foreground">
                    Berita
                  </Link>
                </li>
                <li className="flex items-center gap-1">
                  <ChevronRight className="h-4 w-4 text-primary-foreground/50" />
                  <span className="text-primary-foreground font-medium line-clamp-1">
                    {news.title}
                  </span>
                </li>
              </ol>
            </nav>

            <Badge className={categoryColors[news.category] || "bg-muted"}>
              {news.category}
            </Badge>
            <h1 className="mt-4 font-serif text-3xl font-bold text-primary-foreground lg:text-4xl xl:text-5xl text-balance max-w-4xl">
              {news.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-primary-foreground/80">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{news.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{news.author}</span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
            <svg
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              className="relative block w-full h-8 lg:h-12"
            >
              <path
                d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
                className="fill-background"
              />
            </svg>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto">
              {/* Back Button */}
              <Button asChild variant="ghost" className="mb-8 -ml-2">
                <Link href="/berita">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Kembali ke Berita
                </Link>
              </Button>

              {/* Article Image Placeholder */}
              <div className="aspect-[16/9] rounded-2xl bg-muted mb-8 overflow-hidden">
                <div className="w-full h-full bg-primary/5 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                      <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-sm text-muted-foreground">Foto Ilustrasi</p>
                  </div>
                </div>
              </div>

              {/* Article Content */}
              <article className="prose prose-gray max-w-none">
                {news.content.map((paragraph, index) => (
                  <p key={index} className="text-foreground leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </article>

              {/* Share */}
              <div className="mt-12 pt-8 border-t border-border">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Bagikan artikel ini</p>
                  <Button variant="outline" size="sm">
                    <Share2 className="mr-2 h-4 w-4" />
                    Bagikan
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related News */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-8">
                Berita Lainnya
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedNews.map((item, index) => (
                  <Card key={index} className="border-border bg-card hover:shadow-lg transition-shadow">
                    <CardContent className="p-5">
                      <Badge className={categoryColors[item.category] || "bg-muted"} variant="secondary">
                        {item.category}
                      </Badge>
                      <Link 
                        href={`/berita/${item.slug}`}
                        className="block mt-3 font-semibold text-foreground hover:text-primary transition-colors line-clamp-2"
                      >
                        {item.title}
                      </Link>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                        {item.excerpt}
                      </p>
                      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{item.date}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
