"use client"

import { Search, BookOpen, Users, GraduationCap, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { stats } from "@/lib/mock-data"

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

export function HeroSection() {
  const router = useRouter()
  const [query, setQuery] = useState("")

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/catalog?q=${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <section className="relative overflow-hidden bg-[#1a1715] min-h-[85vh] flex items-center">
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Warm gradient orbs */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[#EE7828]/10 blur-[120px]" />
      <div className="absolute bottom-[-30%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#806D61]/15 blur-[100px]" />
      <div className="absolute top-[20%] left-[30%] w-[300px] h-[300px] rounded-full bg-[#C5BAAA]/8 blur-[80px]" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Text content */}
          <div>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#EE7828]/30 bg-[#EE7828]/10 px-4 py-1.5 mb-6">
                <div className="h-2 w-2 rounded-full bg-[#EE7828] animate-pulse" />
                <span className="text-xs font-medium text-[#EE7828] tracking-wide uppercase">
                  Бета версия
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-heading text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Билимге жол{" "}
              <span className="text-[#EE7828]">ашық</span>
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-lg text-[#C5BAAA] leading-relaxed max-w-lg"
            >
              Қарақалпақстан кәсиплик билимлендириў оқыў орынларының бирден-бир цифровой китапханасы
            </motion.p>

            {/* Search bar */}
            <motion.form
              onSubmit={handleSearch}
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 max-w-md"
            >
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#EE7828]/50 to-[#806D61]/50 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative flex items-center">
                  <Search className="absolute left-4 h-5 w-5 text-[#806D61]" />
                  <input
                    type="search"
                    placeholder="Китап, автор излеў..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full h-14 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 pl-12 pr-32 text-white placeholder:text-[#C5BAAA]/60 focus:outline-none focus:ring-2 focus:ring-[#EE7828]/50 focus:bg-white/15 transition-all duration-300"
                  />
                  <Button
                    type="submit"
                    className="absolute right-2 bg-[#EE7828] hover:bg-[#d5691f] text-white rounded-xl px-5 h-10 font-medium transition-all duration-300 hover:shadow-lg hover:shadow-[#EE7828]/25"
                  >
                    Излеў
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.form>

            {/* Stats */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-10 flex flex-wrap gap-6"
            >
              {[
                { icon: GraduationCap, value: stats.totalTechnikums, label: "техникум" },
                { icon: Users, value: stats.totalStudents.toLocaleString() + "+", label: "оқыўшы" },
                { icon: BookOpen, value: stats.totalBooks + "+", label: "китап" },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10">
                    <stat.icon className="h-5 w-5 text-[#EE7828]" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-[#C5BAAA]/70">{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Floating book cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block relative"
          >
            <div className="relative h-[500px]">
              {/* Main card */}
              <div className="absolute top-8 left-8 w-64 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-5 shadow-2xl transform rotate-[-3deg] hover:rotate-0 transition-transform duration-500">
                <div className="h-40 rounded-xl bg-gradient-to-br from-[#EE7828]/30 to-[#806D61]/30 flex items-center justify-center">
                  <BookOpen className="h-16 w-16 text-white/40" />
                </div>
                <div className="mt-4">
                  <div className="h-3 w-3/4 rounded bg-white/20" />
                  <div className="mt-2 h-2 w-1/2 rounded bg-white/10" />
                </div>
              </div>

              {/* Second card */}
              <div className="absolute top-32 right-4 w-56 rounded-2xl bg-white/8 backdrop-blur-md border border-white/10 p-4 shadow-xl transform rotate-[4deg] hover:rotate-0 transition-transform duration-500">
                <div className="h-32 rounded-xl bg-gradient-to-br from-[#C5BAAA]/30 to-[#806D61]/20 flex items-center justify-center">
                  <BookOpen className="h-12 w-12 text-white/30" />
                </div>
                <div className="mt-3">
                  <div className="h-3 w-2/3 rounded bg-white/20" />
                  <div className="mt-2 h-2 w-1/3 rounded bg-white/10" />
                </div>
              </div>

              {/* Third card */}
              <div className="absolute bottom-16 left-16 w-48 rounded-2xl bg-white/6 backdrop-blur-md border border-white/10 p-4 shadow-lg transform rotate-[2deg] hover:rotate-0 transition-transform duration-500">
                <div className="h-28 rounded-xl bg-gradient-to-br from-[#806D61]/20 to-[#EE7828]/15 flex items-center justify-center">
                  <BookOpen className="h-10 w-10 text-white/25" />
                </div>
                <div className="mt-3">
                  <div className="h-2.5 w-3/4 rounded bg-white/15" />
                </div>
              </div>

              {/* Decorative ring */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-white/5" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-white/[0.03]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
