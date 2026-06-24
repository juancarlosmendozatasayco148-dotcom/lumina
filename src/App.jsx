import Nav from './components/Nav'
import Hero from './components/Hero'
import Program from './components/Program'
import Experience from './components/Experience'
import Access from './components/Access'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-dvh overflow-x-hidden">
      <a
        href="#programa"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-bg focus:rounded focus:outline-none focus:text-sm focus:font-medium"
      >
        Ir al contenido principal
      </a>
      <Nav />
      <main>
        <Hero />
        <Program />
        <Experience />
        <Access />
      </main>
      <Footer />
    </div>
  )
}
