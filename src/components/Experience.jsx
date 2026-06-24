import { motion } from 'motion/react'

const features = [
  {
    title: 'Instalaciones Inmersivas',
    desc: '12 obras de arte digital que ocupas pabellones enteros. Luz, proyección y sonido diseñados para envolverte por completo.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="1" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
      </svg>
    ),
  },
  {
    title: 'Performances en Vivo',
    desc: 'Artistas nacionales e internacionales presentan piezas únicas creadas específicamente para el festival.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
  {
    title: 'Zona de Diálogo',
    desc: 'Conversatorios, talleres y encuentros con creadores para pensar colectivamente el lugar del arte en la era digital.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    title: 'Food & Música',
    desc: 'Patio gastronómico con propuestas locales y una programación musical constante entre actividades.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
]

export default function Experience() {
  return (
    <section id="experiencia" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="font-mono text-xs tracking-widest uppercase text-muted">
            Vivencias
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-balance sm:text-4xl">
            La Experiencia
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-fg-secondary">
            LUMINA no es un festival para ver — es un festival para habitar.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {features.map((feature, i) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
              className="group rounded-sm border border-white/5 bg-surface p-8 transition-[background-color] duration-200 hover:bg-surface-hover"
            >
              <div className="text-accent/80 transition-[color,transform] duration-200 group-hover:text-accent group-hover:scale-[1.05]">
                {feature.icon}
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-fg">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                {feature.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
