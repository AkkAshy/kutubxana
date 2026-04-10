"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { Search } from "lucide-react"
import { motion } from "framer-motion"

import { BookCard } from "@/components/books/book-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { books, categories } from "@/lib/mock-data"

type SortOption = "popular" | "new" | "az"

export default function CatalogContent() {
  const searchParams = useSearchParams()

  const initialQuery = searchParams.get("q") ?? ""
  const initialCategory = searchParams.get("category") ?? ""

  const [query, setQuery] = useState(initialQuery)
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedLanguage, setSelectedLanguage] = useState("")
  const [sort, setSort] = useState<SortOption>("popular")

  const filteredBooks = useMemo(() => {
    let result = [...books]

    if (query.trim()) {
      const q = query.toLowerCase()
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q)
      )
    }

    if (selectedCategory) {
      result = result.filter((b) => b.category === selectedCategory)
    }

    if (selectedLanguage) {
      result = result.filter((b) => b.language === selectedLanguage)
    }

    switch (sort) {
      case "popular":
        result.sort((a, b) => b.readCount - a.readCount)
        break
      case "new":
        result.sort((a, b) => b.year - a.year)
        break
      case "az":
        result.sort((a, b) => a.title.localeCompare(b.title))
        break
    }

    return result
  }, [query, selectedCategory, selectedLanguage, sort])

  function clearFilters() {
    setQuery("")
    setSelectedCategory("")
    setSelectedLanguage("")
    setSort("popular")
  }

  const hasFilters = query || selectedCategory || selectedLanguage

  return (
    <div className="flex-1 bg-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Китаплар каталогы
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Барлық китаплар бир жерде
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-6 flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#E0D6CC] sm:flex-row sm:items-center"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              type="search"
              placeholder="Китап яки автор излеў..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <Select
            value={selectedCategory}
            onValueChange={(v) => setSelectedCategory(v ?? "")}
          >
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Категория" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Барлығы</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={selectedLanguage}
            onValueChange={(v) => setSelectedLanguage(v ?? "")}
          >
            <SelectTrigger className="w-full sm:w-36">
              <SelectValue placeholder="Тил" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Барлығы</SelectItem>
              <SelectItem value="kk">Қарақалпақ</SelectItem>
              <SelectItem value="uz">Өзбек</SelectItem>
              <SelectItem value="ru">Рус</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={sort}
            onValueChange={(v) => setSort(v as SortOption)}
          >
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Сорттаў" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">Популярные</SelectItem>
              <SelectItem value="new">Жаңалар</SelectItem>
              <SelectItem value="az">А — Я</SelectItem>
            </SelectContent>
          </Select>
        </motion.div>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            {filteredBooks.length} китап табылды
          </p>
          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-[#EE7828]"
            >
              Фильтрлерди тазалаў
            </Button>
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredBooks.map((book, i) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
            >
              <BookCard book={book} />
            </motion.div>
          ))}
        </div>

        {filteredBooks.length === 0 && (
          <div className="mt-16 text-center">
            <p className="text-lg font-medium text-gray-500">
              Ҳеш нәрсе табылмады
            </p>
            <p className="mt-1 text-sm text-gray-400">
              Басқа сораў яки фильтр менен сынап көриң
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
