import type { Metadata } from 'next'
import { Lato, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const lato = Lato({ 
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-lato"
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair"
})

export const metadata: Metadata = {
  title: 'SMA Swasta Bina Bangsa-01 | Kotawaringin Timur',
  description: 'Website resmi SMA Swasta Bina Bangsa-01 - Mewujudkan Insan Intelek, Unggul, Berdaya Saing, Berwawasan Lingkungan dan Iptek Berlandaskan Iman dan Taqwa',
  keywords: ['SMA Bina Bangsa', 'SMA Swasta', 'Kotawaringin Timur', 'Kalimantan Tengah', 'Sekolah Menengah Atas'],
  authors: [{ name: 'SMA Swasta Bina Bangsa-01' }],
  openGraph: {
    title: 'SMA Swasta Bina Bangsa-01',
    description: 'Mewujudkan Insan Intelek, Unggul, Berdaya Saing, Berwawasan Lingkungan dan Iptek Berlandaskan Iman dan Taqwa',
    type: 'website',
    locale: 'id_ID',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${lato.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
