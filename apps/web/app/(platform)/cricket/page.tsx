import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cricket',
}

export default function CricketPage() {
  return (
    <div className="h-full flex flex-col items-center justify-center px-6">
      <div className="text-center">
        {/* Cricket marks icon */}
        <svg
          className="w-16 h-16 text-text-muted mx-auto mb-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M7 6l4 12" />
          <path d="M11 6l4 12" />
          <path d="M15 6l4 12" />
          <path d="M5 14l14-4" />
        </svg>

        <h1 className="font-display text-5xl text-text-primary tracking-wider mb-3">
          CRICKET
        </h1>
        <p className="text-text-muted text-sm uppercase tracking-widest">
          Coming Soon
        </p>
      </div>
    </div>
  )
}
