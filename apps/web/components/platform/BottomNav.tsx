'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/dashboard', label: 'Home', icon: HomeIcon },
  { href: '/501', label: '501', icon: TargetIcon },
  { href: '/cricket', label: 'Cricket', icon: CricketIcon },
  { href: '/profile', label: 'Profile', icon: ProfileIcon },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav
      className="
        flex items-stretch
        bg-surface-elevated
        border-t border-border
        pb-safe-bottom
      "
      role="navigation"
      aria-label="Main navigation"
    >
      {navItems.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)
        const Icon = item.icon

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`
              flex-1 flex flex-col items-center justify-center gap-1
              min-h-[64px] py-2
              transition-colors duration-150
              ${isActive
                ? 'text-primary'
                : 'text-text-muted hover:text-text-secondary'
              }
            `}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon className="w-6 h-6" filled={isActive} />
            <span className="text-xs uppercase tracking-wider font-body">
              {item.label}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}

function HomeIcon({ className, filled }: { className?: string; filled?: boolean }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.5}
      aria-hidden="true"
    >
      {filled ? (
        <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
      ) : (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
        />
      )}
      {filled && (
        <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
      )}
    </svg>
  )
}

function TargetIcon({ className, filled }: { className?: string; filled?: boolean }) {
  // Dartboard/target icon for 501
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" fill={filled ? 'currentColor' : 'none'} />
      <circle cx="12" cy="12" r="5" stroke={filled ? 'var(--color-surface-base)' : 'currentColor'} fill="none" />
      <circle cx="12" cy="12" r="1.5" fill={filled ? 'var(--color-surface-base)' : 'currentColor'} />
    </svg>
  )
}

function CricketIcon({ className, filled }: { className?: string; filled?: boolean }) {
  // Cricket scoring marks (X pattern)
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={filled ? 2.5 : 1.5}
      strokeLinecap="round"
      aria-hidden="true"
    >
      {/* Three slash marks for cricket scoring */}
      <path d="M7 6l4 12" />
      <path d="M11 6l4 12" />
      <path d="M15 6l4 12" />
      {/* Cross mark */}
      <path d="M5 14l14-4" strokeWidth={filled ? 2.5 : 1.5} />
    </svg>
  )
}

function ProfileIcon({ className, filled }: { className?: string; filled?: boolean }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.5}
      aria-hidden="true"
    >
      {filled ? (
        <>
          <path
            fillRule="evenodd"
            d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z"
            clipRule="evenodd"
          />
        </>
      ) : (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
        />
      )}
    </svg>
  )
}
