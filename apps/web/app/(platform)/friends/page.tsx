import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Friends',
}

export default function FriendsPage() {
  return (
    <div className="h-full flex flex-col items-center justify-center px-6">
      <div className="text-center">
        {/* Users icon */}
        <svg
          className="w-16 h-16 text-text-muted mx-auto mb-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>

        <h1 className="font-display text-5xl text-text-primary tracking-wider mb-3">
          FRIENDS
        </h1>
        <p className="text-text-muted text-sm uppercase tracking-widest">
          Coming Soon
        </p>
      </div>
    </div>
  )
}
