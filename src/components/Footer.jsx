export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-12" role="contentinfo">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div>
          <a href="#" className="font-display text-lg font-bold text-accent">
            LUMINA
          </a>
          <p className="mt-1 text-xs text-fg-secondary">
            Festival de Arte, Luz y Sonido
          </p>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="#"
            className="text-xs text-fg-secondary transition-colors duration-200 hover:text-accent focus:text-accent focus:outline-none"
            aria-label="Instagram"
          >
            Instagram
          </a>
          <a
            href="#"
            className="text-xs text-fg-secondary transition-colors duration-200 hover:text-accent focus:text-accent focus:outline-none"
            aria-label="Twitter / X"
          >
            Twitter
          </a>
          <a
            href="#"
            className="text-xs text-fg-secondary transition-colors duration-200 hover:text-accent focus:text-accent focus:outline-none"
            aria-label="Correo electrónico"
          >
            Correo
          </a>
        </div>
        <p className="text-xs text-fg-secondary/60">
          &copy; {new Date().getFullYear()} LUMINA Festival
        </p>
      </div>
    </footer>
  )
}
