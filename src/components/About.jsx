import React, { useEffect, useMemo, useRef, useState } from "react";

const PILLARS = [
  {
    id: "vision",
    num: "01",
    title: "الرؤية | The Vision",
    tag: "Beyond the Horizon – استشراف الأفق",
    paragraphs: [
      "أن نكون الكيان المُلهِم الذي يعيد تعريف التميّز المهني، ويؤسس لمفهوم متكامل يجمع بين التمكين المعرفي والتقني والاتزان الإنساني؛ لنصبح وجهةً رائدة لكل طموح يدرك أن بلوغ القمة لا ينبغي أن يكون على حساب سكينة الروح وجودة الحياة.",
    ],
  },
  {
    id: "mission",
    num: "02",
    title: "الرسالة | The Mission",
    tag: "The Essence of Motion – جوهر الحراك",
    paragraphs: [
      "حياكة حلول استشارية ومعرفية متكاملة، تمزج دقة الأنظمة وشفافية المعلومات بمرونة الفكر وذكاء التواصل؛ لتحرير الطاقات الكامنة، وتحويل التشتت إلى تركيز، والمعرفة إلى مهارة، والجهد إلى إنجاز ذي مسار واضح وأثر مستدام.",
    ],
  },
  {
    id: "goals",
    num: "03",
    title: "الأهداف | The Goals",
    tag: "The Pillars of Progress – ثوابت الانطلاق",
    goals: [
      { code: "01", title: "تجسير الفجوة", desc: "مواءمة الطموح المهني مع الاتزان الشخصي، عبر برامج وحلول نوعية." },
      { code: "02", title: "تأصيل الوعي", desc: "تعزيز الثقافة المالية والمهنية والإدارية، وتمكين الأفراد من أدوات التطوير وصناعة القرار." },
      { code: "03", title: "تمكين القدرات", desc: "تحويل المعارف والخبرات إلى مهارات عملية تواكب متطلبات العصر." },
      { code: "04", title: "صناعة الأثر", desc: "بناء مجتمع معرفي ومهني فاعل، يقود أعماله بعقل متمكن ورؤية متزنة." },
    ],
  },
  {
    id: "aspirations",
    num: "04",
    title: "التطلعات | The Aspirations",
    tag: "Beyond the Limits – ما وراء المدى",
    paragraphs: [
      "نتطلع إلى تجاوز حدود المنصات التقليدية، والإسهام في ترسيخ ثقافة مهنية جديدة، تتكامل فيها جودة الأداء مع جودة الحياة، وتصبح فيها المعرفة رافعةً للتمكين، والابتكار بوابةً للتطور.",
      "ونطمح أن يكون كل من ينطلق من مَدار أكثر قدرةً على صناعة الفرق في مجاله؛ يحمل قوة العلم، ونضج التجربة، واتزان الرؤية.",
    ],
  },
  {
    id: "values",
    num: "05",
    title: "قيمنا | Our Values",
    tag: "The Essence of Excellence – أصالة المبادئ",
    paragraphs: [
      "نؤمن أن جودة الأثر تبدأ من أصالة القيم؛ لذلك نجعل الرقي في التعامل، والشفافية في العمل، والإتقان في الأداء، والابتكار في الحلول، والتوازن في الرؤية، مبادئ راسخة تقود مسيرتنا وتصوغ علاقتنا بشركائنا ومستفيدينا.",
      "فالقيمة عندنا ليست شعاراً يُرفع، بل ممارسة تُترجم إلى ثقة، وأثر يُبنى عليه.",
    ],
  },
  {
    id: "domains",
    num: "06",
    title: "مداراتنا | Our Domains",
    tag: "Diversity in Motion – تنوّع يتكامل",
    domains: ["القانونية", "الاستشارية", "التعليمية", "التقنية", "ريادة الأعمال"],
    paragraphs: [
      "تتعدد مدارات مَدار، وتتوحد وجهتها؛ إذ تتكامل فيها المجالات القانونية والاستشارية والتعليمية والتقنية وريادة الأعمال، ضمن منظومة تخصصية تجمع تنوع الخبرات ووحدة الغاية.",
      "لكل مدار اختصاصه، ولكل خدمة أثرها، وجميعها تلتقي عند هدف واحد: تقديم قيمة نوعية، وصناعة فرص أوسع، وتمكين الإنسان والمؤسسة من بلوغ غاياتهما بثقة وكفاءة.",
    ],
  },
  {
    id: "why-madar",
    num: "07",
    title: "لماذا مَدار؟ | Why MADAR?",
    tag: "The Difference That Matters – قيمة تصنع الفرق",
    featured: true,
    paragraphs: [
      "لأننا نؤمن أن لكل طموح مساراً يستحق أن يُبنى على معرفة، ولكل تحدٍّ حلاً يبدأ من فهمه. في مَدار، تتكامل الخبرات وتتعدد التخصصات تحت مظلة واحدة؛ لنقرّب المعرفة، ونفتح آفاق الفرص، ونحوّل الأفكار إلى خطوات، والطموحات إلى نتائج ملموسة.",
    ],
    motto: "مَدار… ليستقيم المسار.",
  },
];

