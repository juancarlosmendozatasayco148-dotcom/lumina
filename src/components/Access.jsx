import { motion } from 'motion/react'

const tiers = [
  {
    name: 'General',
    price: '$450',
    desc: 'Acceso completo a los 3 días del festival.',
    features: ['Todas las instalaciones', 'Performances generales', 'Zona de diálogo'],
  },
  {
    name: 'Experiencia',
    price: '$750',
    desc: 'Acceso completo + experiencias exclusivas.',
    features: ['Todo lo del pase General', 'Talleres prácticos', 'Zona VIP con vista preferencial', 'Cóctel de bienvenida'],
    featured: true,
  },
  {
    name: 'Mecenas',
    price: '$1,200',
    desc: 'Apoya el festival con beneficios únicos.',
    features: ['Todo lo del pase Experiencia', 'Cena con artistas', 'Obra de edición limitada', 'Nombre en créditos del festival'],
  },
]

export default function Access() {
  return (
    <section id="acceso" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="font-mono text-xs tracking-widest uppercase text-muted">
            Acceso
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-balance sm:text-4xl">
            Asegura tu lugar
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-fg-secondary">
            Boletos limitados. El festival se agota cada año — no esperes al último día.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.article
              key={tier.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className={[
                'relative flex flex-col rounded-sm border p-8 transition-[transform,background-color,box-shadow] duration-200',
                tier.featured
                  ? 'border-accent/50 bg-accent/5 shadow-[0_0_30px_-8px_rgba(232,212,139,0.15)]'
                  : 'border-white/5 bg-surface hover:bg-surface-hover',
              ].join(' ')}
            >
              {tier.featured && (
                <span className="absolute -top-3 left-6 rounded-sm bg-accent px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-widest text-bg">
                  Recomendado
                </span>
              )}
              <h3 className="font-display text-2xl font-bold text-fg">{tier.name}</h3>
              <p className="mt-1 text-sm text-fg-secondary">{tier.desc}</p>
              <p className="mt-4">
                <span
                  className="font-display text-4xl font-bold text-accent"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {tier.price}
                </span>
                <span className="ml-1 text-sm text-fg-secondary">MXN</span>
              </p>
              <ul className="mt-6 space-y-3 border-t border-white/5 pt-6" role="list">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-fg-secondary">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="mt-0.5 shrink-0 text-accent">
                      <path d="M2 7.5L5 10.5L12 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={[
                  'mt-8 inline-flex w-full items-center justify-center rounded-sm px-6 py-3 text-sm font-medium transition-[transform,background-color,color] duration-200 ease-out active:scale-[0.96] focus:outline-none',
                  tier.featured
                    ? 'bg-accent text-bg hover:bg-accent/90 focus:bg-accent/90'
                    : 'border border-accent/60 text-accent hover:bg-accent hover:text-bg focus:bg-accent focus:text-bg',
                ].join(' ')}
                aria-label={`Comprar boleto ${tier.name} por ${tier.price} MXN`}
              >
                Comprar {tier.name}
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
