// Three nested contour rings with a blaze at the summit.
export function LogoMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M16 3.5c7.6 0 12.8 5.2 12.3 12.2-.5 7-6.3 12.6-13.1 12.3C8.4 27.7 3.4 22.4 3.7 15.6 4 8.6 8.9 3.5 16 3.5Z" fill="none" stroke="hsl(var(--contour))" strokeWidth="1.6" />
      <path d="M16.4 8.6c4.4 0 7.4 3 7 7.1-.3 4-3.7 7.1-7.6 6.9-3.8-.2-6.6-3.2-6.4-7 .2-4 3-7 7-7Z" fill="none" stroke="hsl(var(--contour))" strokeWidth="1.6" />
      <path d="M16.7 13c1.8 0 3 1.3 2.8 3-.2 1.6-1.6 2.8-3.2 2.7-1.6-.1-2.7-1.4-2.6-3 .1-1.6 1.3-2.7 3-2.7Z" fill="hsl(var(--blaze))" stroke="hsl(var(--foreground))" strokeWidth="1.2" />
    </svg>
  )
}
