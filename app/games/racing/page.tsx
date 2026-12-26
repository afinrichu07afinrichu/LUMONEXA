import type { Metadata } from 'next'
import PixblixRacing from '@/components/pixblix-racing'
import '../games.css'
export const metadata: Metadata = {
  title: 'Highway Racing',
  description: 'Play the Publix offline highway racing game prototype.',
  alternates: { canonical: '/games/racing' },
}

export default function RacingPage(){return <PixblixRacing/>}
