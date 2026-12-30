import type { Metadata } from 'next'
import { Suspense } from 'react'
import Link from 'next/link'
import LumonexaApp from '@/components/pixblix-app'

const siteUrl = 'https://lumonexa.vercel.app'
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Lumonexa',
  alternateName: 'Lumonexa Digital Discovery',
  url: siteUrl,
  description: 'Lumonexa is a digital discovery platform for exploring web resources, research, news, images, videos, apps and places.',
  inLanguage: 'en',
}
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Lumonexa',
  url: siteUrl,
  logo: `${siteUrl}/icon-512.png`,
  description: 'Lumonexa creates digital discovery tools and products for exploring useful information and experiences online.',
}

export const metadata: Metadata = {
  title: 'Lumonexa | Digital Search, Discovery & Exploration',
  description: 'Lumonexa is a digital discovery platform for exploring web resources, research, news, images, videos, apps and places from one place.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Lumonexa | Digital Search & Discovery',
    description: 'Explore web resources, research, news, images, videos, apps and places with Lumonexa.',
    url: siteUrl,
    siteName: 'Lumonexa',
    type: 'website',
    images: [{ url: '/icon-512.png', width: 512, height: 512, alt: 'Lumonexa' }],
  },
}

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([websiteSchema, organizationSchema]).replace(/</g, '\\u003c') }} />
    <Suspense fallback={<main className="app-shell" aria-label="Loading Lumonexa" />}><LumonexaApp /></Suspense>
    <section className="lumonexa-seo-intro" aria-labelledby="lumonexa-about-heading">
      <div className="lumonexa-seo-inner">
        <p className="lumonexa-seo-kicker">DISCOVER · EXPLORE · CONNECT</p>
        <h1 id="lumonexa-about-heading">What is Lumonexa?</h1>
        <p><strong>Lumonexa</strong> is a digital discovery platform that brings useful online resources into one place. It helps people explore web pages, research, news, images, videos, apps and places through a single search experience.</p>
        <h2>What can you explore with Lumonexa?</h2>
        <ul>
          <li><strong>Web discovery:</strong> find websites and public information from multiple sources.</li>
          <li><strong>Research:</strong> explore scientific papers, scholarly references and learning resources.</li>
          <li><strong>News and media:</strong> discover news, images and videos from available public sources.</li>
          <li><strong>Apps and places:</strong> explore app directories and place information.</li>
          <li><strong>Games:</strong> access the built-in games area and experimental interactive experiences.</li>
        </ul>
        <p>Lumonexa is continuously being developed. Search coverage and experimental features can vary by category, source and device. Search results link to their original publishers where available.</p>
        <p><Link href="/about">Read more about Lumonexa</Link> · <Link href="/brand">Lumonexa brand information</Link> · <Link href="/games">Explore games</Link></p>
      </div>
    </section>
  </>
}
