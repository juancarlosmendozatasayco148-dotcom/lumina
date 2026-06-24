import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { cn } from '../lib/utils'

const readings = [
  { value: '742', label: 'lúmenes · umbral' },
  { value: '1893', label: 'lúmenes · intensidad' },
  { value: '2561', label: 'lúmenes · plenitud' },
  { value: '4082', label: 'lúmenes · expansión' },
]

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [show, setShow] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setShow(false)
      setTimeout(() => {
        setIndex((i) => (i + 1) % readings.length)
        setShow(true)
      }, 400)
    }, 2400)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="hero"
      className="relative flex min-h-dvh items-center overflow-hidden px-6 pt-24 pb-16"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 70% 40%, #E8D48B, transparent)',
        }}
        aria-hidden="true"
      />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="font-mono text-xs tracking-widest uppercase text-muted">
            24–26 Junio 2027 · CDMX
          </span>
          <h1 className="mt-4 font-display text-5xl leading-[1.05] font-bold text-balance sm:text-6xl lg:text-7xl">
            LUMINA
          </h1>
          <p className="mt-3 font-display text-2xl italic leading-snug text-fg-secondary sm:text-3xl">
            Donde la luz se vuelve materia
          </p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-fg-secondary">
            Tres días de arte digital, instalaciones lumínicas y performances sonoras que
            transforman la percepción del espacio y el tiempo.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#acceso"
              className="inline-flex items-center justify-center rounded-sm bg-accent px-6 py-3 text-sm font-medium text-bg transition-[transform,background-color] duration-200 ease-out hover:bg-accent/90 focus:bg-accent/90 focus:outline-none active:scale-[0.96]"
            >
              Asegurar mi lugar
            </a>
            <a
              href="#programa"
              className="inline-flex items-center justify-center rounded-sm border border-fg/20 px-6 py-3 text-sm font-medium text-fg transition-[transform,border-color,color] duration-200 ease-out hover:border-accent/60 hover:text-accent focus:border-accent/60 focus:text-accent focus:outline-none active:scale-[0.96]"
            >
              Ver programa
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className="relative flex flex-col items-center justify-center py-8"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              background: 'radial-gradient(ellipse 60% 50% at 50% 50%, #E8D48B, transparent)',
            }}
            aria-hidden="true"
          />
          <div className="relative">
            <span
              className={cn(
                'block font-display text-8xl font-bold transition-opacity duration-400 sm:text-9xl',
                show ? 'opacity-100' : 'opacity-0'
              )}
              style={{ fontVariantNumeric: 'tabular-nums' }}
              aria-live="polite"
              aria-label={`${readings[index].value} ${readings[index].label}`}
            >
              {readings[index].value}
            </span>
            <div
              className="mx-auto mt-2 h-px w-24 transition-opacity duration-700"
              style={{
                background: 'linear-gradient(90deg, transparent, #E8D48B, transparent)',
                opacity: show ? 0.6 : 0.1,
              }}
              aria-hidden="true"
            />
            <p
              className={cn(
                'mt-3 text-center font-mono text-xs tracking-wider uppercase transition-opacity duration-400',
                show ? 'opacity-60' : 'opacity-0'
              )}
            >
              {readings[index].label}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
