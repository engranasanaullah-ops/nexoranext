import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Nexora Interior | Premium Interior Design & Renovation',
  description: 'Nexora Interior and Build Solutions - Transforming spaces into elegant, functional, and visually impressive environments. Residential, commercial, and cafe renovation specialists.',
  keywords: ['interior design', 'renovation', 'home design', 'commercial interiors', 'cafe design', 'false ceiling', 'luxury interiors'],
  openGraph: {
    title: 'Nexora Interior | Premium Interior Design & Renovation',
    description: 'Transforming spaces into elegant, functional, and visually impressive environments.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${playfair.variable} ${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
