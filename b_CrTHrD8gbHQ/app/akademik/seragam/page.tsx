import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shirt, Calendar } from "lucide-react"

export const metadata: Metadata = {
  title: "Seragam Sekolah | SMA Swasta Bina Bangsa-01",
  description: "Jadwal pemakaian seragam sekolah SMA Swasta Bina Bangsa-01",
}

const seragamSchedule = [
  {
    days: "Senin - Selasa",
    uniform: "Putih Abu-Abu",
    description: "Seragam nasional dengan kemeja putih dan celana/rok abu-abu",
    color: "bg-gray-100 border-gray-300",
    iconColor: "bg-gray-200 text-gray-600",
  },
  {
    days: "Rabu - Kamis",
    uniform: "Batik Wilmar",
    description: "Seragam batik khas sekolah dengan motif Wilmar",
    color: "bg-amber-50 border-amber-200",
    iconColor: "bg-amber-100 text-amber-700",
  },
  {
    days: "Jumat - Sabtu",
    uniform: "Pramuka",
    description: "Seragam Pramuka dengan atribut lengkap",
    color: "bg-amber-100 border-amber-300",
    iconColor: "bg-amber-200 text-amber-800",
  },
]

const uniformGuidelines = [
  "Seragam harus selalu bersih, rapi, dan disetrika",
  "Baju dimasukkan ke dalam celana/rok",
  "Menggunakan ikat pinggang hitam",
  "Sepatu hitam polos dengan kaos kaki putih",
  "Rambut rapi dan tidak diwarnai",
  "Kuku bersih dan tidak panjang",
  "Tidak menggunakan aksesoris berlebihan",
  "Membawa atribut nama dan logo sekolah",
]

export default function SeragamPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Seragam Sekolah"
          description="Jadwal dan ketentuan pemakaian seragam sekolah"
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Akademik" },
            { label: "Seragam Sekolah" },
          ]}
        />

        {/* Jadwal Seragam */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <Badge className="mb-4 bg-primary">
                  Jadwal Mingguan
                </Badge>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
                  Jadwal Pemakaian Seragam
                </h2>
                <p className="text-muted-foreground">
                  Berikut adalah jadwal pemakaian seragam sekolah yang berlaku untuk seluruh siswa
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {seragamSchedule.map((item, index) => (
                  <Card 
                    key={index} 
                    className={`border-2 ${item.color} hover:shadow-lg transition-shadow`}
                  >
                    <CardHeader className="text-center pb-4">
                      <div className={`w-16 h-16 mx-auto rounded-2xl ${item.iconColor} flex items-center justify-center mb-4`}>
                        <Shirt className="h-8 w-8" />
                      </div>
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium text-muted-foreground">
                          {item.days}
                        </span>
                      </div>
                      <CardTitle className="font-serif text-xl text-foreground">
                        {item.uniform}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-center pt-0">
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Visual Preview */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-8 text-center">
                Tampilan Seragam
              </h2>
              
              <div className="grid gap-6 md:grid-cols-3">
                {/* Putih Abu-Abu */}
                <div className="rounded-2xl bg-card border border-border overflow-hidden">
                  <div className="aspect-[3/4] bg-gray-100 flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className="w-24 h-32 mx-auto mb-4 rounded-lg bg-white border-2 border-gray-200 flex flex-col items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-gray-200 mb-2"></div>
                        <div className="w-12 h-2 rounded bg-gray-300 mb-1"></div>
                        <div className="w-14 h-12 rounded-b bg-gray-400"></div>
                      </div>
                      <p className="text-sm font-medium text-gray-600">Putih Abu-Abu</p>
                    </div>
                  </div>
                  <div className="p-4 text-center">
                    <p className="text-sm text-muted-foreground">Senin - Selasa</p>
                  </div>
                </div>

                {/* Batik */}
                <div className="rounded-2xl bg-card border border-border overflow-hidden">
                  <div className="aspect-[3/4] bg-amber-50 flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className="w-24 h-32 mx-auto mb-4 rounded-lg border-2 border-amber-200 flex flex-col items-center justify-center overflow-hidden" style={{
                        background: "repeating-linear-gradient(45deg, #f59e0b20, #f59e0b20 10px, #fbbf2420 10px, #fbbf2420 20px)"
                      }}>
                        <div className="w-16 h-16 rounded-full bg-amber-200 mb-2"></div>
                        <div className="w-12 h-2 rounded bg-amber-400 mb-1"></div>
                        <div className="w-14 h-12 rounded-b bg-amber-500/50"></div>
                      </div>
                      <p className="text-sm font-medium text-amber-700">Batik Wilmar</p>
                    </div>
                  </div>
                  <div className="p-4 text-center">
                    <p className="text-sm text-muted-foreground">Rabu - Kamis</p>
                  </div>
                </div>

                {/* Pramuka */}
                <div className="rounded-2xl bg-card border border-border overflow-hidden">
                  <div className="aspect-[3/4] bg-amber-100 flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className="w-24 h-32 mx-auto mb-4 rounded-lg bg-amber-700 border-2 border-amber-800 flex flex-col items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-amber-600 mb-2"></div>
                        <div className="w-12 h-2 rounded bg-amber-900 mb-1"></div>
                        <div className="w-14 h-12 rounded-b bg-amber-800"></div>
                      </div>
                      <p className="text-sm font-medium text-amber-800">Pramuka</p>
                    </div>
                  </div>
                  <div className="p-4 text-center">
                    <p className="text-sm text-muted-foreground">Jumat - Sabtu</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Guidelines */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
                  Ketentuan Seragam
                </h2>
                <p className="text-muted-foreground">
                  Seluruh siswa wajib mematuhi ketentuan berikut dalam berseragam
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {uniformGuidelines.map((guideline, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 border border-border"
                  >
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-xs font-semibold text-primary">{index + 1}</span>
                    </div>
                    <p className="text-sm text-foreground">{guideline}</p>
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
