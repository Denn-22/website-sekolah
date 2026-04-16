import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Target, 
  Lightbulb, 
  Users, 
  Award,
  FileText,
  Calendar,
  CheckCircle
} from "lucide-react"

export const metadata: Metadata = {
  title: "Profil Sekolah | SMA Swasta Bina Bangsa-01",
  description: "Profil lengkap SMA Swasta Bina Bangsa-01 - Sejarah, Visi, Misi, dan Tujuan Sekolah",
}

const misi = [
  "Mengembangkan potensi akademik dan non-akademik peserta didik secara optimal",
  "Menumbuhkan sikap disiplin, jujur, dan bertanggung jawab dalam kehidupan sehari-hari",
  "Membekali peserta didik dengan keterampilan teknologi informasi dan komunikasi",
  "Menciptakan lingkungan belajar yang kondusif, bersih, dan berwawasan lingkungan",
  "Menjalin kerjasama yang harmonis dengan orang tua, masyarakat, dan stakeholder pendidikan",
  "Mengembangkan nilai-nilai keimanan dan ketaqwaan kepada Tuhan Yang Maha Esa",
]

const tujuan = [
  "Menghasilkan lulusan yang berkompeten dan siap melanjutkan ke jenjang pendidikan tinggi",
  "Mencetak generasi yang berkarakter, berakhlak mulia, dan cinta tanah air",
  "Mengembangkan kemampuan berpikir kritis, kreatif, dan inovatif",
  "Mempersiapkan peserta didik yang mampu bersaing di era global",
]

export default function ProfilPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Profil Sekolah"
          description="Mengenal lebih dekat SMA Swasta Bina Bangsa-01"
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Profil Sekolah" },
          ]}
        />

        {/* Sejarah Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  Sejarah Pendirian
                </h2>
              </div>
              <div className="prose prose-gray max-w-none">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  SMA Swasta Bina Bangsa-01 didirikan pada tahun 2021 dengan semangat untuk menyediakan pendidikan berkualitas bagi putra-putri daerah Kotawaringin Timur, Kalimantan Tengah. Sekolah ini hadir sebagai jawaban atas kebutuhan masyarakat akan lembaga pendidikan menengah yang tidak hanya fokus pada akademik, tetapi juga pembentukan karakter dan nilai-nilai keagamaan.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Berlokasi di Jl. Jend. Sudirman KM. 62, Desa Pondok Damar, Kecamatan Mentaya Hilir Utara, sekolah ini didirikan dengan SK Pendirian Nomor 570/0003/Pendidikan-IPO/VII/PDMPTSP-2021 yang diterbitkan pada tanggal 26 Juli 2021.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Dengan mengusung visi mewujudkan insan yang intelek, unggul, dan berdaya saing, SMA Bina Bangsa-01 berkomitmen untuk terus berkembang dan memberikan kontribusi nyata bagi kemajuan pendidikan di Kalimantan Tengah.
                </p>
              </div>

              {/* Legalitas */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <Card className="bg-muted/50 border-border">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <FileText className="h-5 w-5 text-primary mt-1" />
                      <div>
                        <p className="text-sm font-medium text-foreground">SK Pendirian</p>
                        <p className="text-sm text-muted-foreground">570/0003/Pendidikan-IPO/VII/PDMPTSP-2021</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-muted/50 border-border">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-primary mt-1" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Tanggal SK</p>
                        <p className="text-sm text-muted-foreground">26 Juli 2021</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Visi Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/10 mb-6">
                <Lightbulb className="h-8 w-8" />
              </div>
              <h2 className="font-serif text-2xl font-bold mb-6">Visi Sekolah</h2>
              <blockquote className="text-xl lg:text-2xl font-serif italic leading-relaxed text-primary-foreground/90 text-pretty">
                &ldquo;Mewujudkan Insan Intelek, Unggul, Berdaya Saing, Berwawasan Lingkungan dan Iptek Berlandaskan Iman dan Taqwa&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        {/* Misi Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Target className="h-5 w-5 text-secondary" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  Misi Sekolah
                </h2>
              </div>
              <div className="grid gap-4">
                {misi.map((item, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-lg bg-muted/50 border border-border"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground font-semibold text-sm">
                      {index + 1}
                    </div>
                    <p className="text-foreground leading-relaxed pt-1">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tujuan Section */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center">
                  <Award className="h-5 w-5 text-accent-foreground" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  Tujuan Sekolah
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {tujuan.map((item, index) => (
                  <Card key={index} className="border-border bg-card">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                        <p className="text-foreground leading-relaxed">{item}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Struktur Organisasi Placeholder */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  Struktur Organisasi
                </h2>
              </div>
              <Card className="border-border bg-muted/30">
                <CardContent className="p-8">
                  <div className="text-center py-12">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                      <Users className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg text-foreground mb-2">Struktur Organisasi Sekolah</h3>
                    <p className="text-muted-foreground max-w-md mx-auto">
                      Struktur organisasi SMA Swasta Bina Bangsa-01 akan segera ditampilkan. Silakan hubungi pihak sekolah untuk informasi lebih lanjut.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
