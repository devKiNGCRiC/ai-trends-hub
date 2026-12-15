'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const dark = resolvedTheme === 'dark'

  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      className="grid h-9 w-9 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
      aria-label={dark ? 'Switch to light map' : 'Switch to night map'}
    >
      <Sun className="hidden h-[1.1rem] w-[1.1rem] dark:block" aria-hidden="true" />
      <Moon className="block h-[1.1rem] w-[1.1rem] dark:hidden" aria-hidden="true" />
    </button>
  )
}
