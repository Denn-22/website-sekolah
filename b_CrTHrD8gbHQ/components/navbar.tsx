"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, GraduationCap, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const navItems = [
  { href: "/", label: "Beranda" },
  { 
    href: "/profil", 
    label: "Profil",
    children: [
      { href: "/profil", label: "Tentang Kami" },
      { href: "/profil/guru", label: "Guru & Pengajar" },
    ]
  },
  { 
    href: "/akademik", 
    label: "Akademik",
    children: [
      { href: "/akademik/peminatan", label: "Penjurusan & Mapel" },
      { href: "/akademik/seragam", label: "Seragam Sekolah" },
      { href: "/akademik/jam-sekolah", label: "Jam Sekolah" },
    ]
  },
  { href: "/ekstrakurikuler", label: "Ekstrakurikuler" },
  { href: "/sarana", label: "Sarana & Prasarana" },
  { href: "/berita", label: "Berita" },
  { href: "/kontak", label: "Kontak" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-transform group-hover:scale-105">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div className="hidden sm:block">
            <span className="block font-serif text-lg font-bold text-foreground leading-tight">
              SMA Bina Bangsa-01
            </span>
            <span className="block text-xs text-muted-foreground">
              Kotawaringin Timur
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:items-center lg:gap-1">
          {navItems.map((item) => (
            item.children ? (
              <DropdownMenu key={item.href}>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className={cn(
                      "flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground",
                      pathname.startsWith(item.href) && "text-primary"
                    )}
                  >
                    {item.label}
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {item.children.map((child) => (
                    <DropdownMenuItem key={child.href} asChild>
                      <Link 
                        href={child.href}
                        className={cn(
                          pathname === child.href && "bg-accent"
                        )}
                      >
                        {child.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                  pathname === item.href && "text-primary"
                )}
              >
                {item.label}
              </Link>
            )
          ))}
        </div>

        {/* CTA Button Desktop */}
        <div className="hidden lg:block">
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/kontak">Hubungi Kami</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden border-t border-border bg-card">
          <div className="container mx-auto px-4 py-4 space-y-2">
            {navItems.map((item) => (
              item.children ? (
                <div key={item.href} className="space-y-1">
                  <span className="block px-3 py-2 text-sm font-medium text-foreground">
                    {item.label}
                  </span>
                  <div className="pl-4 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors",
                          pathname === child.href && "text-primary bg-primary/5"
                        )}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors",
                    pathname === item.href && "text-primary bg-primary/5"
                  )}
                >
                  {item.label}
                </Link>
              )
            ))}
            <div className="pt-4 px-3">
              <Button asChild className="w-full bg-primary hover:bg-primary/90">
                <Link href="/kontak" onClick={() => setIsOpen(false)}>
                  Hubungi Kami
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
