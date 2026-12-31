import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SERVICES, SOCIALS, WHATSAPP_NUMBER } from '../data'

const SOCIAL_ICONS = [
  { key: 'whatsapp', icon: 'fa-brands fa-whatsapp', label: 'واتساب', color: '#25D366' },
  { key: 'facebook', icon: 'fa-brands fa-facebook-f', label: 'فيسبوك', color: '#1877F2' },
  { key: 'instagram', icon: 'fa-brands fa-instagram', label: 'إنستجرام', color: '#E1306C' },
  { key: 'telegram', icon: 'fa-brands fa-telegram', label: 'تلجرام', color: '#229ED9' },
]

function ServiceCard({ service, index }) {
  const [open, setOpen] = useState(false)

  const waUrl = (name) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`مرحباً، أرغب في طلب خدمة: ${name}`)}`

  return (
    <div
      className="sticky"
      style={{
        top: `${100 + index * 12}px`,
        zIndex: index + 1,
        marginBottom: '28vh',
      }}
    >
      <motion.article
        initial={{ opacity: 0, x: 80, scale: 0.96, filter: 'blur(4px)' }}
        whileInView={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.75,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="glass-card p-6 sm:p-8 flex flex-col justify-between gap-4 shadow-2xl border-gold/35"
        style={{
          background: 'linear-gradient(145deg, rgba(16, 34, 54, 0.98), rgba(8, 18, 30, 0.99))',
        }}
      >
        <div>
          <div className="flex items-center gap-3.5">
            <div className="icon-box"><i className={service.icon}></i></div>
            <h3 className="text-lg sm:text-xl font-bold text-gold-light leading-snug">{service.title}</h3>
          </div>
          <p className="text-slate-300 text-[0.95rem] leading-8 mt-3.5">{service.desc}</p>
        </div>

        <div className="w-full">
          <button onClick={() => setOpen(!open)} className="btn-gold w-full sm:w-auto">
            <i className={`fa-solid ${open ? 'fa-chevron-down' : 'fa-arrow-left'}`}></i> اطلب الخدمة
          </button>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.22 }}
                className="mt-3 flex items-center flex-wrap gap-2.5 p-3 rounded-xl border border-gold/45 bg-night-800/85"
              >
                {SOCIAL_ICONS.map((s) => (
                  <a
                    key={s.key}
                    href={s.key === 'whatsapp' ? waUrl(service.title) : SOCIALS[s.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.label}
                    aria-label={s.label}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-lg transition-transform hover:-translate-y-1 hover:scale-105"
                    style={{ background: s.color }}
                  >
                    <i className={s.icon}></i>
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.article>
    </div>
  )
}

export default function Services() {
  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="services" className="relative z-10 py-16 overflow-x-clip">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gold-light mb-3 flex items-center justify-center gap-3">
          <i className="fa-solid fa-compass-drafting"></i> خدمات منصة مَدار
        </h2>
        <p className="text-slate-300 text-base sm:text-lg leading-8 max-w-2xl mx-auto">
          حلول متكاملة في المحاسبة، الاستشارات المالية، والأنظمة التقنية لتنظيم أعمالك بدقة ووضوح.
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto pb-12">
        {SERVICES.map((s, i) => (
          <ServiceCard key={s.id} service={s} index={i} />
        ))}
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        <button onClick={() => goTo('contact')} className="btn-gold">
          <i className="fa-solid fa-envelope"></i> تواصل معنا مباشرة
        </button>
      </div>
    </section>
  )
}
