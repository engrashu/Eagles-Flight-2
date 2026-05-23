import FeatureCard from '../components/FeatureCard'
import ScrollReveal from '../components/ScrollReveal'
import { Sparkles, ShieldCheck, Headphones, Globe } from 'lucide-react'

const features = [
  {
    icon: Sparkles,
    iconColor: '#d4af37',
    title: 'AI-Powered Deals',
    description: 'Our intelligent engine scans 500+ airlines to find you the best fares in seconds.',
  },
  {
    icon: ShieldCheck,
    iconColor: '#3b82f6',
    title: 'Best Price Guarantee',
    description: 'Found a cheaper fare elsewhere? We\'ll match it and beat it by 10%.',
  },
  {
    icon: Headphones,
    iconColor: '#22d3ee',
    title: '24/7 Global Support',
    description: 'Our travel experts are available around the clock, wherever you are.',
  },
  {
    icon: Globe,
    iconColor: '#10b981',
    title: 'One-Stop Travel Hub',
    description: 'Flights, hotels, visa assistance, and insurance — all in one place.',
  },
]

const WhyChooseSection = () => {
  return (
    <section className="bg-[#f0f4fa] py-[var(--space-section)]">
      <div className="container-ef">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="font-heading text-[clamp(1.75rem,4vw,2.75rem)] text-[#0c1d3d] mb-3">
              Why Smart Travelers Choose Us
            </h2>
            <p className="text-[#8a9bb8] text-sm md:text-base max-w-lg mx-auto">
              We combine cutting-edge AI technology with world-class customer service to deliver the best travel experience.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 100}>
              <FeatureCard {...feature} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseSection
