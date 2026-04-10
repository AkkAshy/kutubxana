"use client"

import Link from "next/link"
import { BookOpen, Star, Eye } from "lucide-react"
import { motion } from "framer-motion"

import type { Book } from "@/lib/mock-data"
import { categories } from "@/lib/mock-data"

const languageLabels: Record<string, string> = {
  kk: "QQ",
  uz: "UZ",
  ru: "RU",
}

export function BookCard({ book }: { book: Book }) {
  const category = categories.find((c) => c.id === book.category)
  const coverColor = category?.color ?? "#806D61"

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Link
        href={`/catalog/${book.id}`}
        className="group relative block overflow-hidden rounded-2xl bg-white border border-[#E0D6CC]/60 transition-all duration-300 hover:shadow-xl hover:shadow-[#806D61]/10 hover:border-[#EE7828]/30"
      >
        {/* Cover */}
        <div
          className="relative flex h-52 items-center justify-center overflow-hidden"
          style={{ backgroundColor: coverColor + "12" }}
        >
          {/* Decorative circle */}
          <div
            className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full opacity-10"
            style={{ backgroundColor: coverColor }}
          />
          <BookOpen
            className="h-14 w-14 opacity-25 group-hover:opacity-40 transition-opacity duration-300"
            style={{ color: coverColor }}
          />
          {/* Language badge */}
          <span className="absolute top-3 right-3 rounded-lg bg-[#2C2C2C]/80 backdrop-blur-sm px-2.5 py-1 text-[10px] font-bold text-white tracking-wider uppercase">
            {languageLabels[book.language]}
          </span>
        </div>

        {/* Info */}
        <div className="p-4 pt-3.5">
          <h3
            className="line-clamp-2 text-[15px] font-semibold leading-snug text-[#2C2C2C] group-hover:text-[#EE7828] transition-colors duration-200"
          >
            {book.title}
          </h3>
          <p className="mt-1.5 text-xs text-[#806D61]">{book.author}</p>

          {/* Rating & reads */}
          <div className="mt-3 flex items-center justify-between border-t border-[#E0D6CC]/50 pt-3">
            <span className="flex items-center gap-1 text-xs font-medium text-[#2C2C2C]">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {book.rating.toFixed(1)}
            </span>
            <span className="flex items-center gap-1 text-xs text-[#806D61]">
              <Eye className="h-3.5 w-3.5" />
              {book.readCount.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Hover accent line */}
        <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#EE7828] transition-all duration-300 group-hover:w-full" />
      </Link>
    </motion.div>
  )
}
