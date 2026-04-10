"use client"

import Link from "next/link"
import { ArrowRight, BookOpen } from "lucide-react"
import { motion } from "framer-motion"

export function CtaSection() {
  return (
    <section className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl px-4 sm:px-6"
      >
        <div className="relative overflow-hidden rounded-3xl bg-[#2C2C2C] px-8 py-16 sm:px-16 text-center">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#EE7828]/10 rounded-full blur-[80px]" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#806D61]/15 rounded-full blur-[60px]" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            }}
          />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EE7828]/15 mb-6">
              <BookOpen className="h-7 w-7 text-[#EE7828]" />
            </div>
            <h2
              className="text-3xl sm:text-4xl text-white"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Ҳәзир баслаң!
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[#C5BAAA]">
              Тизимнен өтип, мыңлаған китапларға бепул мүрәжат етиң.
            </p>
            <div className="mt-8">
              <Link
                href="/register"
                className="group inline-flex h-12 items-center justify-center rounded-xl bg-[#EE7828] px-8 text-base font-semibold text-white transition-all duration-300 hover:bg-[#d5691f] hover:shadow-lg hover:shadow-[#EE7828]/25 hover:scale-[1.02]"
              >
                Дизимнен өтиў
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
