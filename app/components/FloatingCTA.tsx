'use client'

export default function FloatingCTA() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href="tel:+1-845-293-0007"
        className="bg-nm-gold text-nm-blue px-6 py-4 rounded-full shadow-2xl font-bold text-lg hover:bg-yellow-400 transition-all flex items-center gap-2 animate-pulse hover:animate-none"
        aria-label="Call now for free consultation"
      >
        <span>📞</span>
        <span className="hidden sm:inline">Call Now</span>
      </a>
    </div>
  )
}
