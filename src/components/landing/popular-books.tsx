"use client"

import { motion } from "framer-motion"
import { getFeaturedBooks } from "@/lib/mock-data"
import { BookCard } from "@/components/books/book-card"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

export function PopularBooks() {
  const featured = getFeaturedBooks()

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2
          className="text-3xl sm:text-4xl text-[#2C2C2C]"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Көп оқылатуғын китаплар
        </h2>
        <p className="mt-2 text-[#806D61]">
          Студентлер арасында ең мәшҳүр китаплар
        </p>
      </motion.div>

      <ScrollArea className="mt-8 w-full">
        <div className="flex gap-5 pb-4">
          {featured.map((book, i) => (
            <motion.div
              key={book.id}
              className="w-[220px] shrink-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <BookCard book={book} />
            </motion.div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  )
}
