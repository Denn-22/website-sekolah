import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Building2,
  FlaskConical,
  Monitor,
  BookOpen,
  Heart,
  Palette,
  Users,
  Microscope
} from "lucide-react"

export const metadata: Metadata = {
  title: "Sarana & Prasarana | SMA Swasta Bina Bangsa-01",
  description: "Fasilitas dan sarana prasarana lengkap di SMA Swasta Bina Bangsa-01",
}

const facilities = [
  {
    name: "Ruang Mushola",
    description: "Tempat ibadah yang nyaman dan bersih untuk kegiatan keagamaan siswa dan guru",
    icon: Building2,
    color: "bg-primary/10 text-primary",
    category: "Keagamaan",
  },
  {
    name: "Ruang Kantor Dewan Guru",
    description: "Ruang kerja guru yang representatif untuk mendukung kegiatan administrasi dan konsultasi",
    icon: Users,
    color: "bg-secondary/10 text-secondary",
    category: "Administrasi",
  },
  {
    name: "Laboratorium Kimia dan Biologi",
    description: "Laboratorium lengkap dengan peralatan praktikum untuk mata pelajaran Kimia dan Biologi",
    icon: FlaskConical,
    color: "bg-accent/20 text-accent-foreground",
    category: "Akademik",
  },
  {
    name: "Laboratorium Komputer",
    description: "Ruang komputer dengan perangkat modern untuk pembelajaran TIK dan prakarya digital",
    icon: Monitor,
    color: "bg-primary/10 text-primary",
    category: "Akademik",
  },
  {
    name: "Ruang Baca / Perpustakaan",
    description: "Perpustakaan dengan koleksi buku yang beragam untuk mendukung literasi siswa",
    icon: BookOpen,
    color: "bg-secondary/10 text-secondary",
    category: "Akademik",
  },
  {
    name: "Ruang Galeri dan Keterampilan Seni Daerah",
    description: "Galeri untuk memajang karya seni siswa dan ruang praktik seni budaya daerah",
    icon: Palette,
    color: "bg-accent/20 text-accent-foreground",
    category: "Seni & Budaya",
  },
  {
    name: "Toilet Siswa",
    description: "Fasilitas toilet yang bersih dan terawat untuk kenyamanan siswa",
    icon: Building2,
    color: "bg-muted text-muted-foreground",
    category: "Umum",
  },
  {
    name: "Ruang UKS (Usaha Kesehatan Sekolah)",
    description: "Ruang kesehatan dengan peralatan P3K dan tempat istirahat untuk siswa yang sakit",
    icon: Heart,
    color: "bg-red-100 text-red-600",
    category: "Kesehatan",
  },
  {
    name: "Alat Peraga Kimia, Biologi, dan Fisika",
    description: "Peralatan dan alat peraga untuk mendukung pembelajaran praktik sains",
    icon: Microscope,
    color: "bg-primary/10 text-primary",
    category: "Akademik",
  },
]

const categoryColors: Record<string, string> = {
  "Keagamaan": "bg-primary/10 text-primary",
  "Administrasi": "bg-secondary/10 text-secondary",
  "Akademik": "bg-accent/20 text-accent-foreground",
  "Seni & Budaya": "bg-amber-100 text-amber-700",
  "Umum": "bg-muted text-muted-foreground",
  "Kesehatan": "bg-red-100 text-red-600",
}

export default function SaranaPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Sarana & Prasarana"
          description="Fasilitas lengkap untuk mendukung kegiatan belajar mengajar"
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Sarana & Prasarana" },
          ]}
        />

        {/* Stats */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <Card className="border-border bg-card">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-1">9+</div>
                  <p className="text-sm text-muted-foreground">Total Fasilitas</p>
                </CardContent>
              </Card>
              <Card className="border-border bg-card">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-secondary mb-1">2</div>
                  <p className="text-sm text-muted-foreground">Laboratorium</p>
                </CardContent>
              </Card>
              <Card className="border-border bg-card">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-secondary mb-1">1</div>
                  <p className="text-sm text-muted-foreground">Perpustakaan</p>
                </CardContent>
              </Card>
              <Card className="border-border bg-card">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-accent-foreground mb-1">1</div>
                  <p className="text-sm text-muted-foreground">Galeri Seni</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Facilities Grid */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
                Daftar Fasilitas
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Berbagai fasilitas yang tersedia untuk mendukung proses pembelajaran dan kegiatan siswa
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
              {facilities.map((facility, index) => (
                <Card 
                  key={index}
                  className="border-border bg-card hover:shadow-lg transition-all duration-300 group overflow-hidden"
                >
                  {/* Image Placeholder */}
                  <div className="aspect-[16/10] bg-muted relative overflow-hidden">
                    <div className={`absolute inset-0 ${facility.color.replace('text-', 'bg-').split(' ')[0]}/30 flex items-center justify-center`}>
                      <div className={`w-20 h-20 rounded-2xl ${facility.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <facility.icon className="h-10 w-10" />
                      </div>
                    </div>
                    <div className="absolute top-3 right-3">
                      <Badge className={categoryColors[facility.category]} variant="secondary">
                        {facility.category}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-foreground mb-2 line-clamp-1">
                      {facility.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {facility.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-border bg-primary/5 border-l-4 border-l-primary">
                  <CardContent className="p-6">
                    <h3 className="font-serif font-semibold text-lg text-foreground mb-3">
                      Fasilitas Akademik
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Laboratorium dan ruang praktik dilengkapi dengan peralatan modern untuk mendukung pembelajaran sains dan teknologi. Siswa dapat melakukan praktikum dan eksperimen untuk memperdalam pemahaman materi.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border bg-secondary/5 border-l-4 border-l-secondary">
                  <CardContent className="p-6">
                    <h3 className="font-serif font-semibold text-lg text-foreground mb-3">
                      Fasilitas Pendukung
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Perpustakaan, galeri seni, dan fasilitas pendukung lainnya dirancang untuk menciptakan lingkungan belajar yang kondusif dan menginspirasi kreativitas siswa.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Note */}
        <section className="py-8 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-sm text-muted-foreground">
                Foto-foto fasilitas akan segera ditambahkan. Untuk kunjungan dan melihat fasilitas secara langsung, silakan hubungi pihak sekolah.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
