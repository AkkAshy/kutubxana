import { Suspense } from "react"
import CatalogContent from "./catalog-content"

export default function CatalogPage() {
  return (
    <Suspense fallback={
      <div className="flex-1 bg-[#FAF8F5] flex items-center justify-center min-h-[60vh]">
        <div className="animate-pulse text-gray-400">Жүкленүде...</div>
      </div>
    }>
      <CatalogContent />
    </Suspense>
  )
}
