import { Star, Quote } from 'lucide-react'

interface TestimonialCardProps {
  quote: string
  name: string
  role: string
  avatar: string
  rating: number
}

const TestimonialCard = ({ quote, name, role, avatar, rating }: TestimonialCardProps) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-300">
      <Quote size={24} className="text-[#d4af37] mb-4" />
      <p className="text-[#0c1d3d] text-sm leading-relaxed mb-5">&ldquo;{quote}&rdquo;</p>
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={14} className={i < rating ? 'text-[#d4af37] fill-[#d4af37]' : 'text-[#d4af37]/30'} />
        ))}
      </div>
      <div className="flex items-center gap-3">
        <img src={avatar} alt={name} className="w-10 h-10 rounded-full object-cover" />
        <div>
          <p className="text-sm font-semibold text-[#0c1d3d]">{name}</p>
          <p className="text-xs text-[#8a9bb8]">{role}</p>
        </div>
      </div>
    </div>
  )
}

export default TestimonialCard
