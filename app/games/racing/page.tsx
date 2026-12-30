import type { Metadata } from 'next'
import LumonexaRacing from '@/components/pixblix-racing'
import '../games.css'
export const metadata: Metadata = {
  title: 'Highway Racing',
  description: 'Play the Lumonexa offline highway racing game prototype.',
  alternates: { canonical: '/games/racing' },
}

export default function RacingPage(){return <LumonexaRacing/>}
