import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import ServiceWorkerRegister from '@/components/service-worker-register'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
const metadataBase = new URL(deploymentHost ? `https://${deploymentHost}` : 'http://localhost:3000')

export const metadata: Metadata = {
  metadataBase,
  applicationName: 'Publix',
  title: { default: 'Publix — Search the digital world', template: '%s | Publix' },
  description: 'Search and explore the digital world with Publix. Discover technology, science, news, images, videos, and useful websites from one clear starting point.',
  keywords: ['Publix', 'digital search', 'web search', 'technology news', 'science', 'web discovery'],
  category: 'technology',
  alternates: metadataBase ? { canonical: '/' } : undefined,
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
    siteName: 'Publix',
    title: 'Publix — Search the digital world',
    description: 'Search and explore technology, science, news, images, videos, and useful websites with Publix.',
    url: metadataBase ? '/' : undefined,
    images: [{ url: '/publix-og.png', width: 1200, height: 630, alt: 'Publix digital-world search and discovery' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Publix — Search the digital world',
    description: 'Search and explore the digital world with Publix.',
    images: ['/publix-og.png'],
  },
  manifest: '/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'Publix' },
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
  return <html lang="en" className={`${geist.variable} ${geistMono.variable} bg-background`}><body className="antialiased">{children}<ServiceWorkerRegister />{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}