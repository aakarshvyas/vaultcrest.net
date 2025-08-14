import type { Metadata } from 'next'
import { Inter, Space_Grotesk, Orbitron } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })
const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk'
})
const orbitron = Orbitron({ 
  subsets: ['latin'],
  variable: '--font-orbitron'
})

export const metadata: Metadata = {
  title: 'VaultCrest - IT Services & Solutions',
  description: 'Professional IT services including web development, mobile apps, cloud solutions, and digital transformation. Contact us for innovative technology solutions.',
  keywords: 'IT services, web development, mobile apps, cloud solutions, digital transformation, technology consulting',
  authors: [{ name: 'VaultCrest' }],
  creator: 'VaultCrest',
  publisher: 'VaultCrest',
  robots: 'index, follow',
  openGraph: {
    title: 'VaultCrest - IT Services & Solutions',
    description: 'Professional IT services including web development, mobile apps, cloud solutions, and digital transformation.',
    url: 'https://vaultcrest.com',
    siteName: 'VaultCrest',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'VaultCrest IT Services',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VaultCrest - IT Services & Solutions',
    description: 'Professional IT services including web development, mobile apps, cloud solutions, and digital transformation.',
    images: ['/og-image.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${spaceGrotesk.variable} ${orbitron.variable}`}>
        {children}
      </body>
    </html>
  )
}
