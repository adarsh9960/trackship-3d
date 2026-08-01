import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk, DM_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body-fallback',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Trackship Logistics | Global Shipping Solutions',
  description: 'Experience seamless international shipping with our comprehensive logistics network. Real-time tracking, optimized routes, and end-to-end supply chain solutions.',
  keywords: ['logistics', 'shipping', 'courier', 'supply chain', 'tracking', 'warehousing', 'B2B', 'transport'],
  authors: [{ name: 'Trackship Logistics' }],
  creator: 'Trackship Logistics',
  publisher: 'Trackship Logistics',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://trackshiplogistics.com',
    title: 'Trackship Logistics | Global Shipping Solutions',
    description: 'Experience seamless international shipping with our comprehensive logistics network.',
    siteName: 'Trackship Logistics',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trackship Logistics | Global Shipping Solutions',
    description: 'Experience seamless international shipping with our comprehensive logistics network.',
  },
  icons: {
    icon: '/icon.png',
    shortcut: '/logo.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  themeColor: '#1e3a8a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const fontVars = `${spaceGrotesk.variable} ${dmSans.variable} ${inter.variable} ${jetbrainsMono.variable}`

  return (
    <html lang="en" className={`${fontVars} dark`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://trackshiplogistics.com" />
      </head>
      <body className={`${fontVars} font-body antialiased`}>
        {children}
      </body>
    </html>
  )
}