// مكوّن الحركة المتناوبة (من اليمين واليسار)
function AnimatedPillar({ children, from = "right", className = "", id }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el); // تظهر مرة واحدة وتثبت في مكانها
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform = from === "right" ? "translate-x-16" : "-translate-x-16";

  return (
    <section
      ref={ref}
      id={id}
      className={`${className} transition-all duration-700 ease-out will-change-transform${
        visible ? "opacity-100 translate-x-0" : `opacity-0 ${hiddenTransform}`
      }`}
    >
      {children}
    </section>
  );
}

export default function AboutMadar() {
  const [activeId, setActiveId] = useState("vision");
  const [progress, setProgress] = useState(0);
  const [showEnglishTags, setShowEnglishTags] = useState(true);

  const sectionIds = useMemo(() => PILLARS.map((p) => p.id), []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px" }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sectionIds]);

  const formatTitle = (title) =>
    showEnglishTags ? title : title.split("|")[0].trim();

  return (
    <div dir="rtl" className="min-h-screen overflow-x-hidden bg-[#061321] text-slate-100 pb-16">
      {/* شريط علوي موحّد + مؤشر قراءة */}
      <header className="sticky top-2 z-30 mx-auto max-w-6xl px-3">
        <nav className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-2xl border border-amber-400/35 bg-[#0a1625]/90 px-4 py-2.5 backdrop-blur-md">
          <a href="#top" className="flex items-center justify-center sm:justify-start gap-2 font-extrabold text-[#e6c677]">
            <span>منصة مَدار</span>
          </a>
          <div className="grid grid-cols-2 sm:flex gap-1.5 w-full sm:w-auto">
            <a href="/" className="rounded-xl px-3 py-1.5 text-center text-sm font-bold hover:bg-amber-400/15">الرئيسية</a>
            <a href="/about" className="rounded-xl bg-gradient-to-br from-[#d4af37] to-[#b58d22] px-3 py-1.5 text-center text-sm font-bold text-[#061321]">عن مَدار</a>
            <a href="/services" className="rounded-xl px-3 py-1.5 text-center text-sm font-bold hover:bg-amber-400/15">الخدمات</a>
            <a href="/contact" className="rounded-xl px-3 py-1.5 text-center text-sm font-bold hover:bg-amber-400/15">تواصل معنا</a>
          </div>
        </nav>
        <div className="mx-3 h-0.5 overflow-hidden rounded-full bg-amber-400/15">
          <div
            className="h-full bg-gradient-to-r from-[#b58d22] to-[#e6c677] transition-[width] duration-150"
            style={{ width: `${progress}\%` }} /> </div> </header>  <main id="top" className="mx-auto mt-7 max-w-6xl px-3"> <section className="rounded-3xl border border-amber-400/45 bg-gradient-to-br from-[#142c46]/90 to-[#081422]/95 p-6 sm:p-10"> <div className="flex flex-wrap items-center justify-between gap-3"> <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-3.5 py-1 text-xs font-bold text-amber-200"> مَدار \vert{} MADAR — INTERACTIVE PROFILE </span> <button type="button" onClick={() => setShowEnglishTags((v) => !v)} className="rounded-xl border border-amber-400/40 px-3 py-1.5 text-xs font-bold text-[#e6c677] hover:bg-amber-400/15" > {showEnglishTags ? "إخفاء الإنجليزية" : "إظهار الإنجليزية"} </button> </div> <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#e6c677]"> حيث تلتقي استقامة الأرقام بتموّجات الروح </h1> <p className="mt-2 font-bold text-amber-200">مَدار… ليستقيم المسار.</p> </section>  <div className="mt-7 grid grid-cols-1 lg:grid-cols-[230px_minmax(0,1fr)] gap-6 items-start"> <aside className="hidden lg:block sticky top-24 rounded-2xl border border-amber-400/25 bg-[#0c1a2a]/80 p-4"> <div className="mb-3 border-b border-amber-400/20 pb-2 text-xs font-extrabold text-[#e6c677]"> فهرس الركائز </div> <ul className="space-y-1"> {PILLARS.map((p) => ( <li key={p.id}> <a href={`#${p.id}`}
                    className={`block rounded-lg px-3 py-2 text-sm font-semibold transition ${
