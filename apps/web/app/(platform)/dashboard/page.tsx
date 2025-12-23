import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Extract display name from user metadata
  const displayName = user?.user_metadata?.full_name ||
                      user?.user_metadata?.name ||
                      user?.email?.split('@')[0] ||
                      'Player'

  return (
    <div className="h-full flex flex-col px-6 pt-8 pb-4">
      {/* Header */}
      <header className="mb-8">
        <p className="text-text-muted text-sm uppercase tracking-widest mb-1">
          Welcome back
        </p>
        <h1 className="font-display text-4xl text-text-primary tracking-wide">
          {displayName.toUpperCase()}
        </h1>
      </header>

      {/* Quick Play Section */}
      <section className="mb-8">
        <h2 className="text-text-secondary text-xs uppercase tracking-widest mb-4">
          Quick Play
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <GameCard
            href="/501"
            title="501"
            description="Classic darts"
          />
          <GameCard
            href="/cricket"
            title="Cricket"
            description="Hit the numbers"
          />
        </div>
      </section>

      {/* Recent Games - Placeholder */}
      <section className="flex-1">
        <h2 className="text-text-secondary text-xs uppercase tracking-widest mb-4">
          Recent Games
        </h2>
        <div className="card flex items-center justify-center h-32">
          <p className="text-text-muted text-sm uppercase tracking-wider">
            No games yet
          </p>
        </div>
      </section>
    </div>
  )
}

function GameCard({
  href,
  title,
  description,
}: {
  href: string
  title: string
  description: string
}) {
  return (
    <Link
      href={href}
      className="
        card group
        flex flex-col items-center justify-center
        py-8
        transition-all duration-150
        hover:border-border-hover hover:bg-surface-overlay
        active:scale-[0.98]
      "
    >
      <span className="font-display text-4xl text-text-primary tracking-wider group-hover:text-primary transition-colors">
        {title}
      </span>
      <span className="text-text-muted text-xs uppercase tracking-widest mt-2">
        {description}
      </span>
    </Link>
  )
}
