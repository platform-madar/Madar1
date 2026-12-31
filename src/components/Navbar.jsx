import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS } from '../data'

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`sticky top-2 sm:top-2.5 z-50 w-full max-w-5xl mx-auto mb-6 sm:mb-7 px-3 sm:px-4 py-2.5 rounded-2xl border border-gold/35 flex items-center justify-between gap-2 transition-all duration-300 ${
        scrolled ? 'bg-night-700/95 shadow-2xl shadow-black/50' : 'bg-night-700/90'
      } backdrop-blur-xl`}
    >
      <button onClick={() => goTo('home')} className="flex items-center gap-2 text-gold-light font-extrabold text-sm whitespace-nowrap">
        <img src="/logo.png" alt="مَدار" className="h-8 w-auto rounded" />
        <span>منصة مَدار</span>
      </button>

      {/* روابط سطح المكتب */}
      <div className="hidden md:flex items-center gap-1.5">
        {NAV_LINKS.map((link) => (
          <button
            key={link.id}
            onClick={() => goTo(link.id)}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-bold whitespace-nowrap transition-all duration-200 ${
              activeSection === link.id
                ? 'bg-gradient-to-br from-gold to-gold-dark text-night-800'
                : 'text-slate-200 hover:text-gold-light hover:bg-gold/10'
            }`}
          >
            {link.label}
          </button>
        ))}
      </div>

      {/* زر القائمة للجوال */}
      <button
        className="md:hidden text-gold-light text-xl px-2"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="القائمة"
      >
        <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
      </button>

      {/* قائمة الجوال */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full right-0 left-0 mt-2 mx-1 rounded-2xl border border-gold/35 bg-night-700/95 backdrop-blur-xl p-3 flex flex-col gap-1 shadow-2xl shadow-black/60"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => goTo(link.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold text-right transition-all duration-200 ${
                  activeSection === link.id
                    ? 'bg-gradient-to-br from-gold to-gold-dark text-night-800'
                    : 'text-slate-200 hover:bg-gold/10'
                }`}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
