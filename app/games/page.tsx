import type { Metadata } from 'next'
import LumonexaGames from '@/components/pixblix-games'
import GamePerformanceMonitor from '@/components/game-performance-monitor'
import '@/app/games/games.css'

export const metadata: Metadata = {
  title: 'Games',
  description: 'Explore built-in games and playable driving prototypes in Lumonexa.',
  alternates: { canonical: '/games' },
}

export default function GamesPage(){
  return <>
    <div className="racing-feature">
      <div><span>NEW · WEBGL 3D PROTOTYPE</span><strong>🚘 Neon Highway 3D</strong><small>Real-time WebGL scene · Offline single player</small></div>
      <a href="/games/engine">PLAY 3D DEMO →</a>
    </div>
    <div className="racing-feature">
      <div><span>PLAYABLE 2D PROTOTYPE</span><strong>🏎️ Ultimate Highway Racing</strong><small>Perspective racing · Offline single player</small></div>
      <a href="/games/racing">PLAY RACING →</a>
    </div>
    <LumonexaGames/>
    <GamePerformanceMonitor/>
  </>
}
