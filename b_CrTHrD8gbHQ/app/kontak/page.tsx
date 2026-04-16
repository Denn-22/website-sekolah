"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send,
  CheckCircle
} from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Alamat",
    details: [
      "Jl. Jend. Sudirman KM. 62",
      "Ds. Pondok Damar, Kec. Mentaya Hilir Utara",
      "Kab. Kotawaringin Timur",
      "Prov. Kalimantan Tengah"
    ],
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Phone,
    title: "Telepon",
    details: ["(0531) XXX-XXXX"],
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@smabinabangsa01.sch.id"],
    color: "bg-accent/20 text-accent-foreground",
  },
  {
    icon: Clock,
    title: "Jam Operasional",
    details: [
      "Senin - Sabtu",
      "06.15 - 14.00 WIB"
    ],
    color: "bg-primary/10 text-primary",
  },
]

export default function KontakPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsLoading(false)
    setIsSubmitted(true)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Hubungi Kami"
          description="Kami siap membantu Anda dengan informasi seputar SMA Bina Bangsa-01"
          breadcrumbs={[
            { label: "Beranda", href: "/" },
            { label: "Kontak" },
          ]}
        />

        {/* Contact Info Cards */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
              {contactInfo.map((info, index) => (
                <Card key={index} className="border-border bg-card hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className={`h-12 w-12 rounded-xl ${info.color} flex items-center justify-center mb-4`}>
                      <info.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-sm text-muted-foreground">
                        {detail}
                      </p>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2 max-w-6xl mx-auto">
              {/* Contact Form */}
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="font-serif text-xl">Kirim Pesan</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Isi formulir di bawah ini untuk menghubungi kami
                  </p>
                </CardHeader>
                <CardContent>
                  {isSubmitted ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary/10 flex items-center justify-center">
                        <CheckCircle className="h-8 w-8 text-secondary" />
                      </div>
                      <h3 className="font-semibold text-lg text-foreground mb-2">
                        Pesan Terkirim!
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Terima kasih telah menghubungi kami. Kami akan segera merespons pesan Anda.
                      </p>
                      <Button 
                        variant="outline" 
                        onClick={() => setIsSubmitted(false)}
                      >
                        Kirim Pesan Lagi
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <label htmlFor="name" className="text-sm font-medium text-foreground">
                            Nama Lengkap <span className="text-destructive">*</span>
                          </label>
                          <Input
                            id="name"
                            name="name"
                            placeholder="Masukkan nama Anda"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="email" className="text-sm font-medium text-foreground">
                            Email <span className="text-destructive">*</span>
                          </label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="email@contoh.com"
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label htmlFor="phone" className="text-sm font-medium text-foreground">
                          Nomor Telepon
                        </label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="08xxxxxxxxxx"
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="subject" className="text-sm font-medium text-foreground">
                          Subjek <span className="text-destructive">*</span>
                        </label>
                        <Input
                          id="subject"
                          name="subject"
                          placeholder="Subjek pesan"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium text-foreground">
                          Pesan <span className="text-destructive">*</span>
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="Tulis pesan Anda di sini..."
                          rows={5}
                          required
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full bg-primary hover:bg-primary/90"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <span className="flex items-center gap-2">
                            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Mengirim...
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Send className="h-4 w-4" />
                            Kirim Pesan
                          </span>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>

              {/* Map */}
              <Card className="border-border bg-card overflow-hidden">
                <CardHeader>
                  <CardTitle className="font-serif text-xl">Lokasi Kami</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    SMA Swasta Bina Bangsa-01, Kotawaringin Timur
                  </p>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="aspect-[4/3] bg-muted relative">
                    {/* Map Placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center bg-primary/5">
                      <div className="text-center p-6">
                        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                          <MapPin className="h-10 w-10 text-primary" />
                        </div>
                        <h3 className="font-semibold text-foreground mb-2">
                          Peta Lokasi
                        </h3>
                        <p className="text-sm text-muted-foreground max-w-xs">
                          Jl. Jend. Sudirman KM. 62, Ds. Pondok Damar, Kec. Mentaya Hilir Utara, Kotawaringin Timur
                        </p>
                      </div>
                    </div>
                    {/* Uncomment and add your Google Maps API key to use embedded map
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!..."
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Lokasi SMA Bina Bangsa-01"
                    />
                    */}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Additional Info */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
                Kunjungi Kami
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Kami menyambut kunjungan dari calon siswa, orang tua/wali, dan masyarakat umum yang ingin mengenal lebih dekat SMA Swasta Bina Bangsa-01. Silakan hubungi kami terlebih dahulu untuk menjadwalkan kunjungan.
              </p>
              <div className="inline-flex flex-wrap items-center justify-center gap-4">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Senin - Sabtu</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">06.15 - 14.00 WIB</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
