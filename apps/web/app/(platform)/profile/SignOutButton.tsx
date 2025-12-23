'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export function SignOutButton() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleSignOut = async () => {
    setIsLoading(true)
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <button
      onClick={handleSignOut}
      disabled={isLoading}
      className="
        w-full h-[56px]
        flex items-center justify-center
        bg-surface-elevated text-text-secondary
        border border-border rounded
        text-sm uppercase tracking-widest
        transition-all duration-150
        hover:text-error hover:border-error/30
        disabled:opacity-50
      "
    >
      {isLoading ? 'Signing out...' : 'Sign Out'}
    </button>
  )
}
