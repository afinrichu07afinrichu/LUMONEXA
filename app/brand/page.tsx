import Link from 'next/link'
import { LUMONEXA_BRAND } from '@/lib/brand'

export const metadata = {
  title: 'Lumonexa Brand | Official Parent Brand and Standards',
  description: 'Explore the official Lumonexa parent brand, product naming rules, visual identity and ecosystem standards.',
  alternates: { canonical: '/brand' },
}

export default function BrandPage() {
  return (
    <main className="app-shell">
      <header className="site-header">
        <Link className="nav-link" href="/">← Lumonexa Home</Link>
        <span className="system-status"><span className="status-dot" /> PARENT BRAND</span>
      </header>
      <section className="lumonexa-brand-page">
        <p className="hero-kicker">MASTER BRAND · PRODUCT ECOSYSTEM</p>
        <h1 className="lumonexa-brand-wordmark">{LUMONEXA_BRAND.name}</h1>
        <p className="lumonexa-brand-tagline">{LUMONEXA_BRAND.requiredSignature}</p>
        <p className="hero-copy">Lumonexa is the parent brand for products and applications created under this ecosystem.</p>

        <section className="lumonexa-brand-card">
          <h2>Official naming rules</h2>
          <ul>
            <li><strong>Parent brand:</strong> Lumonexa</li>
            <li><strong>Product name:</strong> [Product Name] by Lumonexa</li>
            <li><strong>Required brand signature:</strong> Powered by Lumonexa</li>
            <li>Use the exact spelling and capitalization: Lumonexa.</li>
            <li>Do not use “Powered by Pixblix” in new product interfaces or public brand copy.</li>
          </ul>
        </section>

        <section className="lumonexa-brand-card">
          <h2>Shared design language</h2>
          <p>Use a consistent dark midnight foundation, cyan primary accent, violet secondary accent, gold highlight, Geist typography, accessible contrast, and responsive layouts. Product interfaces may have their own feature colors, but the Lumonexa signature and parent-brand identity must remain consistent.</p>
          <p><strong>Core colors:</strong> Midnight {LUMONEXA_BRAND.colors.midnight} · Cyan {LUMONEXA_BRAND.colors.cyan} · Violet {LUMONEXA_BRAND.colors.violet} · Gold {LUMONEXA_BRAND.colors.gold}.</p>
        </section>

        <section className="lumonexa-brand-card">
          <h2>Shared settings and governance</h2>
          <p>Product teams should keep their own app-specific settings while reusing the Lumonexa identity, naming, support links, privacy disclosures, accessibility rules, and brand signature. A central account or cross-app settings service must only be enabled after shared authentication and data permissions are implemented; this page documents the standard and does not pretend that cross-app sync is already live.</p>
        </section>
      </section>
    </main>
  )
}
