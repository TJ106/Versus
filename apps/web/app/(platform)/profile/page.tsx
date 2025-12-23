import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { SignOutButton } from './SignOutButton'

export const metadata: Metadata = {
  title: 'Profile',
}

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const displayName = user?.user_metadata?.full_name ||
                      user?.user_metadata?.name ||
                      user?.email?.split('@')[0] ||
                      'Player'

  const avatarUrl = user?.user_metadata?.avatar_url ||
                    user?.user_metadata?.picture

  return (
    <div className="h-full flex flex-col px-6 pt-8 pb-4">
      {/* Profile Header */}
      <header className="flex items-center gap-4 mb-8">
        {/* Avatar */}
        <div className="w-16 h-16 rounded bg-surface-overlay border border-border flex items-center justify-center overflow-hidden">
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt=""
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="font-display text-2xl text-text-muted">
              {displayName.charAt(0).toUpperCase()}
            </span>
          )}
        </div>

        <div>
          <h1 className="font-display text-3xl text-text-primary tracking-wide">
            {displayName.toUpperCase()}
          </h1>
          <p className="text-text-muted text-sm">
            {user?.email}
          </p>
        </div>
      </header>

      {/* Stats Placeholder */}
      <section className="mb-8">
        <h2 className="text-text-secondary text-xs uppercase tracking-widest mb-4">
          Statistics
        </h2>
        <div className="card">
          <div className="grid grid-cols-3 gap-4 text-center">
            <StatItem label="Games" value="—" />
            <StatItem label="Wins" value="—" />
            <StatItem label="Avg" value="—" />
          </div>
        </div>
      </section>

      {/* Settings Placeholder */}
      <section className="flex-1">
        <h2 className="text-text-secondary text-xs uppercase tracking-widest mb-4">
          Settings
        </h2>
        <div className="space-y-2">
          <SettingsItem label="Notifications" value="Coming soon" />
          <SettingsItem label="Sound Effects" value="Coming soon" />
          <SettingsItem label="Haptic Feedback" value="Coming soon" />
        </div>
      </section>

      {/* Sign Out */}
      <div className="pt-4">
        <SignOutButton />
      </div>
    </div>
  )
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-display text-2xl text-text-primary">{value}</p>
      <p className="text-text-muted text-xs uppercase tracking-widest">{label}</p>
    </div>
  )
}

function SettingsItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="card flex items-center justify-between">
      <span className="text-text-primary text-sm uppercase tracking-wider">{label}</span>
      <span className="text-text-muted text-sm">{value}</span>
    </div>
  )
}
