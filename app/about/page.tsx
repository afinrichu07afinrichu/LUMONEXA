import type { Metadata } from 'next'
import Link from 'next/link'

const siteUrl = 'https://lumonexa.vercel.app'

export const metadata: Metadata = {
  title: 'What Is Lumonexa? | About the Digital Discovery Platform',
  description: 'Learn what Lumonexa is: a digital discovery platform for exploring websites, research, news, images, videos, apps, places and interactive experiences.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'What Is Lumonexa? | About Lumonexa',
    description: 'Discover what Lumonexa does and how its digital search and discovery experience works.',
    url: `${siteUrl}/about`,
    siteName: 'Lumonexa',
    type: 'article',
  },
}

export default function AboutLumonexaPage() {
  return (
    <main className="app-shell">
      <article className="lumonexa-about" style={{ width: 'min(100% - 36px, 900px)', margin: '64px auto', paddingBottom: 64 }}>
        <p style={{ color: 'var(--cyan)', letterSpacing: '.12em', fontSize: 11 }}>ABOUT THE PLATFORM</p>
        <h1>What is Lumonexa?</h1>
        <p><strong>Lumonexa</strong> is a digital discovery platform designed to help people explore useful information and online experiences from one place. It brings several discovery categories together in a single interface.</p>
        <section>
          <h2>What can you discover?</h2>
          <ul>
            <li><strong>Web:</strong> websites and public information from supported search sources.</li>
            <li><strong>Research:</strong> scholarly publications, scientific papers and learning references.</li>
            <li><strong>News:</strong> reporting and public news feeds from available publishers.</li>
            <li><strong>Images and videos:</strong> visual media indexed by supported public sources.</li>
            <li><strong>Apps and places:</strong> app directories and location information from supported data sources.</li>
            <li><strong>Games:</strong> interactive experiences, including experimental prototypes.</li>
          </ul>
        </section>
        <section>
          <h2>How does Lumonexa work?</h2>
          <p>For each category, Lumonexa requests information from the sources available to that feature and presents returned results in one interface. Coverage, freshness and availability can differ by category, provider, device and browser. Where available, results link to their original sources.</p>
        </section>
        <section>
          <h2>Is Lumonexa a search engine?</h2>
          <p>Lumonexa is a multi-category digital search and discovery platform. It combines results from supported public sources and directories. It does not claim to crawl or index the entire web independently, and it does not own third-party content shown in search results.</p>
        </section>
        <section>
          <h2>Development status</h2>
          <p>Lumonexa is developed iteratively. Some discovery features are available, while experimental games and advanced interactive capabilities may still be under development. Feature availability can vary by device and browser.</p>
        </section>
        <section>
          <h2>Lumonexa brand</h2>
          <p>Lumonexa is the parent brand for its product ecosystem. Products follow the naming pattern “[Product Name] by Lumonexa” and display “Powered by Lumonexa”.</p>
          <p><Link href="/brand">Read the official brand standards</Link> · <Link href="/">Explore Lumonexa</Link> · <Link href="/games">Visit Games</Link></p>
        </section>
      </article>
    </main>
  )
}
