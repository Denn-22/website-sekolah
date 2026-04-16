import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Mail, GraduationCap } from "lucide-react"

export const metadata: Metadata = {
  title: "Guru & Pengajar | SMA Swasta Bina Bangsa-01",
  description: "Daftar guru dan tenaga pengajar SMA Swasta Bina Bangsa-01 yang profesional dan berdedikasi",
}

const teachers = [
  {
    name: "Drs. Ahmad Sulaiman, M.Pd.",
    position: "Kepala Sekolah",
    subject: "Administrasi",
    category: "Pimpinan",
    education: "S2 Pendidikan",
  },
  {
    name: "Hj. Siti Rahmawati, S.Pd.",
    position: "Wakil Kepala Sekolah",
    subject: "Bahasa Indonesia",
    category: "Pimpinan",
    education: "S1 Pendidikan Bahasa",
  },
  {
    name: "Muhammad Rizki, S.Si., M.Si.",
    position: "Guru",
    subject: "Matematika",
    category: "IPA",
    education: "S2 Matematika",
  },
  {
    name: "Dr. Nurul Hidayah, M.Pd.",
    position: "Guru",
    subject: "Fisika",
    category: "IPA",
    education: "S3 Pendidikan Fisika",
  },
  {
    name: "Ratna Dewi, S.Pd.",
    position: "Guru",
    subject: "Kimia",
    category: "IPA",
    education: "S1 Pendidikan Kimia",
  },
  {
    name: "Ir. Bambang Hartono",
    position: "Guru",
    subject: "Biologi",
    category: "IPA",
    education: "S1 Biologi",
  },
  {
    name: "Dra. Endang Kusuma",
    position: "Guru",
    subject: "Ekonomi",
    category: "IPS",
    education: "S1 Ekonomi",
  },
  {
    name: "H. Abdul Karim, S.Sos., M.Si.",
    position: "Guru",
    subject: "Sosiologi",
    category: "IPS",
    education: "S2 Sosiologi",
  },
  {
    name: "Yusuf Maulana, S.Pd.",
    position: "Guru",
    subject: "Geografi",
    category: "IPS",
    education: "S1 Pendidikan Geografi",
  },
  {
    name: "Dra. Kartini Wulandari",
    position: "Guru",
    subject: "Sejarah",
    category: "IPS",
    education: "S1 Sejarah",
  },
  {
    name: "Ustadz H. Mahmud Zaini, Lc.",
    position: "Guru",
    subject: "Pendidikan Agama Islam",
    category: "Umum",
    education: "S1 Pendidikan Islam",
  },
  {
    name: "Rini Anggraini, S.Pd.",
    position: "Guru",
    subject: "Bahasa Inggris",
    category: "Umum",
    education: "S1 Pendidikan Bahasa Inggris",
  },
  {
    name: "Hendra Pratama, S.Pd.",
    position: "Guru",
    subject: "PJOK",
    category: "Umum",
    education: "S1 Pendidikan Olahraga",
  },
  {
    name: "Dewi Safitri, S.Sn.",
    position: "Guru",
    subject: "Seni Budaya",
    category: "Umum",
    education: "S1 Seni Rupa",
  },
  {
    name: "Agus Setiawan, S.Kom.",
    position: "Guru",
    subject: "Prakarya & TIK",
    category: "Umum",
    education: "S1 Teknik Informatika",
  },
  {
    name: "Fitri Handayani, S.E.",
    position: "Staf Tata Usaha",
    subject: "Administrasi",
    category: "Tendik",
    education: "S1 Ekonomi",
  },
]

const categories = ["Semua", "Pimpinan", "IPA", "IPS", "Umum", "Tendik"]

export default function GuruPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Guru & Pengajar"
          description="Tim pengajar profesional dan berdedikasi untuk pendidikan terbaik"
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Profil", href: "/profil" },
            { label: "Guru & Pengajar" },
          ]}
        />

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              <Card className="border-border bg-card">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-1">16</div>
                  <p className="text-sm text-muted-foreground">Total Tenaga Pengajar</p>
                </CardContent>
              </Card>
              <Card className="border-border bg-card">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-secondary mb-1">4</div>
                  <p className="text-sm text-muted-foreground">Guru IPA</p>
                </CardContent>
              </Card>
              <Card className="border-border bg-card">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-secondary mb-1">4</div>
                  <p className="text-sm text-muted-foreground">Guru IPS</p>
                </CardContent>
              </Card>
              <Card className="border-border bg-card">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-accent-foreground mb-1">5</div>
                  <p className="text-sm text-muted-foreground">Mata Pelajaran Umum</p>
                </CardContent>
              </Card>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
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

            {/* Teacher Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {teachers.map((teacher, index) => (
                <Card key={index} className="group border-border bg-card hover:shadow-lg transition-shadow overflow-hidden">
                  {/* Avatar Placeholder */}
                  <div className="aspect-square bg-muted relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center bg-primary/5">
                      <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="w-12 h-12 text-primary/50" />
                      </div>
                    </div>
                    <div className="absolute top-3 right-3">
                      <Badge variant="secondary" className="text-xs">
                        {teacher.category}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground mb-1 line-clamp-1">
                      {teacher.name}
                    </h3>
                    <p className="text-sm text-primary font-medium mb-2">
                      {teacher.position}
                    </p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <GraduationCap className="h-4 w-4 shrink-0" />
                        <span className="line-clamp-1">{teacher.subject}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Mail className="h-3 w-3 shrink-0" />
                        <span className="line-clamp-1">{teacher.education}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Note */}
            <div className="mt-12 p-6 rounded-lg bg-muted/50 border border-border text-center">
              <p className="text-sm text-muted-foreground">
                Data guru dan tenaga pengajar di atas merupakan data placeholder untuk keperluan pengembangan website.
                Silakan hubungi pihak sekolah untuk informasi terbaru.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
