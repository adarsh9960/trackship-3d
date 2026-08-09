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
  description: 'Experience seamless international shipping with our comprehensive logistics network. Real-time 3D tracking, optimized routes, and end-to-end supply chain solutions across 10,000+ Indian pin codes.',
  keywords: ['logistics', 'shipping', 'courier', 'supply chain', 'tracking', 'warehousing', 'B2B', 'transport', 'franchise', 'India', '3D tracking'],
  authors: [{ name: 'Trackship Logistics' }],
  creator: 'Trackship Logistics',
  publisher: 'Trackship Logistics',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://trackshiplogistics.com',
    title: 'Trackship Logistics | Global Shipping Solutions',
    description: 'Pan-India logistics with real-time 3D shipment tracking. Courier franchise opportunities from ₹19,999.',
    siteName: 'Trackship Logistics',
    images: [
      {
        url: 'https://trackshiplogistics.com/logo.png',
        width: 512,
        height: 512,
        alt: 'Trackship Logistics',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trackship Logistics | Global Shipping Solutions',
    description: 'Pan-India logistics with real-time 3D shipment tracking. Courier franchise opportunities from ₹19,999.',
    images: ['https://trackshiplogistics.com/logo.png'],
  },
  icons: {
    icon: '/icon.png',
    shortcut: '/logo.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  category: 'Logistics & Shipping',
  alternates: {
    canonical: 'https://trackshiplogistics.com',
  },
}

export const viewport: Viewport = {
  themeColor: '#05070d',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Trackship Logistics',
  url: 'https://trackshiplogistics.com',
  logo: 'https://trackshiplogistics.com/logo.png',
  description: 'Pan-India courier and logistics services with real-time 3D tracking, B2B freight, cold chain, and franchise opportunities.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '411, 4th Floor, Lotus Business Park Premises, SV Road, Malad West',
    addressLocality: 'Mumbai',
    addressRegion: 'Maharashtra',
    postalCode: '400064',
    addressCountry: 'IN',
  },
  telephone: '+91 9136601185',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-9136601185',
    contactType: 'customer service',
    availableLanguage: ['English', 'Hindi'],
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${fontVars} font-body antialiased`}>
        {children}
      </body>
    </html>
  )
}
