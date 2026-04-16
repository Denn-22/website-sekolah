import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  FlaskConical, 
  Palette, 
  Trophy, 
  Languages,
  Microscope,
  Music,
  Drama,
  Volleyball,
  Dumbbell,
  BookOpen,
  MessageSquare,
  Users
} from "lucide-react"

export const metadata: Metadata = {
  title: "Ekstrakurikuler | SMA Swasta Bina Bangsa-01",
  description: "Kegiatan ekstrakurikuler di SMA Swasta Bina Bangsa-01 meliputi sains, seni, olahraga, dan bahasa",
}

const categories = [
  {
    name: "Sains",
    icon: FlaskConical,
    color: "bg-primary text-primary-foreground",
    bgColor: "bg-primary/5",
    borderColor: "border-primary/20",
    activities: [
      {
        name: "Klub Sains",
        description: "Wadah bagi siswa untuk mengeksplorasi berbagai bidang sains melalui eksperimen dan diskusi ilmiah",
        icon: Microscope,
      },
      {
        name: "Olimpiade Sains",
        description: "Persiapan dan pelatihan untuk kompetisi sains tingkat kabupaten, provinsi, dan nasional",
        icon: Trophy,
      },
      {
        name: "Penelitian Ilmiah",
        description: "Program penelitian untuk mengembangkan kemampuan berpikir kritis dan metode ilmiah",
        icon: FlaskConical,
      },
    ],
  },
  {
    name: "Seni",
    icon: Palette,
    color: "bg-accent text-accent-foreground",
    bgColor: "bg-accent/5",
    borderColor: "border-accent/20",
    activities: [
      {
        name: "Seni Tari Daerah",
        description: "Pelestarian budaya melalui seni tari tradisional Kalimantan dan Nusantara",
        icon: Users,
      },
      {
        name: "Paduan Suara & Musik",
        description: "Pengembangan bakat musik vokal dan instrumental siswa",
        icon: Music,
      },
      {
        name: "Teater & Drama",
        description: "Wadah ekspresi seni peran dan pengembangan kepercayaan diri",
        icon: Drama,
      },
    ],
  },
  {
    name: "Olahraga",
    icon: Trophy,
    color: "bg-secondary text-secondary-foreground",
    bgColor: "bg-secondary/5",
    borderColor: "border-secondary/20",
    activities: [
      {
        name: "Bola Voli",
        description: "Pelatihan dan kompetisi bola voli untuk membangun kerjasama tim",
        icon: Volleyball,
      },
      {
        name: "Futsal",
        description: "Olahraga futsal untuk kebugaran dan sportivitas",
        icon: Trophy,
      },
      {
        name: "Kebugaran & Atletik",
        description: "Program kebugaran umum dan persiapan atletik untuk berbagai kompetisi",
        icon: Dumbbell,
      },
    ],
  },
  {
    name: "Bahasa",
    icon: Languages,
    color: "bg-primary text-primary-foreground",
    bgColor: "bg-primary/5",
    borderColor: "border-primary/20",
    activities: [
      {
        name: "English Club",
        description: "Klub bahasa Inggris untuk meningkatkan kemampuan komunikasi global",
        icon: BookOpen,
      },
      {
        name: "Debat",
        description: "Pelatihan debat bahasa Indonesia dan Inggris untuk mengasah argumentasi",
        icon: MessageSquare,
      },
      {
        name: "Jurnalistik",
        description: "Pengembangan kemampuan menulis dan jurnalisme siswa",
        icon: BookOpen,
      },
    ],
  },
]

export default function EkstrakurikulerPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Ekstrakurikuler"
          description="Berbagai kegiatan untuk mengembangkan minat dan bakat siswa"
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Ekstrakurikuler" },
          ]}
        />

        {/* Intro */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
                Kembangkan Potensimu
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                SMA Swasta Bina Bangsa-01 menyediakan berbagai kegiatan ekstrakurikuler yang dirancang untuk mengembangkan minat, bakat, dan karakter siswa. Setiap siswa didorong untuk aktif dalam minimal satu kegiatan ekstrakurikuler.
              </p>
            </div>
          </div>
        </section>

        {/* Category Cards */}
        <section className="py-4 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {categories.map((category, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow"
                >
                  <div className={`h-14 w-14 rounded-2xl ${category.color} flex items-center justify-center mb-3`}>
                    <category.icon className="h-7 w-7" />
                  </div>
                  <span className="font-semibold text-foreground">{category.name}</span>
                  <span className="text-xs text-muted-foreground mt-1">
                    {category.activities.length} kegiatan
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Categories */}
        {categories.map((category, catIndex) => (
          <section 
            key={catIndex}
            className={`py-16 ${catIndex % 2 === 0 ? 'bg-muted/50' : 'bg-background'}`}
          >
            <div className="container mx-auto px-4 lg:px-8">
              <div className="max-w-5xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                  <div className={`h-14 w-14 rounded-2xl ${category.color} flex items-center justify-center`}>
                    <category.icon className="h-7 w-7" />
                  </div>
                  <div>
                    <Badge className={category.color}>
                      Ekstrakurikuler
                    </Badge>
                    <h2 className="font-serif text-2xl font-bold text-foreground mt-1">
                      {category.name}
                    </h2>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  {category.activities.map((activity, actIndex) => (
                    <Card 
                      key={actIndex}
                      className={`border ${category.borderColor} ${category.bgColor} hover:shadow-lg transition-shadow`}
                    >
                      <CardHeader>
                        <div className="h-12 w-12 rounded-xl bg-card border border-border flex items-center justify-center mb-4">
                          <activity.icon className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <CardTitle className="font-serif text-lg text-foreground">
                          {activity.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {activity.description}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-serif text-2xl font-bold text-primary-foreground mb-4">
                Tertarik Bergabung?
              </h2>
              <p className="text-primary-foreground/80 mb-8">
                Hubungi pihak sekolah atau pembina ekstrakurikuler untuk informasi pendaftaran dan jadwal kegiatan.
              </p>
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-foreground/10 text-primary-foreground">
                <Users className="h-5 w-5" />
                <span>Pendaftaran terbuka setiap awal semester</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
