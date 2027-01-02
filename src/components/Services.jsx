import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SOCIALS, WHATSAPP_NUMBER } from '../data'

const MADAR_SERVICES = [
  {
    id: 'legal',
    icon: 'fa-solid fa-scale-balanced',
    title: '1. مدار القانون',
    subtitle: 'حوكمة العقود والامتثال المؤسسي',
    items: [
      { id: 'legal-a', label: 'أ- صياغة العقود التجارية والقانونية بدقة واحترافية.' },
      { id: 'legal-b', label: 'ب- استشارات قانونية متخصصة.' },
      { id: 'legal-c', label: 'ج- المراجعة والتدقيق على الوثائق والاتفاقيات.' },
    ],
  },
  {
    id: 'advisory',
    icon: 'fa-solid fa-chart-line',
    title: '2. مدار الاستشارات',
    subtitle: 'توجيه استراتيجي ومالي وإداري',
    items: [
      {
        id: 'advisory-a',
        label:
          'أ- مَدار الاستشارات الخاصة و الدعم: جلسات توجيه فردية عابرة للتخصصات تجمع بين حل المشكلات المهنية والمالية والتدريب القيادي النفسي (تنتهي بـ"خارطة طريق" للمستفيد).',
      },
      { id: 'advisory-b', label: 'ب- الاستشارات الإدارية والحلول المحاسبية الذكية.' },
      { id: 'advisory-c', label: 'ج- التخطيط والتحليل والتطوير المؤسسي والمهني.' },
    ],
  },
  {
    id: 'education',
    icon: 'fa-solid fa-graduation-cap',
    title: '3. مدار التعليم',
    subtitle: 'تحويل المعرفة إلى مهارة وأثر',
    items: [
      {
        id: 'education-a',
        label: 'أ- برنامج التميز المتزن: دورة تدريبية متكاملة، تشرح نظام إدارة الذات والأعمال.',
      },
      { id: 'education-b', label: 'ب- ندوات ودورات مسجلة، ورش عمل قصيرة، وكتب إلكترونية.' },
      { id: 'education-c', label: 'ج- التدقيق اللغوي للأبحاث والرسائل العلمية.' },
    ],
  },
  {
    id: 'tech',
    icon: 'fa-solid fa-microchip',
    title: '4. مدار التقنية',
    subtitle: 'هوية بصرية ومنصات رقمية متكاملة',
    items: [
      { id: 'tech-a', label: 'أ- التصميم الفني والهوية البصرية المبتكرة.' },
      { id: 'tech-b', label: 'ب- البرمجة والحلول الرقمية.' },
      { id: 'tech-c', label: 'ج- إنشاء منصات ومواقع رقمية.' },
      { id: 'tech-d', label: 'د- إعداد وإدارة الشبكات والسيرفرات والدعم التقني.' },
    ],
  },
  {
    id: 'systems',
    icon: 'fa-solid fa-server',
    title: '5. مدار الأنظمة',
    subtitle: 'الأنظمة المحاسبية والإدارية المعتمدة',
    unavailable: true,
    items: [
      { id: 'systems-a', label: 'أ- نظام يمن سوفت.' },
      { id: 'systems-b', label: 'ب- نظام إيليت سوفت.' },
      { id: 'systems-c', label: 'ج- نظام سما سوفت.' },
      { id: 'systems-d', label: 'د- نظام إبداع سوفت.' },
      { id: 'systems-e', label: 'هـ- نظام التفوق سوفت.' },
    ],
  },
  {
    id: 'business',
    icon: 'fa-solid fa-briefcase',
    title: '6. مدار الأعمال والاستثمار',
    subtitle: 'مجتمعات نخبة وتطوير الفرص',
    items: [
      {
        id: 'business-a',
        label:
          'أ- نادي مدار لنخبة الأعمال: عضوية مغلقة (سنوية) لمشتركي برامج مدار ورواد الأعمال، تضم لقاءات شهرية مغلقة مع الدكتورة ولاء، ونقاشات وتبادل خبرات.',
      },
      { id: 'business-b', label: 'ب- تطوير المشاريع والاستثمار.' },
    ],
  },
]

