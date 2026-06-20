import type { Metadata, Viewport } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Franco Cornejo - Experto Arbell | Descubrí tu Esencia',
  description:
    'Encontrar un perfume no es elegir un aroma. Es descubrir una parte de vos. Descubrí tu ADN Olfativo con Franco Cornejo, Experto Arbell. Jesús María, Córdoba.',
  keywords: [
    'perfumes',
    'Arbell',
    'fragancias',
    'Argentina',
    'Córdoba',
    'Jesús María',
    'Franco Cornejo',
    'ÍNDIGO',
    'descubre tu esencia',
  ],
  authors: [{ name: 'Franco Cornejo — Experto Arbell' }],
  openGraph: {
    title: 'Franco Cornejo - Experto Arbell | Descubrí tu Esencia',
    description:
      'Encontrar un perfume no es elegir un aroma. Es descubrir una parte de vos. Descubrí tu ADN Olfativo gratis.',
    type: 'website',
    locale: 'es_AR',
    siteName: 'Franco Cornejo - Experto Arbell',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Franco Cornejo - Experto Arbell | Descubrí tu Esencia',
    description:
      'Descubrí tu ADN Olfativo. Una experiencia personalizada de fragancias con Franco Cornejo, Experto Arbell.',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0e1a',
  width: 'device-width',
  initialScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es-AR"
      className={`${inter.variable} ${cormorant.variable} bg-background`}
    >
      <body className="antialiased">{children}</body>
    </html>
  )
}
