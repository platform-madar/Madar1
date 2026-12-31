import { useState } from 'react'
import { motion } from 'framer-motion'
import { SERVICES, SOCIALS, WHATSAPP_NUMBER } from '../data'

const SOCIAL_CARDS = [
  { key: 'whatsapp', icon: 'fa-brands fa-whatsapp', name: 'واتساب', sub: '770484375', cls: 'wa', color: '#25D366', bg: 'rgba(37, 211, 102, 0.2)' },
  { key: 'facebook', icon: 'fa-brands fa-facebook-f', name: 'فيسبوك', sub: 'مدار', cls: 'fb', color: '#1877F2', bg: 'rgba(24, 119, 242, 0.2)' },
  { key: 'instagram', icon: 'fa-brands fa-instagram', name: 'إنستجرام', sub: 'ahmdalsalmy100', cls: 'ig', color: '#E1306C', bg: 'rgba(225, 48, 108, 0.2)' },
  { key: 'telegram', icon: 'fa-brands fa-telegram', name: 'تلجرام', sub: 'PLATFOR_MADAR', cls: 'tg', color: '#229ED9', bg: 'rgba(34, 158, 217, 0.2)' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', contact: '', service: SERVICES[0].title, details: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = encodeURIComponent(
      `📌 *طلب تواصل جديد - منصة مَدار*

` +
      `👤 *الاسم:* ${form.name}
` +
      `📞 *التواصل:* ${form.contact}
` +
      `💼 *الخدمة:* ${form.service}
` +
      `📝 *التفاصيل:* ${form.details}`
    )
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="relative z-10 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <img src="/logo.png" alt="منصة مَدار" className="max-h-16 mx-auto mb-4" style={{ filter: 'drop-shadow(0 0 10px rgba(212, 175, 55, 0.2))' }} />
        <p className="text-gold-light font-bold text-lg mb-2">منصة مَدار — <span className="text-white">MADAR</span></p>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gold-light mb-3" style={{ textShadow: '0 0 20px rgba(230, 198, 119, 0.25)' }}>
          تواصل معنا
        </h2>
        <p className="text-slate-300 text-sm sm:text-base leading-7">
          يسعدنا تواصلكم للإجابة على استفساراتكم وتلبية احتياجاتكم
        </p>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card p-6 sm:p-7 max-w-xl mx-auto mb-10"
      >
        <div className="mb-4.5">
          <label className="block text-slate-200 text-sm font-semibold mb-2">الاسم الكامل</label>
          <input name="name" type="text" required value={form.name} onChange={handleChange}
            className="form-control" placeholder="أدخل اسمك الكريم" />
        </div>

        <div className="mb-4.5">
          <label className="block text-slate-200 text-sm font-semibold mb-2">رقم الهاتف أو البريد الإلكتروني</label>
          <input name="contact" type="text" required value={form.contact} onChange={handleChange}
            className="form-control" placeholder="00967... / email@example.com" />
        </div>

        <div className="mb-4.5">
          <label className="block text-slate-200 text-sm font-semibold mb-2">الخدمة المطلوبة</label>
          <select name="service" required value={form.service} onChange={handleChange} className="form-control">
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>{s.title}</option>
            ))}
            <option value="استفسار عام / أخرى">استفسار عام / أخرى</option>
          </select>
        </div>

        <div className="mb-2">
          <label className="block text-slate-200 text-sm font-semibold mb-2">تفاصيل الرسالة</label>
          <textarea name="details" required value={form.details} onChange={handleChange}
            className="form-control" placeholder="اكتب استفسارك أو تفاصيل طلبك هنا..."></textarea>
        </div>

        <button type="submit" className="btn-gold w-full mt-4 text-base">
          <i className="fa-regular fa-paper-plane"></i> {sent ? 'تم فتح واتساب ✓' : 'إرسال الطلب'}
        </button>
      </motion.form>

      {/* قنوات التواصل */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-xl mx-auto"
      >
        <h3 className="text-base font-bold text-white mb-5 tracking-wide">قنوات التواصل المباشر</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {SOCIAL_CARDS.map((s) => (
            <motion.a
              key={s.key}
              href={SOCIALS[s.key]}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5 }}
              className="glass-card !rounded-xl p-3 flex flex-col items-center gap-2 transition-colors hover:border-gold-light"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-lg"
                style={{ background: s.bg, border: `1px solid ${s.color}80`, color: s.color }}
              >
                <i className={s.icon}></i>
              </div>
              <span className="text-[0.8rem] font-bold">{s.name}</span>
              <span className="text-[0.65rem] text-slate-400" dir="ltr" style={{ maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {s.sub}
              </span>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
