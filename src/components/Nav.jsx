import { useState, useEffect } from 'react'
import { cn } from '../lib/utils'

const links = [
  { href: '#programa', label: 'Programa' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#acceso', label: 'Acceso' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-[background-color,box-shadow] duration-300',
        scrolled
          ? 'bg-bg/80 shadow-[0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-sm'
          : 'bg-transparent'
      )}
      aria-label="Navegación principal"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="font-display text-xl font-bold text-accent">
          LUMINA
        </a>
        <div className="flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden text-sm font-medium text-fg-secondary transition-colors duration-200 hover:text-accent focus:text-accent focus:outline-none sm:block"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#acceso"
            className="inline-flex items-center justify-center rounded-sm border border-accent/60 px-4 py-2 text-sm font-medium text-accent transition-[transform,background-color,color,border-color] duration-200 ease-out hover:bg-accent hover:text-bg focus:bg-accent focus:text-bg focus:outline-none active:scale-[0.96]"
          >
            Boletos
          </a>
        </div>
      </div>
    </nav>
  )
}
