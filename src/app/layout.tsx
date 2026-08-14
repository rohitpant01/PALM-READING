import type { Metadata } from 'next'
import { Outfit, Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { GlobalBackground } from '@/components/layout/GlobalBackground'
import { SessionTimeout } from '@/components/layout/SessionTimeout'
import { CartSidebar } from '@/components/layout/CartSidebar'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-sans',
})

const cormorant = Cormorant_Garamond({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-heading',
})

export const metadata: Metadata = {
  title: 'Mystic Journeys | Tarot, Astrology & Healing',
  description: 'Premium spiritual services including Tarot Readings, Vedic Astrology, Akashic Records, and Energy Healing. Book your session today.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${cormorant.variable} font-sans antialiased min-h-screen flex flex-col bg-transparent text-foreground`}>
        <SessionTimeout />
        <CartSidebar />
        <GlobalBackground />
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
