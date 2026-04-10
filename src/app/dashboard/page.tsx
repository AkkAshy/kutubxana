"use client"

import { BookOpen, Heart, Clock, Star } from "lucide-react"
import { motion } from "framer-motion"

import { BookCard } from "@/components/books/book-card"
import { Card, CardContent } from "@/components/ui/card"
import { books } from "@/lib/mock-data"

// Mock user data
const userName = "Жасмина"
const statsCards = [
  {
    label: "Оқылған китаплар",
    value: 12,
    icon: BookOpen,
    color: "bg-[#F0EBE5] text-[#EE7828]",
  },
  {
    label: "Избранное",
    value: 5,
    icon: Heart,
    color: "bg-rose-100 text-rose-600",
  },
  {
    label: "Оқыў ўақты",
    value: "24 сааат",
    icon: Clock,
    color: "bg-amber-100 text-amber-600",
  },
]

const recentlyRead = books.slice(0, 5).map((b, i) => ({
  book: b,
  progress: [85, 60, 42, 30, 15][i],
}))

const favorites = books.filter((b) => b.isFeatured).slice(0, 4)

export default function DashboardPage() {
  return (
    <div className="flex-1 bg-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Welcome */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Сәлем, {userName}!
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Жеке кабинетиңизге хош келдиңиз
            </p>
          </motion.div>

          {/* Stats */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {statsCards.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Card className="rounded-2xl border-0 shadow-sm">
                  <CardContent className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                    >
                      <stat.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        {stat.value}
                      </p>
                      <p className="text-sm text-gray-500">{stat.label}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Recently read */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-10"
          >
            <h2 className="text-xl font-bold text-gray-900">
              Соңғы оқылғанлар
            </h2>
            <div className="mt-4 space-y-3">
              {recentlyRead.map(({ book, progress }) => (
                <div
                  key={book.id}
                  className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#E0D6CC]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F0EBE5]">
                    <BookOpen className="h-5 w-5 text-[#806D61]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-medium text-gray-900">
                      {book.title}
                    </p>
                    <p className="text-xs text-gray-500">{book.author}</p>
                  </div>
                  {/* Progress bar */}
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="h-2 w-24 overflow-hidden rounded-full bg-gray-100">
                      <div
                        className="h-full rounded-full bg-[#EE7828] transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-gray-500 w-8 text-right">
                      {progress}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Favorites */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-10"
          >
            <h2 className="text-xl font-bold text-gray-900">
              Избранное
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {favorites.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </motion.section>
        </div>
      </div>
  )
}