const SOCIAL_ICONS = [
  { key: 'whatsapp', icon: 'fa-brands fa-whatsapp', label: 'واتساب', color: '#25D366' },
  { key: 'facebook', icon: 'fa-brands fa-facebook-f', label: 'فيسبوك', color: '#1877F2' },
  { key: 'instagram', icon: 'fa-brands fa-instagram', label: 'إنستجرام', color: '#E1306C' },
  { key: 'telegram', icon: 'fa-brands fa-telegram', label: 'تلجرام', color: '#229ED9' },
]

function ServiceCard({ service, index }) {
  const [selectedIds, setSelectedIds] = useState([])
  const [open, setOpen] = useState(false)
  const [notice, setNotice] = useState('')

  const isUnavailable = Boolean(service.unavailable)
  const slideX = index % 2 === 0 ? 80 : -80

  const toggleItem = (id) => {
    if (isUnavailable) return
    setNotice('')
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const selectedLabels = service.items
    .filter((item) => selectedIds.includes(item.id))
    .map((item) => item.label)

  const buildOrderSummary = () => {
    if (!selectedLabels.length) return service.title
    return `${service.title}\n- ${selectedLabels.join('\n- ')}`
  }

  const waUrl = () => {
    const summary = buildOrderSummary()
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `مرحباً، أرغب في طلب خدمة من منصة مَدار:\n${summary}`
    )}`
  }

  const handleRequestClick = () => {
    if (!selectedIds.length) {
      setNotice('اختر بنداً واحداً أو أكثر لتخصيص الطلب، أو أكمل عبر القنوات لاستفسار عام.')
    } else {
      setNotice('')
    }
    setOpen((prev) => !prev)
  }

  return (
    <div
      className="sticky mb-12 sm:mb-16"
      style={{
        top: `${104 + index * 10}px`,
        zIndex: index + 1,
      }}
    >
      <motion.article
        initial={{ opacity: 0, x: slideX, scale: 0.96, filter: 'blur(4px)' }}
        whileInView={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.15, margin: '-40px' }}
        transition={{
          duration: 0.75,
          delay: 0.06,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="glass-card will-change-transform p-5 sm:p-8 flex flex-col justify-between gap-4 shadow-2xl border-gold/35 min-h-[430px] sm:min-h-[460px] max-h-[540px]"
        style={{
          background: 'linear-gradient(145deg, rgba(16, 34, 54, 0.99), rgba(8, 18, 30, 1))',
        }}
      >
        <div className="overflow-y-auto pr-0.5 pl-1 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="icon-box">
                <i className={service.icon}></i>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gold-light leading-snug">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-gold-pale/80 mt-0.5">{service.subtitle}</p>
              </div>
            </div>

            {selectedIds.length > 0 && !isUnavailable && (
              <span className="pill text-xs">محدد: {selectedIds.length}</span>
            )}
            {isUnavailable && (
              <span className="text-xs px-3 py-1 rounded-full border border-gold/40 bg-gold/10 text-gold-pale">
                غير متاح حالياً
              </span>
            )}
          </div>

          <div className="relative mt-4">
            <div
              className={`flex flex-col gap-2.5 transition-all duration-300 ${
                isUnavailable ? 'blur-[6px] opacity-55 select-none pointer-events-none' : ''
              }`}
              role="group"
              aria-label={`بنود ${service.title}`}
              aria-hidden={isUnavailable}
            >
              {service.items.map((item) => {
                const isSelected = selectedIds.includes(item.id)
                const dashIndex = item.label.indexOf('-')
                const badge =
                  dashIndex !== -1 ? item.label.slice(0, dashIndex).trim() : item.label.charAt(0)
                const text =
                  dashIndex !== -1 ? item.label.slice(dashIndex + 1).trim() : item.label

                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={isUnavailable}
                    onClick={() => toggleItem(item.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-right rounded-xl px-4 py-3.5 text-sm sm:text-[0.95rem] leading-7 border transition-all duration-300 flex items-center justify-between gap-3 relative overflow-hidden ${
                      isSelected
                        ? 'border-gold/70 bg-gradient-to-l from-gold/20 via-gold/10 to-transparent text-gold-light font-semibold shadow-[0_0_20px_rgba(230,198,119,0.12)]'
                        : 'border-white/10 bg-black/25 text-slate-200 hover:border-gold/35 hover:bg-white/[0.03]'
                    }`}
                  >
                    <span
                      className={`absolute right-0 top-0 bottom-0 w-1 transition-all duration-300 ${
                        isSelected ? 'bg-gold shadow-[0_0_12px_#e6c677]' : 'bg-transparent'
                      }`}
                    />

                    <div className="flex items-start gap-3 pr-2">
                      <span
                        className={`mt-0.5 w-7 h-7 shrink-0 rounded-lg border flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                          isSelected
                            ? 'border-gold bg-gold text-night-900 shadow-md'
                            : 'border-gold/30 bg-gold/5 text-gold-pale'
                        }`}
                      >
                        {badge}
                      </span>
                      <span>{text}</span>
                    </div>

                    <span
                      className={`shrink-0 text-[11px] px-2.5 py-1 rounded-full border transition-all duration-300 hidden sm:inline-flex ${
                        isSelected
                          ? 'border-gold/60 bg-gold/20 text-gold-light'
                          : 'border-white/10 text-slate-400'
                      }`}
                    >
                      {isSelected ? 'مُختار' : '+ إضافة'}
                    </span>
                  </button>
                )
              })}
            </div>

            {isUnavailable && (
              <div
                className="absolute inset-0 rounded-2xl border border-gold/30 flex flex-col items-center justify-center gap-2 px-4 text-center"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(6, 19, 33, 0.52), rgba(6, 19, 33, 0.72))',
                  backdropFilter: 'blur(3px)',
                }}
              >
                <div className="w-10 h-10 rounded-full border border-gold/45 bg-gold/10 flex items-center justify-center text-gold-light">
                  <i className="fa-solid fa-lock text-sm"></i>
                </div>
                <p className="text-sm sm:text-base font-bold text-gold-light">
                  الأنظمة قيد التجهيز
                </p>
                <p className="text-xs text-slate-300 max-w-xs">
                  قائمة الأنظمة مموهة مؤقتاً والخدمة غير متاحة للطلب حالياً.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="w-full shrink-0 pt-3 border-t border-gold/15">
          {isUnavailable ? (
            <div className="w-full rounded-xl px-4 py-3 border border-gold/30 bg-gold/5 text-gold-pale text-sm font-semibold flex items-center justify-center gap-2.5 text-center">
              <i className="fa-solid fa-circle-info"></i>
              <span>الخدمة غير متاحة حالياً</span>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2.5">
                <button type="button" onClick={handleRequestClick} className="btn-gold w-full sm:w-auto">
                  <i className={`fa-solid ${open ? 'fa-chevron-down' : 'fa-arrow-left'}`}></i>
                  {selectedIds.length ? `اطلب المحدد (${selectedIds.length})` : 'اطلب الخدمة'}
                </button>

                {selectedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedIds([])
                      setNotice('')
                    }}
                    className="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-white/15 text-slate-300 hover:border-gold/40 hover:text-gold-light transition"
                  >
                    إلغاء التحديد
                  </button>
                )}
              </div>

              {notice && <p className="mt-2.5 text-xs text-gold-pale/90">{notice}</p>}

              <AnimatePresence>
                {open && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                    className="mt-3.5 w-full grid grid-cols-2 sm:grid-cols-4 gap-3.5 p-3.5 rounded-2xl border border-gold/45 bg-night-800/90"
                  >
                    {SOCIAL_ICONS.map((s) => (
                      <a
                        key={s.key}
                        href={s.key === 'whatsapp' ? waUrl() : SOCIALS[s.key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={s.label}
                        aria-label={s.label}
                        className="w-full py-3 px-2 rounded-xl flex flex-col items-center justify-center gap-1.5 text-white transition-transform hover:-translate-y-1 hover:scale-[1.03] shadow-md"
                        style={{ background: s.color }}
                      >
                        <i className={`${s.icon} text-xl`}></i>
                        <span className="text-xs font-bold tracking-wide">{s.label}</span>
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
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
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gold-light mb-3 flex items-center justify-center gap-3">
          <i className="fa-solid fa-compass-drafting"></i> خدمات منصة مَدار
        </h2>
        <p className="text-slate-300 text-base sm:text-lg leading-8 max-w-2xl mx-auto">
          اختر المدار والبنود المناسبة لك، ثم أرسل طلبك مباشرة عبر قنوات التواصل.
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto pb-12">
        {MADAR_SERVICES.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        <button type="button" onClick={() => goTo('contact')} className="btn-gold">
          <i className="fa-solid fa-envelope"></i> تواصل معنا مباشرة
        </button>
      </div>
    </section>
  )
}
