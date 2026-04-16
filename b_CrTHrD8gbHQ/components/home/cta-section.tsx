import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin, Phone, Clock } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-16 lg:py-24 bg-muted/50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231B4F72' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Content */}
          <div>
            <span className="inline-block mb-4 text-sm font-semibold text-secondary uppercase tracking-wider">
              Bergabung Bersama Kami
            </span>
            <h2 className="font-serif text-3xl font-bold text-foreground lg:text-4xl mb-6 text-balance">
              Siap Memulai Perjalanan Pendidikan Terbaik?
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed text-pretty">
              Jadilah bagian dari keluarga besar SMA Bina Bangsa-01. Kami siap membantu putra-putri Anda berkembang menjadi generasi yang unggul, berkarakter, dan siap menghadapi masa depan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link href="/kontak">
                  Hubungi Kami
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/profil">
                  Pelajari Lebih Lanjut
                </Link>
              </Button>
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-card p-6 border border-border shadow-sm">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Lokasi</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Jl. Jend. Sudirman KM. 62, Ds. Pondok Damar, Kec. Mentaya Hilir Utara
              </p>
            </div>

            <div className="rounded-2xl bg-card p-6 border border-border shadow-sm">
              <div className="h-12 w-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Jam Operasional</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Senin - Sabtu<br />
                06.15 - 14.00 WIB
              </p>
            </div>

            <div className="rounded-2xl bg-card p-6 border border-border shadow-sm sm:col-span-2">
              <div className="h-12 w-12 rounded-xl bg-accent/20 flex items-center justify-center mb-4">
                <Phone className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Kontak</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Telepon: (0531) XXX-XXXX<br />
                Email: info@smabinabangsa01.sch.id
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
