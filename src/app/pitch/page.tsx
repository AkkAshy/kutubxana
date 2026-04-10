"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { motion, useInView } from "framer-motion"
import {
  BookOpen, AlertTriangle, Lightbulb, Users, Monitor, Server,
  DollarSign, Calendar, UserCheck, Mail, ArrowDown, ChevronUp,
  GraduationCap, Wifi, WifiOff, Search, BarChart3, Globe,
  Code2, Database, Smartphone, Shield, Clock, CheckCircle2,
  Phone, MapPin
} from "lucide-react"

/* ─── Animation helpers ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
}
const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0 },
}
const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0 },
}
const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
}

function AnimatedSection({ children, className = "", variants = fadeUp, delay = 0 }: {
  children: React.ReactNode
  className?: string
  variants?: Record<string, Record<string, number>>
  delay?: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ─── Noise texture ─── */
const noiseStyle = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
}

/* ─── Slide wrapper ─── */
function Slide({ children, dark = false, id }: {
  children: React.ReactNode
  dark?: boolean
  id: string
}) {
  return (
    <section
      id={id}
      className={`relative min-h-screen snap-start flex items-center overflow-hidden ${
        dark ? "bg-[#1a1715] text-white" : "bg-[#FAF8F5] text-[#2C2C2C]"
      }`}
    >
      {dark && <div className="absolute inset-0 opacity-[0.03]" style={noiseStyle} />}
      <div className="relative w-full mx-auto max-w-6xl px-6 sm:px-8 lg:px-12 py-16">
        {children}
      </div>
    </section>
  )
}

/* ─── Slide number badge ─── */
function SlideNumber({ n, total }: { n: number; total: number }) {
  return (
    <div className="absolute top-6 right-6 sm:top-8 sm:right-8 text-xs font-mono opacity-40 tracking-widest">
      {String(n).padStart(2, "0")} / {total}
    </div>
  )
}

