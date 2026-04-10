import Link from "next/link"
import { BookOpen } from "lucide-react"

export function Footer() {
  return (
    <footer className="mt-auto border-t bg-[#2C2C2C] text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          {/* Left: branding + org */}
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[#EE7828]" />
              <span className="font-semibold text-white">Кутубхана</span>
            </div>
            <p className="text-center text-sm leading-snug sm:text-left">
              Қарақалпақстан Республикасы
              <br />
              Кәсиплик билимлендириў агентлиги
            </p>
          </div>

          {/* Right: links */}
          <div className="flex items-center gap-6 text-sm">
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#EE7828]"
            >
              GitHub
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-[#EE7828]"
            >
              Байланыс
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 border-t border-gray-800 pt-4 text-center text-xs text-gray-500">
          &copy; 2026 Кутубхана. Барлық ҳуқықлар қорғалған.
        </div>
      </div>
    </footer>
  )
}
