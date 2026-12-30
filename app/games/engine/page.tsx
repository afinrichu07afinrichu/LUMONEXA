import type { Metadata } from 'next'
import Pixblix3DEngine from '@/components/pixblix-3d-engine'

export const metadata: Metadata = {
  title: 'Neon Highway 3D',
  description: 'Play the Lumonexa WebGL 3D driving prototype offline in single-player mode.',
  robots: { index: true, follow: true },
  alternates: { canonical: '/games/engine' },
}

export default function GameEnginePage() {
  return <Pixblix3DEngine />
}
