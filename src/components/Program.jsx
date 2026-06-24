import { motion } from 'motion/react'

const days = [
  {
    day: 'Día 1 · 24 Jun',
    title: 'Umbral',
    events: [
      { time: '10:00', title: 'Apertura — Instalación "Luz Primigenia"', desc: 'Obra inaugural a cargo del Colectivo Cromo' },
      { time: '12:00', title: 'Conversatorio: Arte y Tecnología', desc: 'Mesa redonda con 5 artistas internacionales' },
      { time: '16:00', title: 'Performance: Frecuencias del Espacio', desc: 'Experiencia sonora inmersiva en Sala 360' },
      { time: '20:00', title: 'Apertura de galerías', desc: 'Recorrido libre por las 12 instalaciones permanentes' },
    ],
  },
  {
    day: 'Día 2 · 25 Jun',
    title: 'Expansión',
    events: [
      { time: '10:00', title: 'Taller: Luz y Materia', desc: 'Workshop práctico de escultura lumínica' },
      { time: '13:00', title: 'Instalación interactiva "Campo de Luz"', desc: 'Apertura de la pieza participativa central' },
      { time: '17:00', title: 'Diálogo: El Futuro del Arte Digital', desc: 'Charlas con curadores y directores de museos' },
      { time: '21:00', title: 'Performance Nocturna', desc: 'Espectáculo audiovisual al aire libre' },
    ],
  },
  {
    day: 'Día 3 · 26 Jun',
    title: 'Resonancia',
    events: [
      { time: '11:00', title: 'Cierre de instalaciones interactivas', desc: 'Última oportunidad de interactuar con las obras' },
      { time: '14:00', title: 'Conversatorio: Luz y Percepción', desc: 'Científicos y artistas dialogan sobre la luz' },
      { time: '18:00', title: 'Clausura — Performance Final', desc: 'Gran cierre con orquesta y mapping arquitectónico' },
    ],
  },
]

export default function Program() {
  return (
    <section id="programa" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="font-mono text-xs tracking-widest uppercase text-muted">
            Cronograma
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-balance sm:text-4xl">
            Programa
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-fg-secondary">
            Tres días de experiencias que transforman la relación entre la luz, el espacio y
            quien habita el momento.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {days.map((day, i) => (
            <motion.article
              key={day.day}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="group rounded-sm border border-white/5 bg-surface p-6 transition-[background-color] duration-200 hover:bg-surface-hover"
            >
              <span className="font-mono text-xs tracking-widest uppercase text-accent-secondary">
                {day.day}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-accent">
                {day.title}
              </h3>
              <ul className="mt-6 space-y-5">
                {day.events.map((event) => (
                  <li key={event.title} className="border-t border-white/5 pt-4">
                    <time className="block font-mono text-xs font-medium text-muted">
                      {event.time}
                    </time>
                    <p className="mt-1 text-sm font-medium text-fg">{event.title}</p>
                    <p className="mt-0.5 text-xs text-fg-secondary">{event.desc}</p>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
