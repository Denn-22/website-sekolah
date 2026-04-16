import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Sun, Sunset, BookOpen, Coffee, Utensils } from "lucide-react"

export const metadata: Metadata = {
  title: "Jam Sekolah | SMA Swasta Bina Bangsa-01",
  description: "Jadwal dan jam operasional SMA Swasta Bina Bangsa-01",
}

const dailySchedule = [
  { time: "06.15", activity: "Tiba di Sekolah", icon: Sun, color: "bg-amber-100 text-amber-700" },
  { time: "06.30", activity: "Apel Pagi / Doa Bersama", icon: BookOpen, color: "bg-primary/10 text-primary" },
  { time: "07.00", activity: "Jam Pelajaran Dimulai", icon: BookOpen, color: "bg-secondary/10 text-secondary" },
  { time: "09.30", activity: "Istirahat Pertama", icon: Coffee, color: "bg-accent/20 text-accent-foreground" },
  { time: "09.45", activity: "Jam Pelajaran Lanjutan", icon: BookOpen, color: "bg-secondary/10 text-secondary" },
  { time: "12.00", activity: "Istirahat Kedua / Sholat Dzuhur", icon: Utensils, color: "bg-primary/10 text-primary" },
  { time: "12.30", activity: "Jam Pelajaran Terakhir", icon: BookOpen, color: "bg-secondary/10 text-secondary" },
  { time: "14.00", activity: "Pulang Sekolah", icon: Sunset, color: "bg-orange-100 text-orange-700" },
]

export default function JamSekolahPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Jam Sekolah"
          description="Jadwal dan jam operasional kegiatan belajar mengajar"
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Akademik" },
            { label: "Jam Sekolah" },
          ]}
        />

        {/* Main Time Display */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="grid gap-6 md:grid-cols-2">
                {/* Jam Masuk */}
                <Card className="border-2 border-secondary/30 bg-secondary/5 overflow-hidden">
                  <CardContent className="p-8 text-center">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-secondary/10 flex items-center justify-center">
                      <Sun className="h-12 w-12 text-secondary" />
                    </div>
                    <Badge className="mb-4 bg-secondary text-secondary-foreground">
                      Jam Masuk
                    </Badge>
                    <div className="font-serif text-5xl font-bold text-foreground mb-2">
                      06.15
                    </div>
                    <p className="text-lg text-secondary font-medium">WIB</p>
                    <p className="mt-4 text-sm text-muted-foreground">
                      Tiba di Sekolah
                    </p>
                  </CardContent>
                </Card>

                {/* Jam Pulang */}
                <Card className="border-2 border-primary/30 bg-primary/5 overflow-hidden">
                  <CardContent className="p-8 text-center">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                      <Sunset className="h-12 w-12 text-primary" />
                    </div>
                    <Badge className="mb-4 bg-primary">
                      Jam Pulang
                    </Badge>
                    <div className="font-serif text-5xl font-bold text-foreground mb-2">
                      14.00
                    </div>
                    <p className="text-lg text-primary font-medium">WIB</p>
                    <p className="mt-4 text-sm text-muted-foreground">
                      Pulang Sekolah
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Daily Schedule Timeline */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
                  Jadwal Harian
                </h2>
                <p className="text-muted-foreground">
                  Rincian kegiatan harian di SMA Swasta Bina Bangsa-01
                </p>
              </div>

              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border md:left-1/2 md:-translate-x-0.5" />

                {/* Timeline Items */}
                <div className="space-y-6">
                  {dailySchedule.map((item, index) => (
                    <div 
                      key={index}
                      className={`relative flex items-center gap-6 ${
                        index % 2 === 0 ? 'md:flex-row-reverse' : ''
                      }`}
                    >
                      {/* Time Badge - Desktop */}
                      <div className={`hidden md:block flex-1 ${
                        index % 2 === 0 ? 'text-left' : 'text-right'
                      }`}>
                        <span className="inline-block px-4 py-2 rounded-full bg-card border border-border font-mono text-lg font-bold text-foreground">
                          {item.time}
                        </span>
                      </div>

                      {/* Center Dot */}
                      <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                        <div className={`h-8 w-8 rounded-full ${item.color} flex items-center justify-center border-4 border-background`}>
                          <item.icon className="h-4 w-4" />
                        </div>
                      </div>

                      {/* Content Card */}
                      <div className={`flex-1 ml-16 md:ml-0 ${
                        index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                      }`}>
                        <Card className="border-border bg-card">
                          <CardContent className="p-4">
                            {/* Time Badge - Mobile */}
                            <span className="md:hidden inline-block mb-2 px-3 py-1 rounded-full bg-muted text-sm font-mono font-bold text-foreground">
                              {item.time}
                            </span>
                            <h3 className="font-semibold text-foreground">
                              {item.activity}
                            </h3>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Info Box */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <Card className="border-border bg-primary/5 border-l-4 border-l-primary">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">
                        Informasi Penting
                      </h3>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>Siswa diharapkan tiba di sekolah sebelum pukul 06.15 WIB</li>
                        <li>Keterlambatan akan dicatat dan dilaporkan kepada orang tua/wali</li>
                        <li>Kegiatan ekstrakurikuler dilaksanakan setelah jam pulang sekolah</li>
                        <li>Jadwal dapat berubah sewaktu-waktu sesuai kebutuhan</li>
                      </ul>
                    </div>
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
