'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ThemeToggle } from '@/components/theme-toggle'
import { LogoMark } from '@/components/layouts/logo'

const LINKS = [
  { href: '/demos', label: 'Demos' },
  { href: '/notes', label: 'Notes' },
  { href: '/about', label: 'About' },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <header className="border-b">
      <nav aria-label="Main" className="container mx-auto flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight">
          <LogoMark />
          <span className="hidden sm:inline">AI Trends Hub</span>
          <span className="sr-only sm:hidden">AI Trends Hub, home</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-3">
          {LINKS.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + '/')
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={
                  'rounded-md px-2.5 py-1.5 text-[0.95rem] transition-colors hover:bg-muted ' +
                  (active ? 'font-bold text-foreground underline decoration-blaze decoration-[3px] underline-offset-[10px]' : 'text-muted-foreground')
                }
              >
                {l.label}
              </Link>
            )
          })}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
