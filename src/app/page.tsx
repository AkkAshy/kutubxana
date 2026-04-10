import { HeroSection } from "@/components/landing/hero-section"
import { PopularBooks } from "@/components/landing/popular-books"
import { CategoriesSection } from "@/components/landing/categories-section"
import { CtaSection } from "@/components/landing/cta-section"

export default function Home() {
  return (
    <>
      <HeroSection />
      <PopularBooks />
      <CategoriesSection />
      <CtaSection />
    </>
  )
}
