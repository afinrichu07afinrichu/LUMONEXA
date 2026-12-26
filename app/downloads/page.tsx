import type { Metadata } from 'next'
import PublixDownloads from '@/components/pixblix-downloads'
import '@/app/downloads/downloads.css'
export const metadata: Metadata = { title: 'Downloads', robots: { index: false, follow: false } }

export default function DownloadsPage(){return <PublixDownloads/>}
