import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FlightSearchForm from '../components/FlightSearchForm'
import { ChevronDown } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const bg = bgRef.current
    const content = contentRef.current
    const form = formRef.current
    if (!section || !bg || !content || !form) return

    const img = bg.querySelector('img')
    if (!img) return

    const triggers: ScrollTrigger[] = []

    // Background parallax
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })

    tl.fromTo(img, { scale: 1, y: 0 }, { scale: 1.2, y: -50, ease: 'none' }, 0)
    tl.fromTo(bg, { filter: 'brightness(100%)' }, { filter: 'brightness(50%)', ease: 'none' }, 0)

    if (tl.scrollTrigger) triggers.push(tl.scrollTrigger)

    // Content fade out
    const contentTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '50% top',
        scrub: true,
      },
    })

    contentTl.fromTo(content, { opacity: 1, y: 0 }, { opacity: 0, y: -50, ease: 'none' }, 0)
    contentTl.fromTo(form, { opacity: 1, y: 0 }, { opacity: 0.3, y: -30, ease: 'none' }, 0)

    if (contentTl.scrollTrigger) triggers.push(contentTl.scrollTrigger)

    return () => {
      triggers.forEach(t => t.kill())
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden"
    >
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0 overflow-hidden">
        <img
          src="/images/hero-bg-1.jpg"
          alt="Aerial view above clouds"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(4,13,33,0.3)] via-[rgba(4,13,33,0.1)] to-[rgba(4,13,33,0.7)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-ef pt-24 pb-8 flex flex-col justify-center min-h-[100dvh]">
        <div ref={contentRef} className="max-w-xl mb-auto mt-16 md:mt-24">
          <h1 className="font-heading text-[clamp(2rem,5vw,3.5rem)] font-bold text-[#f0f4fa] leading-[1.1] mb-4">
            Your Gateway<br />to the World
          </h1>
          <p className="text-base md:text-lg text-[#8a9bb8] leading-relaxed max-w-md">
            Smart Flights. Seamless Journeys. AI-powered deals for students, business travelers, pilgrims, and families.
          </p>
        </div>

        <div ref={formRef} className="mt-6 mb-12">
          <FlightSearchForm />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-bounce-subtle">
        <ChevronDown size={24} className="text-[#8a9bb8]" />
      </div>
    </section>
  )
}

export default HeroSection
