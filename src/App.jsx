import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { NAV_LINKS } from './data'

export default function App() {
  const [activeSection, setActiveSection] = useState('home')

  // تتبع القسم الظاهر لتمييز الرابط النشط في شريط التنقل
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px' }
    )
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <div className="bg-stars min-h-screen flex flex-col">
      <div className="relative z-10 flex-1 flex flex-col max-w-6xl w-full mx-auto px-3.5 sm:px-5 pt-3 pb-10">
        <Navbar activeSection={activeSection} />
        <main className="flex-1">
          <Hero />
          <About />
          <Services />
          <Contact />
        </main>
      </div>
      <Footer />
    </div>
  )
}
