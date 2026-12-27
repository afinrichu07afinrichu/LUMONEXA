import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import ServiceWorkerRegister from '@/components/service-worker-register'
import LumonexaBrandFooter from '@/components/lumonexa-brand-footer'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

const productionHost = 'lumonexa.vercel.app'
const metadataBase = new URL(`https://${productionHost}`)

export const metadata: Metadata = {
  metadataBase,
  applicationName: 'Lumonexa',
  title: { default: 'Lumonexa — Search the digital world', template: '%s | Lumonexa' },
  description: 'Search and explore the digital world with Lumonexa. Discover technology, science, news, images, videos, and useful websites from one clear starting point.',
  keywords: ['Lumonexa', 'digital search', 'web search', 'technology news', 'science', 'web discovery'],
  category: 'technology',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  verification: {
    google: 'VdtMPA2W6FvkWejAJKL4nGNM4EixZ98EHLy5pZKPxjA',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Lumonexa',
    title: 'Lumonexa — Search the digital world',
    description: 'Search and explore technology, science, news, images, videos, and useful websites with Lumonexa.',
    images: [{ url: '/icon-512.png', width: 1200, height: 630, alt: 'Lumonexa digital-world search and discovery' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lumonexa — Search the digital world',
    description: 'Search and explore the digital world with Lumonexa.',
    images: ['/icon-512.png'],
  },
  manifest: '/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'Lumonexa' },
  formatDetection: { telephone: false },
  icons: { icon: '/icon.svg', apple: '/icon.svg' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [{ media: '(prefers-color-scheme: dark)', color: '#050811' }, { media: '(prefers-color-scheme: light)', color: '#F8FAFC' }],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${geist.variable} ${geistMono.variable} bg-background`}><body className="antialiased">{children}<LumonexaBrandFooter /><ServiceWorkerRegister />{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
