import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  FlaskConical, 
  BookOpen,
  Calculator,
  Atom,
  Leaf,
  Globe,
  TrendingUp,
  Users,
  History,
  CheckCircle
} from "lucide-react"

export const metadata: Metadata = {
  title: "Penjurusan & Mata Pelajaran | SMA Swasta Bina Bangsa-01",
  description: "Program peminatan IPA dan IPS serta mata pelajaran wajib di SMA Swasta Bina Bangsa-01",
}

const mapelWajib = [
  { name: "Pendidikan Agama (PAI/PAK/PAH)", icon: BookOpen },
  { name: "Pendidikan Kewarganegaraan (PKM)", icon: Users },
  { name: "Bahasa Inggris", icon: Globe },
  { name: "Bahasa Indonesia", icon: BookOpen },
  { name: "Matematika Wajib", icon: Calculator },
  { name: "Sejarah Wajib", icon: History },
  { name: "Pendidikan Jasmani (PJOK)", icon: Users },
  { name: "Prakarya", icon: FlaskConical },
  { name: "Seni Budaya dan Keterampilan (SBK)", icon: BookOpen },
]

const peminatanIPA = [
  { name: "Matematika Peminatan", description: "Pendalaman konsep matematika lanjutan", icon: Calculator },
  { name: "Fisika", description: "Ilmu tentang sifat dan fenomena alam", icon: Atom },
  { name: "Kimia", description: "Ilmu tentang materi dan perubahannya", icon: FlaskConical },
  { name: "Biologi", description: "Ilmu tentang makhluk hidup", icon: Leaf },
]

const peminatanIPS = [
  { name: "Ekonomi", description: "Ilmu tentang produksi dan distribusi kekayaan", icon: TrendingUp },
  { name: "Sosiologi", description: "Ilmu tentang masyarakat dan interaksi sosial", icon: Users },
  { name: "Geografi", description: "Ilmu tentang bumi dan fenomenanya", icon: Globe },
  { name: "Sejarah Peminatan", description: "Pendalaman sejarah Indonesia dan dunia", icon: History },
]

export default function PeminatanPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Penjurusan & Mata Pelajaran"
          description="Program peminatan dan kurikulum yang dirancang untuk mengembangkan potensi siswa"
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Akademik" },
            { label: "Penjurusan" },
          ]}
        />

        {/* Intro Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
                Program Peminatan
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                SMA Swasta Bina Bangsa-01 menyediakan dua program peminatan yang dapat dipilih siswa sesuai dengan minat dan bakat mereka. Setiap program dirancang untuk mempersiapkan siswa menuju jenjang pendidikan tinggi dan karir yang sukses.
              </p>
            </div>
          </div>
        </section>

        {/* Peminatan IPA */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-14 w-14 rounded-2xl bg-secondary/10 flex items-center justify-center">
                  <FlaskConical className="h-7 w-7 text-secondary" />
                </div>
                <div>
                  <Badge className="bg-secondary text-secondary-foreground mb-1">
                    Peminatan
                  </Badge>
                  <h2 className="font-serif text-2xl font-bold text-foreground">
                    IPA (Ilmu Pengetahuan Alam)
                  </h2>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Program peminatan IPA ditujukan bagi siswa yang memiliki minat dalam bidang sains dan teknologi. Program ini membekali siswa dengan pemahaman mendalam tentang matematika, fisika, kimia, dan biologi.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {peminatanIPA.map((subject, index) => (
                  <Card key={index} className="border-border bg-card hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="h-12 w-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                          <subject.icon className="h-6 w-6 text-secondary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-1">{subject.name}</h3>
                          <p className="text-sm text-muted-foreground">{subject.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Peminatan IPS */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-14 w-14 rounded-2xl bg-accent/20 flex items-center justify-center">
                  <BookOpen className="h-7 w-7 text-accent-foreground" />
                </div>
                <div>
                  <Badge className="bg-accent text-accent-foreground mb-1">
                    Peminatan
                  </Badge>
                  <h2 className="font-serif text-2xl font-bold text-foreground">
                    IPS (Ilmu Pengetahuan Sosial)
                  </h2>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Program peminatan IPS dirancang untuk siswa yang tertarik dengan ilmu sosial, ekonomi, dan humaniora. Program ini mempersiapkan siswa untuk memahami dinamika masyarakat dan ekonomi.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {peminatanIPS.map((subject, index) => (
                  <Card key={index} className="border-border bg-card hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="h-12 w-12 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
                          <subject.icon className="h-6 w-6 text-accent-foreground" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-1">{subject.name}</h3>
                          <p className="text-sm text-muted-foreground">{subject.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mata Pelajaran Wajib */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <Badge variant="outline" className="mb-4">
                  Wajib untuk Semua Siswa
                </Badge>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
                  Mata Pelajaran Wajib
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Selain mata pelajaran peminatan, seluruh siswa wajib mengikuti mata pelajaran berikut untuk membentuk karakter dan kompetensi dasar.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {mapelWajib.map((subject, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border"
                  >
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <subject.icon className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-foreground font-medium text-sm">{subject.name}</span>
                  </div>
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
