import Link from "next/link"
import { GraduationCap, MapPin, Phone, Mail, Clock } from "lucide-react"

const quickLinks = [
  { href: "/profil", label: "Profil Sekolah" },
  { href: "/profil/guru", label: "Guru & Pengajar" },
  { href: "/akademik/peminatan", label: "Penjurusan" },
  { href: "/ekstrakurikuler", label: "Ekstrakurikuler" },
  { href: "/sarana", label: "Sarana Prasarana" },
  { href: "/berita", label: "Berita Sekolah" },
]

const akademikLinks = [
  { href: "/akademik/peminatan", label: "IPA & IPS" },
  { href: "/akademik/seragam", label: "Seragam Sekolah" },
  { href: "/akademik/jam-sekolah", label: "Jam Sekolah" },
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Wave Top */}
      <div className="w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-16"
          style={{ transform: "rotate(180deg)" }}
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-background"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* School Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-foreground/10">
                <GraduationCap className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold">SMA Bina Bangsa-01</h3>
                <p className="text-sm text-primary-foreground/70">Kotawaringin Timur</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Mewujudkan Insan Intelek, Unggul, Berdaya Saing, Berwawasan Lingkungan dan Iptek Berlandaskan Iman dan Taqwa.
            </p>
            <div className="pt-2">
              <p className="text-xs text-primary-foreground/60">
                SK Pendirian: 570/0003/Pendidikan-IPO/VII/PDMPTSP-2021
              </p>
              <p className="text-xs text-primary-foreground/60">
                Tanggal: 26 Juli 2021
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold mb-4 text-lg">Tautan Cepat</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Akademik */}
          <div>
            <h4 className="font-serif font-semibold mb-4 text-lg">Akademik</h4>
            <ul className="space-y-2">
              {akademikLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif font-semibold mb-4 text-lg">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 mt-0.5 text-accent" />
                <span className="text-sm text-primary-foreground/80">
                  Jl. Jend. Sudirman KM. 62, Ds. Pondok Damar, Kec. Mentaya Hilir Utara, Kab. Kotawaringin Timur, Kalimantan Tengah
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-accent" />
                <span className="text-sm text-primary-foreground/80">
                  Senin - Sabtu: 06.15 - 14.00 WIB
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-accent" />
                <span className="text-sm text-primary-foreground/80">
                  (0531) XXX-XXXX
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-accent" />
                <span className="text-sm text-primary-foreground/80">
                  info@smabinabangsa01.sch.id
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/60">
              &copy; {new Date().getFullYear()} SMA Swasta Bina Bangsa-01. Hak Cipta Dilindungi.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/profil"
                className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
              >
                Kebijakan Privasi
              </Link>
              <Link
                href="/kontak"
                className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
              >
                Kontak
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
