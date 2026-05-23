import { useState } from 'react'
import { mockHotels } from '../data/mockData'
import ScrollReveal from '../components/ScrollReveal'
import { Star, MapPin, Wifi, Waves, UtensilsCrossed, Dumbbell, Search } from 'lucide-react'

const amenityIcons: Record<string, React.ReactNode> = {
  'WiFi': <Wifi size={12} />,
  'Pool': <Waves size={12} />,
  'Spa': <Star size={12} />,
  'Gym': <Dumbbell size={12} />,
  'Beach': <Waves size={12} />,
  'Restaurant': <UtensilsCrossed size={12} />,
  'Water Sports': <Waves size={12} />,
}

const HotelsPage = () => {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredHotels = mockHotels.filter(h =>
    h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-[100dvh] bg-[#040d21] pt-14">
      {/* Header */}
      <div className="bg-[#0c1d3d] border-b border-[rgba(138,155,184,0.15)]">
        <div className="container-ef py-4">
          <h1 className="font-heading text-xl md:text-2xl text-[#f0f4fa] mb-3">Find Your Perfect Stay</h1>
          <div className="flex gap-2">
            <div className="relative flex-1 max-w-md">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a9bb8]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search hotels or destinations..."
                className="w-full h-10 pl-9 pr-4 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-xl text-[#f0f4fa] text-sm placeholder:text-[#8a9bb8]/50 input-gold"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container-ef py-6">
        <p className="text-sm text-[#8a9bb8] mb-4">{filteredHotels.length} properties found</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredHotels.map((hotel, i) => (
            <ScrollReveal key={hotel.id} delay={i * 100}>
              <div className="glass-card rounded-2xl overflow-hidden group hover:border-[#d4af37]/30 transition-all duration-300">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  {hotel.badge && (
                    <span className="absolute top-3 left-3 px-3 py-1 bg-[#f59e0b] text-[#0c1d3d] text-[10px] font-bold uppercase tracking-wider rounded-full">
                      {hotel.badge}
                    </span>
                  )}
                  <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-[#0c1d3d]/80 backdrop-blur-sm rounded-lg">
                    <Star size={12} className="text-[#d4af37] fill-[#d4af37]" />
                    <span className="text-xs font-medium text-[#f0f4fa]">{hotel.rating}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-base font-semibold text-[#f0f4fa] mb-1">{hotel.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-[#8a9bb8] mb-3">
                    <MapPin size={12} />
                    {hotel.location}
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {hotel.amenities.slice(0, 3).map(a => (
                      <span key={a} className="inline-flex items-center gap-1 px-2 py-1 bg-white/5 rounded-md text-[10px] text-[#8a9bb8]">
                        {amenityIcons[a]} {a}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-mono text-lg font-bold text-[#d4af37]">${hotel.price}</span>
                      <span className="text-xs text-[#8a9bb8]"> / night</span>
                    </div>
                    <button className="h-8 px-4 btn-gold rounded-lg text-xs font-semibold">View Deal</button>
                  </div>
                  <p className="text-[10px] text-[#8a9bb8]/60 mt-2">{hotel.reviews.toLocaleString()} reviews</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HotelsPage
