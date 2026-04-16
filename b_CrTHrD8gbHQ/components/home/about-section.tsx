import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight } from "lucide-react"

const highlights = [
  "Kurikulum Merdeka yang komprehensif",
  "Program peminatan IPA dan IPS",
  "Tenaga pengajar berpengalaman dan berkualitas",
  "Fasilitas laboratorium lengkap",
  "Kegiatan ekstrakurikuler beragam",
  "Lingkungan belajar yang kondusif",
]

export function AboutSection() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Image Grid */}
          <div className="relative grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="aspect-[4/5] rounded-2xl bg-muted overflow-hidden">
                <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                  <div className="text-center p-6">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                      <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-primary">Kegiatan Belajar</p>
                  </div>
                </div>
              </div>
              <div className="aspect-[4/3] rounded-2xl bg-muted overflow-hidden">
                <div className="w-full h-full bg-secondary/10 flex items-center justify-center">
                  <div className="text-center p-6">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary/20 flex items-center justify-center">
                      <svg className="w-8 h-8 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-secondary">Laboratorium</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="aspect-[4/3] rounded-2xl bg-muted overflow-hidden">
                <div className="w-full h-full bg-accent/10 flex items-center justify-center">
                  <div className="text-center p-6">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                      <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-accent-foreground">Kegiatan Siswa</p>
                  </div>
                </div>
              </div>
              <div className="aspect-[4/5] rounded-2xl bg-muted overflow-hidden">
                <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                  <div className="text-center p-6">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                      <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-primary">Prestasi</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-4 -right-4 lg:bottom-8 lg:right-8 rounded-2xl bg-card shadow-lg p-4 border border-border">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <span className="text-2xl font-bold text-secondary">3+</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Tahun</p>
                  <p className="text-sm text-muted-foreground">Berpengalaman</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="inline-block mb-4 text-sm font-semibold text-secondary uppercase tracking-wider">
              Tentang Kami
            </span>
            <h2 className="mb-6 font-serif text-3xl font-bold text-foreground lg:text-4xl text-balance">
              Membangun Generasi Unggul dan Berakhlak Mulia
            </h2>
            <p className="mb-6 text-muted-foreground leading-relaxed">
              SMA Swasta Bina Bangsa-01 adalah lembaga pendidikan yang berkomitmen untuk mencetak generasi muda yang unggul dalam akademik, berkarakter, dan siap menghadapi tantangan global. Berlokasi di Kotawaringin Timur, Kalimantan Tengah, kami menyediakan pendidikan berkualitas dengan pendekatan holistik.
            </p>
            <p className="mb-8 text-muted-foreground leading-relaxed">
              Dengan SK Pendirian No. 570/0003/Pendidikan-IPO/VII/PDMPTSP-2021, kami terus berkomitmen memberikan pendidikan terbaik bagi putra-putri bangsa.
            </p>

            <ul className="mb-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 shrink-0 text-secondary mt-0.5" />
                  <span className="text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/profil">
                Selengkapnya
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