/* ═══════════════════════════════════════════════ */
export default function PitchPage() {
  const [current, setCurrent] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const total = 10

  /* Keyboard nav */
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const c = containerRef.current
      if (!c) return
      if (e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault()
        c.scrollBy({ top: window.innerHeight, behavior: "smooth" })
      }
      if (e.key === "ArrowUp") {
        e.preventDefault()
        c.scrollBy({ top: -window.innerHeight, behavior: "smooth" })
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  /* Track current slide */
  useEffect(() => {
    const c = containerRef.current
    if (!c) return
    function onScroll() {
      const idx = Math.round((c!.scrollTop) / window.innerHeight)
      setCurrent(idx)
    }
    c.addEventListener("scroll", onScroll, { passive: true })
    return () => c.removeEventListener("scroll", onScroll)
  }, [])

  const goTo = useCallback((i: number) => {
    containerRef.current?.scrollTo({ top: i * window.innerHeight, behavior: "smooth" })
  }, [])

  return (
    <div className="relative">
      {/* Side indicator dots */}
      <div className="fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2.5">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all duration-300 rounded-full ${
              current === i
                ? "w-2.5 h-2.5 bg-[#EE7828] shadow-lg shadow-[#EE7828]/40"
                : "w-2 h-2 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll container */}
      <div ref={containerRef} className="h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth">

        {/* ═══ SLIDE 1: Title ═══ */}
        <Slide dark id="s1">
          <SlideNumber n={1} total={total} />
          <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#EE7828]/8 blur-[120px]" />
          <div className="absolute bottom-[-20%] left-[-5%] w-[400px] h-[400px] rounded-full bg-[#806D61]/10 blur-[100px]" />

          <div className="flex flex-col items-center text-center min-h-[70vh] justify-center">
            <AnimatedSection>
              <div className="flex items-center gap-3 mb-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EE7828]/15">
                  <BookOpen className="h-8 w-8 text-[#EE7828]" />
                </div>
                <span className="text-3xl text-white" style={{ fontFamily: "var(--font-heading)" }}>
                  Кутубхана
                </span>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl leading-[1.05] max-w-4xl" style={{ fontFamily: "var(--font-heading)" }}>
                Qoraqalpog'iston{" "}
                <span className="text-[#EE7828]">43 texnikumi</span>{" "}
                uchun raqamli kutubxona
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <p className="mt-6 text-xl text-[#C5BAAA] max-w-2xl">
                50 000+ talabalar uchun ta'lim resurslariga yagona kirish platformasi
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.45}>
              <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-[#EE7828]/30 bg-[#EE7828]/10 px-6 py-2.5">
                <DollarSign className="h-5 w-5 text-[#EE7828]" />
                <span className="text-lg font-semibold text-[#EE7828]">860 000 USD grant</span>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.6}>
              <button
                onClick={() => goTo(1)}
                className="mt-16 flex flex-col items-center gap-2 text-[#C5BAAA]/50 hover:text-[#EE7828] transition-colors"
              >
                <span className="text-xs tracking-widest uppercase">Batafsil</span>
                <ArrowDown className="h-5 w-5 animate-bounce" />
              </button>
            </AnimatedSection>
          </div>
        </Slide>

        {/* ═══ SLIDE 2: Problem ═══ */}
        <Slide id="s2">
          <SlideNumber n={2} total={total} />
          <AnimatedSection>
            <p className="text-sm font-semibold text-[#EE7828] tracking-widest uppercase mb-3">Muammo</p>
            <h2 className="text-4xl sm:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
              Nima uchun bu muhim?
            </h2>
          </AnimatedSection>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: AlertTriangle,
                title: "Eskirgan darsliklar",
                desc: "Texnikum kutubxonalaridagi kitoblarning 80% 10 yildan oldin nashr etilgan. Talabalar eskirgan materiallar bo'yicha o'qishmoqda.",
                color: "#EE7828",
              },
              {
                icon: BookOpen,
                title: "Qog'ozdagi hisobga olish",
                desc: "Barcha kutubxonalar hisobni qo'lda yuritadi — qog'oz jurnallar, kartotekalar. Avtomatlashtirish yo'q.",
                color: "#806D61",
              },
              {
                icon: WifiOff,
                title: "Raqamli tengsizlik",
                desc: "Mo'ynoq, Taxtako'pir va boshqa chekka tumanlardan kelgan talabalar elektron resurslarga kira olmaydi.",
                color: "#2C2C2C",
              },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={0.15 * (i + 1)} variants={fadeUp}>
                <div className="group rounded-2xl border border-[#E0D6CC] bg-white p-8 transition-all duration-300 hover:shadow-xl hover:border-[#EE7828]/30 h-full">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl mb-6 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: item.color + "12" }}
                  >
                    <item.icon className="h-7 w-7" style={{ color: item.color }} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-[#806D61] leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </Slide>

        {/* ═══ SLIDE 3: Solution ═══ */}
        <Slide dark id="s3">
          <SlideNumber n={3} total={total} />
          <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-[#EE7828]/5 blur-[100px]" />

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <AnimatedSection variants={fadeLeft}>
                <p className="text-sm font-semibold text-[#EE7828] tracking-widest uppercase mb-3">Yechim</p>
                <h2 className="text-4xl sm:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
                  Bitta platforma — <span className="text-[#EE7828]">barcha kutubxonalar</span>
                </h2>
                <p className="mt-6 text-lg text-[#C5BAAA] leading-relaxed">
                  Kutubxona 43 texnikumni yagona raqamli ekotizimga birlashtiradi — darsliklarga onlayn kirish, kutubxona jarayonlarini avtomatlashtirish va agentlik uchun tahlillar.
                </p>
              </AnimatedSection>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Search, label: "Onlayn katalog", desc: "5 000+ darslik qidiruv bilan" },
                { icon: BookOpen, label: "O'qish tizimi", desc: "PDF/EPUB offlayn kirish bilan" },
                { icon: BarChart3, label: "Tahlillar", desc: "Agentlik uchun boshqaruv paneli" },
                { icon: Smartphone, label: "PWA", desc: "Internetsiz ishlaydi" },
              ].map((f, i) => (
                <AnimatedSection key={i} delay={0.1 * (i + 1)} variants={scaleIn}>
                  <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-5 hover:bg-white/10 transition-all duration-300">
                    <f.icon className="h-8 w-8 text-[#EE7828] mb-3" />
                    <p className="font-semibold text-white text-sm">{f.label}</p>
                    <p className="text-xs text-[#C5BAAA] mt-1">{f.desc}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </Slide>

        {/* ═══ SLIDE 4: Market ═══ */}
        <Slide id="s4">
          <SlideNumber n={4} total={total} />
          <AnimatedSection>
            <p className="text-sm font-semibold text-[#EE7828] tracking-widest uppercase mb-3">Bozor</p>
            <h2 className="text-4xl sm:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
              Loyiha ko'lami
            </h2>
          </AnimatedSection>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "43", label: "texnikum", sub: "1 shahar + 16 tuman", icon: GraduationCap },
              { value: "50K+", label: "talaba", sub: "har yili", icon: Users },
              { value: "3K+", label: "o'qituvchi", sub: "barcha muassasalarda", icon: UserCheck },
              { value: "400+", label: "masshtab", sub: "butun O'zbekiston bo'ylab texnikumlar", icon: Globe },
            ].map((s, i) => (
              <AnimatedSection key={i} delay={0.1 * (i + 1)} variants={scaleIn}>
                <div className="rounded-2xl border border-[#E0D6CC] bg-white p-6 text-center hover:shadow-lg transition-all duration-300 hover:border-[#EE7828]/30">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#EE7828]/10 mb-4">
                    <s.icon className="h-6 w-6 text-[#EE7828]" />
                  </div>
                  <div className="text-4xl font-bold text-[#2C2C2C]">{s.value}</div>
                  <div className="text-sm font-semibold text-[#806D61] mt-1">{s.label}</div>
                  <div className="text-xs text-[#C5BAAA] mt-1">{s.sub}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.5}>
            <div className="mt-10 rounded-2xl bg-[#2C2C2C] p-6 text-center">
              <p className="text-[#C5BAAA] text-sm">Kengaytirish imkoniyati</p>
              <p className="text-2xl font-bold text-white mt-1">
                Qoraqalpog'iston → <span className="text-[#EE7828]">butun O'zbekiston</span> → Markaziy Osiyo
              </p>
            </div>
          </AnimatedSection>
        </Slide>

        {/* ═══ SLIDE 5: Product ═══ */}
        <Slide dark id="s5">
          <SlideNumber n={5} total={total} />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-[#EE7828]/5 blur-[120px]" />

          <AnimatedSection>
            <p className="text-sm font-semibold text-[#EE7828] tracking-widest uppercase mb-3">Mahsulot</p>
            <h2 className="text-4xl sm:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
              Uchta asosiy ekran
            </h2>
          </AnimatedSection>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { title: "Kitoblar katalogi", desc: "Qidiruv, fan va til bo'yicha filtrlar, reytingli kartochkalar", icon: Search },
              { title: "Onlayn o'qish", desc: "Brauzerda PDF o'qish, xatcho'plar, PWA orqali offlayn", icon: BookOpen },
              { title: "Agentlik boshqaruv paneli", desc: "43 texnikum bo'yicha statistika, faollik grafiklari, hisobotlar", icon: BarChart3 },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={0.15 * (i + 1)} variants={fadeUp}>
                <div className="group rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden hover:border-[#EE7828]/30 transition-all duration-300">
                  <div className="h-48 bg-gradient-to-br from-white/5 to-white/[0.02] flex items-center justify-center">
                    <item.icon className="h-20 w-20 text-white/10 group-hover:text-[#EE7828]/30 transition-colors duration-300" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm text-[#C5BAAA]">{item.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </Slide>

        {/* ═══ SLIDE 6: Technology ═══ */}
        <Slide id="s6">
          <SlideNumber n={6} total={total} />
          <AnimatedSection>
            <p className="text-sm font-semibold text-[#EE7828] tracking-widest uppercase mb-3">Texnologiyalar</p>
            <h2 className="text-4xl sm:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
              Zamonaviy texnologik stek
            </h2>
          </AnimatedSection>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Monitor, name: "Next.js", desc: "Frontend uchun React freymvork", tag: "Frontend" },
              { icon: Server, name: "Django REST", desc: "API bilan Python backend", tag: "Backend" },
              { icon: Database, name: "PostgreSQL", desc: "Ishonchli ma'lumotlar bazasi", tag: "Database" },
              { icon: Search, name: "Meilisearch", desc: "Tezkor to'liq matnli qidiruv", tag: "Search" },
              { icon: Smartphone, name: "PWA", desc: "Brauzer orqali offlayn kirish", tag: "Mobile" },
              { icon: Shield, name: "Docker", desc: "Konteynerlashtirish va deploy", tag: "DevOps" },
            ].map((tech, i) => (
              <AnimatedSection key={i} delay={0.08 * (i + 1)} variants={fadeUp}>
                <div className="group flex items-start gap-4 rounded-2xl border border-[#E0D6CC] bg-white p-5 hover:shadow-md hover:border-[#EE7828]/30 transition-all duration-300">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2C2C2C]">
                    <tech.icon className="h-6 w-6 text-[#EE7828]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-[#2C2C2C]">{tech.name}</h3>
                      <span className="rounded-md bg-[#F0EBE5] px-2 py-0.5 text-[10px] font-semibold text-[#806D61] uppercase tracking-wider">{tech.tag}</span>
                    </div>
                    <p className="mt-1 text-sm text-[#806D61]">{tech.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </Slide>

        {/* ═══ SLIDE 7: Budget ═══ */}
        <Slide dark id="s7">
          <SlideNumber n={7} total={total} />
          <div className="absolute top-0 left-[30%] w-[400px] h-[400px] rounded-full bg-[#EE7828]/5 blur-[100px]" />

          <AnimatedSection>
            <p className="text-sm font-semibold text-[#EE7828] tracking-widest uppercase mb-3">Byudjet</p>
            <h2 className="text-4xl sm:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
              860 000 <span className="text-[#EE7828]">USD</span>
            </h2>
          </AnimatedSection>

          <div className="mt-12 space-y-4">
            {[
              { label: "Texnikumlar uchun jihozlar", amount: "260 000", pct: 30.2, color: "#EE7828" },
              { label: "Kontent va raqamlashtirish", amount: "250 000", pct: 29.1, color: "#806D61" },
              { label: "Platforma ishlab chiqish", amount: "180 000", pct: 20.9, color: "#C5BAAA" },
              { label: "Xodimlarni o'qitish", amount: "70 000", pct: 8.1, color: "#EE7828" },
              { label: "Server infratuzilmasi", amount: "60 000", pct: 7.0, color: "#806D61" },
              { label: "Loyihani boshqarish", amount: "40 000", pct: 4.7, color: "#C5BAAA" },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={0.08 * (i + 1)} variants={fadeLeft}>
                <div className="flex items-center gap-4">
                  <div className="w-48 sm:w-56 text-sm text-[#C5BAAA] shrink-0">{item.label}</div>
                  <div className="flex-1 relative h-10 rounded-xl bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-y-0 left-0 rounded-xl flex items-center justify-end pr-3"
                      style={{ backgroundColor: item.color }}
                    >
                      <span className="text-xs font-bold text-white whitespace-nowrap">{item.pct}%</span>
                    </motion.div>
                  </div>
                  <div className="w-24 text-right text-sm font-semibold text-white shrink-0">${item.amount}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </Slide>

        {/* ═══ SLIDE 8: Timeline ═══ */}
        <Slide id="s8">
          <SlideNumber n={8} total={total} />
          <AnimatedSection>
            <p className="text-sm font-semibold text-[#EE7828] tracking-widest uppercase mb-3">Muddatlar</p>
            <h2 className="text-4xl sm:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
              Ishga tushirishgacha 5 oy
            </h2>
          </AnimatedSection>

          <div className="mt-12 relative">
            {/* Timeline line */}
            <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-[#E0D6CC]" />

            <div className="space-y-8">
              {[
                { month: "May", title: "Tayyorgarlik", desc: "Texnik topshiriq, UX/UI dizayn, jamoa shakllantirish", icon: Clock },
                { month: "Iyun", title: "Ishlab chiqish", desc: "Backend + Frontend, serverlar, raqamlashtirish boshlanishi", icon: Code2 },
                { month: "Iyul", title: "Pilot", desc: "No'kis shahridagi 3-5 texnikumda sinov", icon: Monitor },
                { month: "Avgust", title: "Kengaytirish", desc: "Barcha 43 texnikumni ulash, xodimlarni o'qitish", icon: Users },
                { month: "Sentyabr", title: "Yakunlash", desc: "Yakuniy sinov, hujjatlashtirish, topshirish", icon: CheckCircle2 },
              ].map((phase, i) => (
                <AnimatedSection key={i} delay={0.1 * (i + 1)} variants={fadeLeft}>
                  <div className="flex gap-6 sm:gap-8 items-start">
                    <div className="relative z-10 flex h-12 w-12 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl bg-white border-2 border-[#E0D6CC] shadow-sm">
                      <phase.icon className="h-6 w-6 sm:h-7 sm:w-7 text-[#EE7828]" />
                    </div>
                    <div className="pt-1">
                      <div className="flex items-center gap-3">
                        <span className="rounded-lg bg-[#EE7828] px-3 py-1 text-xs font-bold text-white">{phase.month}</span>
                        <h3 className="text-lg font-bold text-[#2C2C2C]">{phase.title}</h3>
                      </div>
                      <p className="mt-2 text-sm text-[#806D61]">{phase.desc}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </Slide>

        {/* ═══ SLIDE 9: Team ═══ */}
        <Slide dark id="s9">
          <SlideNumber n={9} total={total} />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#806D61]/10 blur-[100px]" />

          <AnimatedSection>
            <p className="text-sm font-semibold text-[#EE7828] tracking-widest uppercase mb-3">Jamoa</p>
            <h2 className="text-4xl sm:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
              Loyihani kim amalga oshiradi
            </h2>
          </AnimatedSection>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { role: "Loyiha rahbari", desc: "Umumiy muvofiqlash, agentlik va donorlar bilan aloqa", initials: "LR" },
              { role: "Backend dasturchi", desc: "Django REST API, PostgreSQL, server logikasi", initials: "BE" },
              { role: "Frontend dasturchi", desc: "Next.js, TypeScript, PWA, adaptiv dizayn", initials: "FE" },
              { role: "UX/UI dizayner", desc: "Interfeys loyihalash, prototiplar", initials: "UX" },
              { role: "Kontent menejer", desc: "Kitoblarni raqamlashtirish, materiallarni yuklash", initials: "KM" },
              { role: "Tumanlar bo'yicha koordinator", desc: "Joylarida texnikumlar bilan ishlash, o'qitish", initials: "TK" },
            ].map((member, i) => (
              <AnimatedSection key={i} delay={0.08 * (i + 1)} variants={scaleIn}>
                <div className="group rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 hover:bg-white/10 hover:border-[#EE7828]/20 transition-all duration-300">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EE7828]/15 text-[#EE7828] font-bold text-sm mb-4">
                    {member.initials}
                  </div>
                  <h3 className="font-bold text-white">{member.role}</h3>
                  <p className="mt-2 text-sm text-[#C5BAAA]">{member.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </Slide>

        {/* ═══ SLIDE 10: Contact ═══ */}
        <Slide id="s10">
          <SlideNumber n={10} total={total} />
          <div className="flex flex-col items-center text-center min-h-[60vh] justify-center">
            <AnimatedSection>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EE7828]/15 mb-8 mx-auto">
                <BookOpen className="h-9 w-9 text-[#EE7828]" />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl" style={{ fontFamily: "var(--font-heading)" }}>
                Keling <span className="text-[#EE7828]">hamkorlik qilaylik</span>
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg text-[#806D61] max-w-xl">
                Biz loyihani amalga oshirishga tayyormiz. Qoraqalpog'istonda ta'limni o'zgartirish jarayoniga qo'shiling.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 max-w-lg w-full">
                <div className="rounded-2xl border border-[#E0D6CC] bg-white p-6 text-left">
                  <div className="flex items-center gap-3 mb-3">
                    <UserCheck className="h-5 w-5 text-[#EE7828]" />
                    <span className="font-semibold text-[#2C2C2C] text-sm">Direktor</span>
                  </div>
                  <p className="font-bold text-[#2C2C2C]">Санжар Алламбергенов</p>
                  <div className="mt-2 flex items-center gap-2 text-sm text-[#806D61]">
                    <Phone className="h-4 w-4" />
                    +998 90 700 78 67
                  </div>
                </div>
                <div className="rounded-2xl border border-[#E0D6CC] bg-white p-6 text-left">
                  <div className="flex items-center gap-3 mb-3">
                    <MapPin className="h-5 w-5 text-[#EE7828]" />
                    <span className="font-semibold text-[#2C2C2C] text-sm">Tashkilot</span>
                  </div>
                  <p className="font-bold text-[#2C2C2C] text-sm">Kasb-hunar ta'limi agentligi</p>
                  <p className="mt-1 text-xs text-[#806D61]">Qoraqalpog'iston Respublikasi</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <button
                onClick={() => goTo(0)}
                className="mt-12 flex items-center gap-2 text-sm text-[#806D61] hover:text-[#EE7828] transition-colors"
              >
                <ChevronUp className="h-4 w-4" />
                Boshiga
              </button>
            </AnimatedSection>
          </div>
        </Slide>

      </div>
    </div>
  )
}
