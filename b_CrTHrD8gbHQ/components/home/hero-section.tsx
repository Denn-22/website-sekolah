import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, Users, Award } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-primary">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container relative mx-auto px-4 py-20 lg:py-32 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2 text-sm text-primary-foreground/90">
              <Award className="h-4 w-4" />
              <span>Terakreditasi</span>
            </div>
            
            <h1 className="mb-6 font-serif text-4xl font-bold leading-tight text-primary-foreground md:text-5xl lg:text-6xl text-balance">
              SMA Swasta Bina Bangsa-01
            </h1>
            
            <p className="mb-8 text-lg text-primary-foreground/80 leading-relaxed max-w-xl mx-auto lg:mx-0 text-pretty">
              Mewujudkan Insan Intelek, Unggul, Berdaya Saing, Berwawasan Lingkungan dan Iptek Berlandaskan Iman dan Taqwa
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
              >
                <Link href="/profil">
                  Pelajari Lebih Lanjut
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
              >
                <Link href="/kontak">
                  Hubungi Kami
                </Link>
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4 lg:gap-6">
            <div className="rounded-2xl bg-primary-foreground/10 backdrop-blur p-6 text-center">
              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Users className="h-6 w-6" />
              </div>
              <div className="font-serif text-3xl font-bold text-primary-foreground">500+</div>
              <p className="text-sm text-primary-foreground/70">Siswa Aktif</p>
            </div>
            
            <div className="rounded-2xl bg-primary-foreground/10 backdrop-blur p-6 text-center">
              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                <BookOpen className="h-6 w-6" />
              </div>
              <div className="font-serif text-3xl font-bold text-primary-foreground">30+</div>
              <p className="text-sm text-primary-foreground/70">Tenaga Pengajar</p>
            </div>
            
            <div className="rounded-2xl bg-primary-foreground/10 backdrop-blur p-6 text-center">
              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Award className="h-6 w-6" />
              </div>
              <div className="font-serif text-3xl font-bold text-primary-foreground">2</div>
              <p className="text-sm text-primary-foreground/70">Program Peminatan</p>
            </div>
            
            <div className="rounded-2xl bg-primary-foreground/10 backdrop-blur p-6 text-center">
              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                <BookOpen className="h-6 w-6" />
              </div>
              <div className="font-serif text-3xl font-bold text-primary-foreground">9+</div>
              <p className="text-sm text-primary-foreground/70">Fasilitas Lengkap</p>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Bottom */}
      <div className="w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-16 lg:h-24"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  )
}
