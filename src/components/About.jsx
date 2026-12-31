import { motion } from 'framer-motion'

const PILLARS = [
  {
    icon: 'fa-solid fa-eye',
    title: '1. الرؤية | The Vision',
    sub: 'Beyond the Horizon – استشراف الأفق',
    texts: [
      'أن نكون الكيان المُلهِم الذي يعيد تعريف التميّز المهني، ويؤسس لمفهوم متكامل يجمع بين التمكين المعرفي والتقني والاتزان الإنساني؛ لنصبح وجهةً رائدة لكل طموح يدرك أن بلوغ القمة لا ينبغي أن يكون على حساب سكينة الروح وجودة الحياة.',
    ],
  },
  {
    icon: 'fa-solid fa-compass',
    title: '2. الرسالة | The Mission',
    sub: 'The Essence of Motion – جوهر الحراك',
    texts: [
      'حياكة حلول استشارية ومعرفية متكاملة، تمزج دقة الأنظمة وشفافية المعلومات بمرونة الفكر وذكاء التواصل؛ لتحرير الطاقات الكامنة، وتحويل التشتت إلى تركيز، والمعرفة إلى مهارة، والجهد إلى إنجاز ذي مسار واضح وأثر مستدام.',
    ],
  },
  {
    icon: 'fa-solid fa-bullseye',
    title: '3. الأهداف | The Goals',
    sub: 'The Pillars of Progress – ثوابت الانطلاق',
    goals: [
      '<strong>تجسير الفجوة:</strong> مواءمة الطموح المهني مع الاتزان الشخصي، عبر برامج وحلول نوعية.',
      '<strong>تأصيل الوعي:</strong> تعزيز الثقافة المالية والمهنية والإدارية، وتمكين الأفراد من أدوات التطوير وصناعة القرار.',
      '<strong>تمكين القدرات:</strong> تحويل المعارف والخبرات إلى مهارات عملية تواكب متطلبات العصر.',
      '<strong>صناعة الأثر:</strong> بناء مجتمع معرفي ومهني فاعل، يقود أعماله بعقل متمكن ورؤية متزنة.',
    ],
  },
  {
    icon: 'fa-solid fa-sparkles',
    title: '4. التطلعات | The Aspirations',
    sub: 'Beyond the Limits – ما وراء المدى',
    texts: [
      'نتطلع إلى تجاوز حدود المنصات التقليدية، والإسهام في ترسيخ ثقافة مهنية جديدة، تتكامل فيها جودة الأداء مع جودة الحياة، وتصبح فيها المعرفة رافعةً للتمكين، والابتكار بوابةً للتطور.',
      'ونطمح أن يكون كل من ينطلق من مَدار أكثر قدرةً على صناعة الفرق في مجاله؛ يحمل قوة العلم، ونضج التجربة، واتزان الرؤية.',
    ],
  },
  {
    icon: 'fa-solid fa-gem',
    title: '5. قيمنا | Our Values',
    sub: 'The Essence of Excellence – أصالة المبادئ',
    texts: [
      'نؤمن أن جودة الأثر تبدأ من أصالة القيم؛ لذلك نجعل الرقي في التعامل، والشفافية في العمل، والإتقان في الأداء، والابتكار في الحلول، والتوازن في الرؤية، مبادئ راسخة تقود مسيرتنا وتصوغ علاقتنا بشركائنا ومستفيدينا.',
      'فالقيمة عندنا ليست شعاراً يُرفع، بل ممارسة تُترجم إلى ثقة، وأثر يُبنى عليه.',
    ],
  },
  {
    icon: 'fa-solid fa-layer-group',
    title: '6. مداراتنا | Our Domains',
    sub: 'Diversity in Motion – تنوّع يتكامل',
    texts: [
      'تتعدد مدارات مَدار، وتتوحد وجهتها؛ إذ تتكامل فيها المجالات القانونية والاستشارية والتعليمية والتقنية وريادة الأعمال، ضمن منظومة تخصصية تجمع تنوع الخبرات ووحدة الغاية.',
      'لكل مدار اختصاصه، ولكل خدمة أثرها، وجميعها تلتقي عند هدف واحد: تقديم قيمة نوعية، وصناعة فرص أوسع، وتمكين الإنسان والمؤسسة من بلوغ غاياتهما بثقة وكفاءة.',
    ],
  },
  {
    icon: 'fa-solid fa-route',
    title: '7. لماذا مَدار؟ | Why MADAR?',
    sub: 'The Difference That Matters – قيمة تصنع الفرق',
    featured: true,
    texts: [
      'لأننا نؤمن أن لكل طموح مساراً يستحق أن يُبنى على معرفة، ولكل تحدٍّ حلاً يبدأ من فهمه. في مَدار، تتكامل الخبرات وتتعدد التخصصات تحت مظلة واحدة؛ لنقرّب المعرفة، ونفتح آفاق الفرص، ونحوّل الأفكار إلى خطوات، والطموحات إلى نتائج ملموسة.',
    ],
  },
]

