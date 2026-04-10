import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Kutubxona — Pitch Deck",
  description: "Kutubxona loyihasining investor taqdimoti",
}

export default function PitchLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="pitch-mode">
      <style>{`
        .pitch-mode { position: fixed; inset: 0; z-index: 100; }
        header, footer { display: none !important; }
      `}</style>
      {children}
    </div>
  )
}
