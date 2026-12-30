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
      <article className="lumonexa-about">
        <p className="lumonexa-seo-kicker">ABOUT THE PLATFORM</p>
        <h1>What is Lumonexa?</h1>
        <p><strong>Lumonexa</strong> is a digital discovery platform designed to help people explore useful information and online experiences from one place. It brings several discovery categories together in a single interface instead of requiring a separate starting point for every type of resource.</p>

        <section className="lumonexa-about-card">
          <h2>What does Lumonexa help you discover?</h2>
          <ul>
            <li><strong>Web:</strong> websites and public web information from supported search sources.</li>
            <li><strong>Research:</strong> scholarly publications, scientific papers and learning references.</li>
            <li><strong>News:</strong> current reporting and public news feeds from available publishers.</li>
            <li><strong>Images and videos:</strong> visual media indexed by supported public sources.</li>
            <li><strong>Apps:</strong> app listings and directories, including links to their original platforms.</li>
            <li><strong>Places:</strong> place and location information from supported map data sources.</li>
            <li><strong>Games:</strong> a games area with interactive experiences, including experimental prototypes.</li>
          </ul>
        </section>

        <section>
          <h2>How Lumonexa works</h2>
          <p>When someone searches in Lumonexa, the platform requests information from the sources available for that category and presents the returned results in one interface. Coverage, freshness and availability can differ between categories and providers. Where available, results link back to the original source so visitors can check the publisher's information.</p>
        </section>

        <section>
          <h2>Who is Lumonexa for?</h2>
          <p>Lumonexa is intended for people who want a convenient starting point for discovering websites, learning resources, news, media, apps, places and interactive digital experiences.</p>
        </section>

        <section>
          <h2>Is Lumonexa a search engine?</h2>
          <p>Lumonexa is a multi-category digital search and discovery platform. It combines results from supported public sources and directories. It does not claim to crawl or index the entire web independently, and it does not own the third-party content shown in search results.</p>
        </section>

        <section>
          <h2>Our development approach</h2>
          <p>Lumonexa is being developed iteratively. Some areas are established discovery features, while others—especially experimental games and advanced interactive capabilities—may still be under development. Feature availability can vary by device and browser.</p>
        </section>

        <section className="lumonexa-about-card">
          <h2>Lumonexa brand</h2>
          <p>Lumonexa is the parent brand for its product ecosystem. Products created under the brand follow the naming pattern “[Product Name] by Lumonexa” and display the signature “Powered by Lumonexa”.</p>
          <p><Link href="/brand">Read the official Lumonexa brand standards</Link>.</p>
        </section>

        <p><Link href="/">Explore Lumonexa</Link> · <Link href="/games">Visit Games</Link></p>
      </article>
    </main>
  )
}
