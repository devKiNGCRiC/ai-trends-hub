import { Navbar } from '@/components/layouts/navbar'
import { Footer } from '@/components/layouts/footer'

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
    </>
  )
}

// Inner pages: a left-aligned title block, then content.
export function PageShell({
  title,
  intro,
  wide = false,
  children,
}: {
  title: React.ReactNode
  intro?: React.ReactNode
  wide?: boolean
  children: React.ReactNode
}) {
  return (
    <SiteFrame>
      <div className={`container mx-auto pt-12 md:pt-16 ${wide ? '' : 'max-w-4xl'}`}>
        <h1 className="text-4xl font-bold md:text-[3.4rem]">{title}</h1>
        {intro && <p className="mt-4 max-w-[60ch] text-lg text-muted-foreground">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </SiteFrame>
  )
}
