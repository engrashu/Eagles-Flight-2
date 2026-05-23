import TestimonialCard from '../components/TestimonialCard'
import ScrollReveal from '../components/ScrollReveal'

const testimonials = [
  {
    quote: "Eagle's Flight saved me over $400 on my flight to London. The student discount was incredible! The booking process was seamless and the customer support team was super helpful.",
    name: 'Ama Owusu',
    role: 'Student Traveler',
    avatar: '/images/avatar-1.jpg',
    rating: 5,
  },
  {
    quote: "The business travel portal is a game-changer. I book all my corporate flights here now. The AI recommendations are spot-on and the loyalty rewards add up quickly.",
    name: 'James Mitchell',
    role: 'Business Executive',
    avatar: '/images/avatar-2.jpg',
    rating: 5,
  },
  {
    quote: "Our Hajj package was perfectly organized. Everything from visa processing to hotel arrangements was handled seamlessly. Truly a stress-free spiritual journey.",
    name: 'Fatima Al-Rashid',
    role: 'Pilgrim Traveler',
    avatar: '/images/avatar-3.jpg',
    rating: 5,
  },
]

const TestimonialsSection = () => {
  return (
    <section className="bg-[#f0f4fa] py-[var(--space-section)]">
      <div className="container-ef">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="font-heading text-[clamp(1.75rem,4vw,2.75rem)] text-[#0c1d3d] mb-3">
              What Our Travelers Say
            </h2>
            <p className="text-[#8a9bb8] text-sm md:text-base max-w-lg mx-auto">
              Join thousands of satisfied travelers who trust Eagle's Flight for their journeys.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 100}>
              <TestimonialCard {...t} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
