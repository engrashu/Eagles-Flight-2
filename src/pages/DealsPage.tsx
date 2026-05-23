import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { mockDeals } from '../data/mockData'
import ScrollReveal from '../components/ScrollReveal'
import CountdownTimer from '../components/CountdownTimer'
import { Clock, Copy, Check } from 'lucide-react'

const categories = [
  { id: 'all', label: 'All Deals' },
  { id: 'student', label: 'Student' },
  { id: 'business', label: 'Business' },
  { id: 'pilgrimage', label: 'Pilgrimage' },
  { id: 'family', label: 'Family' },
  { id: 'flash', label: 'Flash Sale' },
]

const DealsPage = () => {
  const { category } = useParams()
  const [activeCategory, setActiveCategory] = useState(category || 'all')
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const filteredDeals = activeCategory === 'all'
    ? mockDeals
    : mockDeals.filter(d => d.category === activeCategory)

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code)
    setCopiedCode(code)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  return (
    <div className="min-h-[100dvh] bg-[#040d21] pt-14">
      {/* Hero */}
      <div className="relative py-14 overflow-hidden" style={{ background: 'linear-gradient(180deg, #0c1d3d 0%, #1a3a6b 50%, #2563eb 100%)', borderRadius: '0 0 32px 32px' }}>
        <div className="container-ef text-center relative z-10">
          <ScrollReveal>
            <h1 className="font-heading text-[clamp(1.75rem,4vw,2.75rem)] text-[#f0f4fa] mb-2">Deals & Discounts</h1>
            <p className="text-sm text-[#8a9bb8] max-w-md mx-auto">Exclusive offers for every type of traveler. Grab them before they are gone!</p>
          </ScrollReveal>
        </div>
      </div>

      <div className="container-ef py-8">
        {/* Category Tabs */}
        <ScrollReveal>
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-4 mb-6">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#d4af37] text-[#0c1d3d]'
                    : 'bg-white/5 text-[#8a9bb8] hover:bg-white/10 hover:text-[#f0f4fa]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDeals.map((deal, i) => (
            <ScrollReveal key={deal.id} delay={i * 100}>
              <div className="glass-card rounded-2xl overflow-hidden group hover:border-[#d4af37]/30 transition-all duration-300">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={deal.image}
                    alt={deal.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1.5 bg-[#ef4444] text-white text-xs font-bold rounded-full">
                    -{deal.discount}%
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-base font-semibold text-[#f0f4fa] mb-2">{deal.title}</h3>
                  <p className="text-sm text-[#8a9bb8] mb-4 line-clamp-2">{deal.description}</p>

                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-sm text-[#8a9bb8] line-through">${deal.originalPrice}</span>
                    <span className="font-mono text-xl font-bold text-[#d4af37]">${deal.salePrice}</span>
                  </div>

                  {deal.code && (
                    <button
                      onClick={() => handleCopyCode(deal.code!)}
                      className="w-full flex items-center justify-center gap-2 h-9 mb-4 bg-white/5 border border-dashed border-[rgba(138,155,184,0.3)] rounded-lg text-xs text-[#d4af37] hover:bg-[#d4af37]/10 transition-colors"
                    >
                      {copiedCode === deal.code ? <Check size={12} /> : <Copy size={12} />}
                      {copiedCode === deal.code ? 'Copied!' : `Code: ${deal.code}`}
                    </button>
                  )}

                  <div className="flex items-center gap-2 text-[10px] text-[#8a9bb8]">
                    <Clock size={12} />
                    <span>Ends in:</span>
                  </div>
                  <CountdownTimer targetDate={deal.expiryDate} className="mt-1 mb-4" />

                  <button className="w-full h-10 btn-gold rounded-xl text-sm font-semibold">Claim Deal</button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DealsPage
