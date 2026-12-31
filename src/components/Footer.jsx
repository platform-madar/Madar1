import { NAV_LINKS, SOCIALS } from '../data'

export default function Footer() {
  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="relative z-10 mt-10 border-t border-gold/20 bg-night-800/60 backdrop-blur-xl">
      <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <img src="/logo.png" alt="مَدار" className="h-9 w-auto rounded" />
            <span className="text-gold-light font-extrabold">منصة مَدار</span>
          </div>
          <p className="text-gold text-sm font-semibold mb-2">مَدار… ليستقيم المسار.</p>
          <p className="text-slate-400 text-sm leading-7">
            منصة إلكترونية متكاملة تقود مسارك نحو المستقبل بحلول رقمية مبتكرة وذكية.
          </p>
        </div>

        <div>
          <h4 className="text-gold-light font-bold mb-3">روابط سريعة</h4>
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <button onClick={() => goTo(l.id)} className="text-slate-300 text-sm hover:text-gold-light transition-colors">
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-gold-light font-bold mb-3">تابعنا</h4>
          <div className="flex gap-2.5">
            {[
              { key: 'whatsapp', icon: 'fa-brands fa-whatsapp', color: '#25D366' },
              { key: 'facebook', icon: 'fa-brands fa-facebook-f', color: '#1877F2' },
              { key: 'instagram', icon: 'fa-brands fa-instagram', color: '#E1306C' },
              { key: 'telegram', icon: 'fa-brands fa-telegram', color: '#229ED9' },
            ].map((s) => (
              <a key={s.key} href={SOCIALS[s.key]} target="_blank" rel="noopener noreferrer" aria-label={s.key}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white transition-transform hover:-translate-y-1"
                style={{ background: s.color }}>
                <i className={s.icon}></i>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-gold/10 py-4 text-center text-slate-500 text-xs">
        © 2026 منصة مَدار — جميع الحقوق محفوظة
      </div>
    </footer>
  )
}
