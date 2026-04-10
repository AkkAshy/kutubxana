"use client"

import { use } from "react"
import { useRouter } from "next/navigation"
import {
  BookOpen,
  Download,
  Heart,
  Star,
  Eye,
  Calendar,
  FileText,
  Globe,
  ArrowLeft,
  Tag,
} from "lucide-react"
import { motion } from "framer-motion"

import { BookCard } from "@/components/books/book-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getBookById, books, categories } from "@/lib/mock-data"

const languageLabels: Record<string, string> = {
  kk: "Қарақалпақ тили",
  uz: "Өзбек тили",
  ru: "Рус тили",
}

export default function BookDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const router = useRouter()
  const book = getBookById(id)

  if (!book) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Китап табылмады
          </h1>
          <Button
            className="mt-4 bg-[#EE7828] hover:bg-[#d5691f]"
            onClick={() => router.push("/catalog")}
          >
            Каталогқа қайтыў
          </Button>
        </div>
      </div>
    )
  }

  const category = categories.find((c) => c.id === book.category)
  const relatedBooks = books
    .filter((b) => b.category === book.category && b.id !== book.id)
    .slice(0, 4)
  const coverColor = category?.color ?? "#806D61"

  return (
    <div className="flex-1 bg-[#FAF8F5]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Back */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.back()}
              className="mb-6 text-gray-600"
            >
              <ArrowLeft className="mr-1 h-4 w-4" />
              Артқа
            </Button>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
            {/* Cover */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center rounded-2xl p-12 shadow-sm ring-1 ring-[#E0D6CC]"
              style={{ backgroundColor: coverColor + "12" }}
            >
              <BookOpen
                className="h-32 w-32 opacity-25"
                style={{ color: coverColor }}
              />
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col gap-4"
            >
              <div>
                {category && (
                  <Badge
                    variant="secondary"
                    className="mb-2 text-xs"
                    style={{
                      backgroundColor: coverColor + "18",
                      color: coverColor,
                    }}
                  >
                    <Tag className="mr-1 h-3 w-3" />
                    {category.name}
                  </Badge>
                )}
                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                  {book.title}
                </h1>
                <p className="mt-1 text-lg text-gray-600">{book.author}</p>
              </div>

              {/* Meta */}
              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {book.rating.toFixed(1)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Eye className="h-4 w-4" />
                  {book.readCount.toLocaleString()} оқылды
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {book.year} жыл
                </span>
                <span className="flex items-center gap-1.5">
                  <FileText className="h-4 w-4" />
                  {book.pages} бет
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe className="h-4 w-4" />
                  {languageLabels[book.language]}
                </span>
              </div>

              {/* Description */}
              <p className="leading-relaxed text-gray-700">
                {book.description}
              </p>

              {/* Buttons */}
              <div className="mt-2 flex flex-wrap gap-3">
                <Button className="h-12 rounded-xl bg-[#EE7828] px-8 text-base font-semibold text-white hover:bg-[#d5691f]">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Оқыў
                </Button>
                <Button
                  variant="outline"
                  className="h-12 rounded-xl px-6 text-base"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Скачать
                </Button>
                <Button
                  variant="outline"
                  className="h-12 rounded-xl px-6 text-base"
                >
                  <Heart className="mr-2 h-5 w-5" />
                  Избранное
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Related books */}
          {relatedBooks.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-16"
            >
              <h2 className="text-xl font-bold text-gray-900">
                Усыған уқсас китаплар
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {relatedBooks.map((b) => (
                  <BookCard key={b.id} book={b} />
                ))}
              </div>
            </motion.section>
          )}
        </div>
      </div>
  )
}
