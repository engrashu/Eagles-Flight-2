import DestinationCard from '../components/DestinationCard'
import ScrollReveal from '../components/ScrollReveal'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const destinations = [
  { image: '/images/dest-dubai.jpg', city: 'Dubai', country: 'United Arab Emirates', price: '$450' },
  { image: '/images/dest-paris.jpg', city: 'Paris', country: 'France', price: '$380' },
  { image: '/images/dest-capetown.jpg', city: 'Cape Town', country: 'South Africa', price: '$520' },
  { image: '/images/dest-mecca.jpg', city: 'Mecca', country: 'Saudi Arabia', price: '$890' },
  { image: '/images/dest-london.jpg', city: 'London', country: 'United Kingdom', price: '$420' },
  { image: '/images/dest-newyork.jpg', city: 'New York', country: 'United States', price: '$550' },
  { image: '/images/dest-bali.jpg', city: 'Bali', country: 'Indonesia', price: '$680' },
  { image: '/images/dest-istanbul.jpg', city: 'Istanbul', country: 'Turkey', price: '$350' },
]

const DestinationsSection = () => {
  return (
    <section id="destinations" className="bg-[#0c1d3d] py-[var(--space-section)]">
      <div className="container-ef">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-heading text-[clamp(1.75rem,4vw,2.75rem)] text-[#f0f4fa] mb-2">Popular Destinations</h2>
              <p className="text-[#8a9bb8] text-sm md:text-base">Discover hand-picked deals to the world's most sought-after cities</p>
            </div>
            <Link to="/flights" className="hidden sm:flex items-center gap-1.5 text-sm text-[#d4af37] hover:text-[#e8c957] transition-colors shrink-0">
              View All <ArrowRight size={14} />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {destinations.map((dest, i) => (
            <ScrollReveal key={dest.city} delay={i * 100}>
              <DestinationCard {...dest} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DestinationsSection
