"use client"

import Link from "next/link"
import {
  Code2,
  Zap,
  Baby,
  Library,
  BookOpen,
} from "lucide-react"
import { motion } from "framer-motion"

import { categories } from "@/lib/mock-data"

const iconMap: Record<string, React.ElementType> = {
  Code2,
  Zap,
  Baby,
  Library,
  BookOpen,
}

export function CategoriesSection() {
  return (
    <section className="py-20 bg-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2
            className="text-3xl sm:text-4xl text-[#2C2C2C]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Категориялар
          </h2>
          <p className="mt-2 text-[#806D61]">
            Қызықтырған тараўыңыз бойынша китапларды табың
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat, i) => {
            const Icon = iconMap[cat.icon] ?? BookOpen

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Link
                  href={`/catalog?category=${cat.id}`}
                  className="group relative flex flex-col items-center gap-4 rounded-2xl bg-white p-6 border border-[#E0D6CC]/60 transition-all duration-300 hover:border-[#EE7828]/30 hover:shadow-lg hover:shadow-[#EE7828]/5"
                >
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110 group-hover:shadow-md"
                    style={{ backgroundColor: cat.color + "15" }}
                  >
                    <Icon
                      className="h-7 w-7 transition-colors duration-300"
                      style={{ color: cat.color }}
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-[#2C2C2C] group-hover:text-[#EE7828] transition-colors duration-200">
                      {cat.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#806D61]">
                      {cat.bookCount} китап
                    </p>
                  </div>
                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-0 bg-[#EE7828] rounded-full transition-all duration-300 group-hover:w-12" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