function StackedPillarCard({ pillar, index }) {
  // أول بطاقة (الرؤية) تظهر من مكانها بهدوء، والباقي يجي من اليمين فوقها
  const isFirst = index === 0
  const startX = isFirst ? 0 : 120

  return (
    <div
      className="sticky"
      style={{
        top: `${100 + index * 12}px`, // مسافة بسيطة عشان تبان حواف البطاقات تحت بعضها
        zIndex: index + 1,
        marginBottom: '28vh', // مسافة تمرير مريحة بين كل بطاقة والتي فوقها
      }}
    >
      <motion.article
        initial={{ opacity: 0, x: startX, scale: 0.98 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className={`glass-card p-6 sm:p-8 flex flex-col gap-3.5 shadow-2xl ${
          pillar.featured ? 'border-gold/60' : 'border-gold/35'
        }`}
        style={{
          background: 'linear-gradient(145deg, rgba(16, 34, 54, 0.98), rgba(8, 18, 30, 0.99))',
        }}
      >
        <div className="flex items-center gap-3.5">
          <div className="icon-box"><i className={pillar.icon}></i></div>
          <h3 className="text-lg sm:text-xl font-extrabold text-gold-light leading-snug">{pillar.title}</h3>
        </div>
        <span className="pill self-start">{pillar.sub}</span>
        {pillar.texts?.map((t, i) => (
          <p key={i} className="text-slate-200 text-[0.95rem] leading-8">{t}</p>
        ))}
        {pillar.goals && (
          <ul className="flex flex-col gap-3">
            {pillar.goals.map((g, i) => (
              <li
                key={i}
                className="text-slate-200 text-[0.94rem] leading-8 pr-4 relative"
                style={{ listStyle: 'none' }}
                dangerouslySetInnerHTML={{ __html: g.replace('<strong>', "<strong class='text-gold-light'>") }}
              />
            ))}
          </ul>
        )}
        {pillar.featured && <p className="text-gold-light text-lg font-extrabold">مَدار… ليستقيم المسار.</p>}
      </motion.article>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative z-10 py-16 overflow-x-clip">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <span className="pill mb-4"><i className="fa-solid fa-orbit"></i> مَدار | MADAR</span>
        <h2
          className="text-3xl sm:text-4xl font-extrabold text-gold-light mb-3"
          style={{ textShadow: '0 0 22px rgba(230, 198, 119, 0.22)' }}
        >
          عن مَدار
        </h2>
        <p className="text-gold-pale text-lg font-bold">مَدار… ليستقيم المسار.</p>
      </motion.div>

      {/* الافتتاحية */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="glass-card p-7 mb-10 border-gold-light/50"
        style={{ background: 'linear-gradient(145deg, rgba(20, 42, 66, 0.78), rgba(10, 22, 37, 0.85))' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
          <h3 className="text-xl font-extrabold text-gold-light flex items-center gap-2.5">
            <i className="fa-solid fa-feather-pointed"></i> الافتتاحية
          </h3>
          <span className="pill">The Opening · Where Ambition Finds Balance</span>
        </div>
        <p className="text-gold-pale text-lg font-bold mb-3">حيث تلتقي استقامة الأرقام بتموّجات الروح.</p>
        <p className="text-slate-200 leading-8 mb-3">
          في عالمٍ لا يكفّ عن الدوران، حيث تطغى جلبة الأرقام على همس الذات، وتضطرب بوصلة التوازن بين صعود السلالم المهنية وسكينة الروح؛ بزغت مَدار.
        </p>
        <p className="text-slate-200 leading-8">
          نحن لا نمنحك خارطة طريق فحسب، بل نعيد صياغة علاقتك بالنجاح؛ ليغدو إنجازاً لا يستنزفك، وطموحاً لا يفقدك اتزانك، ومساراً تصنعه بوعي، وتمضي فيه بثقة واستدامة.
        </p>
      </motion.div>

      {/* الركائز المتراكمة (كل بطاقة تجي من اليمين فوق اللي قبلها) */}
      <div className="max-w-3xl mx-auto pb-12">
        {PILLARS.map((p, i) => (
          <StackedPillarCard key={p.title} pillar={p} index={i} />
        ))}
      </div>
    </section>
  )
}
