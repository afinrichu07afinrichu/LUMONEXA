'use client'

import { UserRound } from 'lucide-react'
import type { NeuralProfile } from '@/components/neural-id'

export function AccountAccess({ profile, onClick }: { profile: NeuralProfile | null; onClick: () => void }) {
  const name = profile?.name.trim()
  const initials = name?.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
  const color = profile?.color || 'cyan'

  return (
    <button
      type="button"
      className="account-access"
      aria-label={name ? `Open Lumonexa Neural ID for ${name}` : 'Open Lumonexa Neural ID'}
      title={name || 'Lumonexa Neural ID'}
      onClick={onClick}
    >
      {initials ? <span className={`account-avatar tone-${color}`} aria-hidden="true">{initials}</span> : <UserRound size={17} aria-hidden="true"/>}
      {name && <span className="account-access-name">{name.split(/\s+/)[0]}</span>}
    </button>
  )
}
