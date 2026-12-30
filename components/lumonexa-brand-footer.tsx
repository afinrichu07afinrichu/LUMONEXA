import Link from 'next/link'

export default function LumonexaBrandFooter() {
  return (
    <footer className="lumonexa-brand-footer" aria-label="Lumonexa parent brand">
      <strong>Powered by Lumonexa</strong>
      <span aria-hidden="true">·</span>
      <span>One brand. A family of products.</span>
      <span aria-hidden="true">·</span>
      <Link href="/brand">Brand &amp; product standards</Link>
    </footer>
  )
}
