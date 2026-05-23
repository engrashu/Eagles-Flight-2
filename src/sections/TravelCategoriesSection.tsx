import ScrollReveal from '../components/ScrollReveal'
import CountdownTimer from '../components/CountdownTimer'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const categories = [
  {
    image: '/images/student-travel.jpg',
    title: 'Student Travel',
    description: 'Up to 30% off for students. Flexible dates, extra baggage.',
    link: '/deals/student',
  },
  {
    image: '/images/business-travel.jpg',
    title: 'Business Travel',
    description: 'Premium cabins, priority boarding, exclusive corporate rates.',
    link: '/deals/business',
  },
  {
    image: '/images/pilgrimage.jpg',
    title: 'Pilgrimage Packages',
    description: 'Complete Hajj & Umrah packages with guided assistance.',
    link: '/deals/pilgrimage',
  },
  {
    image: '/images/family-travel.jpg',
    title: 'Family Getaways',
    description: 'Bundle & save: Kids fly free on select routes.',
    link: '/deals/family',
  },
]

const TravelCategoriesSection = () => {
  return (
    <section className="bg-[#040d21] py-[var(--space-section)]">
      <div className="container-ef">
        <ScrollReveal>
          <h2 className="font-heading text-[clamp(1.75rem,4vw,2.75rem)] text-[#f0f4fa] mb-10 text-center">
            Travel Tailored to You
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Category Cards Grid */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {categories.map((cat, i) => (
              <ScrollReveal key={cat.title} delay={i * 100}>
                <Link
                  to={cat.link}
                  className="group relative block aspect-[16/10] rounded-2xl overflow-hidden"
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040d21]/90 via-[#040d21]/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-heading text-base font-semibold text-white mb-1">{cat.title}</h3>
                    <p className="text-xs text-[#8a9bb8] mb-2 line-clamp-2">{cat.description}</p>
                    <span className="inline-flex items-center gap-1 text-xs text-[#d4af37] font-medium">
                      Explore <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {/* Promo Card */}
          <ScrollReveal delay={200}>
            <div className="relative h-full min-h-[320px] rounded-2xl overflow-hidden p-8 flex flex-col justify-between"
              style={{ background: 'linear-gradient(180deg, #0c1d3d 0%, #1a3a6b 50%, #2563eb 100%)' }}
            >
              <div>
                <span className="inline-block px-3 py-1 bg-[#ef4444] text-white text-[10px] font-semibold uppercase tracking-wider rounded-full mb-4">
                  Limited Time
                </span>
                <h3 className="font-heading text-2xl md:text-3xl text-white font-bold mb-2">Summer Sale 2026</h3>
                <p className="text-sm text-[#8a9bb8] mb-6">Up to 50% off international flights. Book before June 30th.</p>
              </div>

              <div>
                <p className="text-[10px] text-[#8a9bb8] uppercase tracking-wider mb-3">Offer ends in</p>
                <CountdownTimer targetDate="2026-06-30T23:59:59" className="mb-6" />
                <Link
                  to="/deals"
                  className="inline-flex items-center gap-2 px-6 py-3 btn-gold rounded-xl text-sm font-semibold"
                >
                  Shop Deals <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

export default TravelCategoriesSection
