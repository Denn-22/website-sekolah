import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  FlaskConical, 
  Palette, 
  Trophy, 
  Languages,
  BookOpen,
  Building2,
  ArrowRight
} from "lucide-react"

const ekstrakurikuler = [
  {
    icon: FlaskConical,
    title: "Sains",
    description: "Klub sains, olimpiade, dan penelitian ilmiah untuk mengembangkan kemampuan berpikir kritis",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Palette,
    title: "Seni",
    description: "Seni tari daerah, musik, teater, dan keterampilan seni lainnya untuk mengasah kreativitas",
    color: "bg-accent/10 text-accent-foreground",
  },
  {
    icon: Trophy,
    title: "Olahraga",
    description: "Berbagai cabang olahraga untuk menjaga kesehatan dan mengembangkan sportivitas",
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Languages,
    title: "Bahasa",
    description: "English club dan debat untuk meningkatkan kemampuan komunikasi global",
    color: "bg-primary/10 text-primary",
  },
]

const peminatan = [
  {
    title: "IPA (Ilmu Pengetahuan Alam)",
    subjects: ["Matematika", "Fisika", "Kimia", "Biologi"],
    icon: FlaskConical,
    color: "border-l-secondary",
  },
  {
    title: "IPS (Ilmu Pengetahuan Sosial)",
    subjects: ["Ekonomi", "Sosiologi", "Geografi", "Sejarah"],
    icon: BookOpen,
    color: "border-l-accent",
  },
]

const facilities = [
  "Laboratorium Kimia & Biologi",
  "Laboratorium Komputer",
  "Perpustakaan",
  "Ruang Mushola",
  "Galeri Seni Daerah",
  "UKS",
]

export function FeaturesSection() {
  return (
    <section className="py-16 lg:py-24 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block mb-4 text-sm font-semibold text-secondary uppercase tracking-wider">
            Keunggulan Kami
          </span>
          <h2 className="font-serif text-3xl font-bold text-foreground lg:text-4xl mb-4 text-balance">
            Program Unggulan Sekolah
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-pretty">
            Kami menyediakan berbagai program unggulan untuk mendukung pengembangan akademik dan karakter siswa secara menyeluruh
          </p>
        </div>

        {/* Ekstrakurikuler */}
        <div className="mb-16">
          <h3 className="font-serif text-xl font-semibold text-foreground mb-6 text-center">
            Ekstrakurikuler
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ekstrakurikuler.map((item, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow border-border bg-card">
                <CardHeader>
                  <div className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl ${item.color} transition-transform group-hover:scale-110`}>
                    <item.icon className="h-7 w-7" />
                  </div>
                  <CardTitle className="font-serif text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="outline">
              <Link href="/ekstrakurikuler">
                Lihat Semua Ekstrakurikuler
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Peminatan & Sarana Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Peminatan */}
          <div className="rounded-2xl bg-card p-8 border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground">
                Program Peminatan
              </h3>
            </div>
            <div className="space-y-4">
              {peminatan.map((item, index) => (
                <div 
                  key={index} 
                  className={`p-4 rounded-lg bg-muted/50 border-l-4 ${item.color}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <item.icon className="h-5 w-5 text-muted-foreground" />
                    <h4 className="font-semibold text-foreground">{item.title}</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.subjects.map((subject, idx) => (
                      <span 
                        key={idx}
                        className="text-xs px-2 py-1 rounded-full bg-background text-muted-foreground"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Button asChild variant="link" className="p-0 text-primary">
                <Link href="/akademik/peminatan">
                  Pelajari lebih lanjut
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Sarana */}
          <div className="rounded-2xl bg-card p-8 border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-secondary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground">
                Sarana & Prasarana
              </h3>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Fasilitas lengkap untuk mendukung proses pembelajaran yang efektif dan menyenangkan.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {facilities.map((facility, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-2 p-3 rounded-lg bg-muted/50"
                >
                  <div className="h-2 w-2 rounded-full bg-secondary" />
                  <span className="text-sm text-foreground">{facility}</span>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Button asChild variant="link" className="p-0 text-primary">
                <Link href="/sarana">
                  Lihat semua fasilitas
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
