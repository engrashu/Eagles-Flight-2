import { useState } from 'react'
import ScrollReveal from '../components/ScrollReveal'
import { Send, Check } from 'lucide-react'

const NewsletterSection = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail('')
    }
  }

  return (
    <section className="bg-[#040d21] py-[var(--space-section)] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0c1d3d]/50 to-transparent" />
      <div className="container-ef relative z-10">
        <ScrollReveal>
          <div className="max-w-xl mx-auto text-center">
            <h2 className="font-heading text-[clamp(1.5rem,3vw,2.25rem)] text-[#f0f4fa] mb-3">
              Get Exclusive Deals Delivered to Your Inbox
            </h2>
            <p className="text-sm text-[#8a9bb8] mb-8">
              Subscribe and be the first to know about flash sales, new routes, and special offers.
            </p>

            {submitted ? (
              <div className="flex items-center justify-center gap-2 text-[#10b981]">
                <Check size={20} />
                <span className="text-sm font-medium">Thank you for subscribing!</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 h-14 px-5 bg-[#162544] border border-[rgba(138,155,184,0.15)] rounded-xl text-[#f0f4fa] text-sm placeholder:text-[#8a9bb8]/50 input-gold"
                />
                <button
                  type="submit"
                  className="h-14 px-8 btn-gold rounded-xl flex items-center justify-center gap-2 text-sm font-semibold shrink-0"
                >
                  <Send size={16} />
                  Subscribe
                </button>
              </form>
            )}

            <p className="text-xs text-[#8a9bb8]/60 mt-4">
              Join 500,000+ subscribers. Unsubscribe anytime.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default NewsletterSection
