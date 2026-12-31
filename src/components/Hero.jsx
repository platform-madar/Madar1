import { motion } from 'framer-motion'

const CARDS = [
  { id: 'about', icon: 'fa-regular fa-compass', title: 'عن مَدار', desc: 'رؤيتنا ورسالتنا في قيادة التحول الرقمي وتوجيه المسار نحو الابتكار.' },
  { id: 'services', icon: 'fa-solid fa-gear', title: 'خدماتنا', desc: 'حلول تقنية متكاملة وخدمات رقمية متطورة تلبي تطلعاتك.' },
  { id: 'contact', icon: 'fa-solid fa-users-viewfinder', title: 'تواصل معنا', desc: 'فريقنا في خدمتكم دائماً، تواصلوا معنا لبناء مستقبلكم الرقمي.' },
]

export default function Hero() {
  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="relative z-10">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 mb-16 lg:mb-20">
        {/* الشعار */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex-1 min-w-[260px] flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gold/10 blur-3xl animate-pulse"></div>
            <img
              src="/logo.png"
              alt="شعار منصة مَدار"
              className="relative w-full max-w-[300px] lg:max-w-[360px] h-auto"
              style={{ filter: 'drop-shadow(0 0 25px rgba(212, 175, 55, 0.35))' }}
            />
          </div>
        </motion.div>

        {/* النصوص */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="flex-[1.2] min-w-[280px] text-center"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gold-light mb-3 flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
            <span>مَدار</span>
            <span className="text-gold font-light">|</span>
            <span className="text-slate-200 font-normal tracking-widest text-3xl sm:text-4xl lg:text-5xl">MADAR</span>
          </h1>

          <div className="flex items-center justify-center gap-4 text-gold text-xl sm:text-2xl font-semibold mb-5">
            <span className="h-px w-10 sm:w-14 bg-gradient-to-l from-transparent to-gold"></span>
            ليستَقيم المَسار
            <span className="h-px w-10 sm:w-14 bg-gradient-to-r from-transparent to-gold"></span>
          </div>

          <p className="text-slate-300 text-base sm:text-lg leading-9 max-w-lg mx-auto mb-8">
            منصة إلكترونية متكاملة تقود مسارك نحو المستقبل بحلول رقمية مبتكرة وذكية.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => goTo('services')} className="btn-gold">
              <i className="fa-solid fa-gear"></i> اكتشف خدماتنا
            </button>
            <button onClick={() => goTo('contact')} className="btn-outline">
              <i className="fa-solid fa-paper-plane"></i> اطلب استشارة
            </button>
          </div>
        </motion.div>
      </div>

      {/* البطاقات الثلاث */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
        {CARDS.map((card, i) => (
          <motion.button
            key={card.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 + i * 0.15, ease: 'easeOut' }}
            whileHover={{ y: -8 }}
            onClick={() => goTo(card.id)}
            className="glass-card p-6 text-right cursor-pointer group"
          >
            <div className="flex items-center gap-3.5 mb-3">
              <div className="icon-box group-hover:bg-gold/25 transition-colors">
                <i className={card.icon}></i>
              </div>
              <h2 className="text-xl font-bold text-gold-light">{card.title}</h2>
            </div>
            <p className="text-slate-300 leading-8 text-sm">{card.desc}</p>
            <div className="mt-4 text-gold text-sm font-bold flex items-center gap-2">
              اقرأ المزيد <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  )
}
