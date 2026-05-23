import { useState } from 'react'
import { visaCountries } from '../data/mockData'
import ScrollReveal from '../components/ScrollReveal'
import { Upload, CheckCircle, Clock, FileText, Globe, Send } from 'lucide-react'

const visaSteps = [
  { icon: FileText, title: 'Document Checklist', desc: 'We provide a complete list of required documents tailored to your destination.' },
  { icon: Clock, title: 'Processing Timeline', desc: 'Track your application status in real-time with our transparent timeline tracker.' },
  { icon: CheckCircle, title: 'Expert Consultation', desc: 'Our visa experts review your application to ensure a higher approval rate.' },
]

const VisasPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    nationality: '',
    destination: '',
    visaType: '',
    travelDate: '',
    email: '',
    phone: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.fullName && formData.email) {
      setSubmitted(true)
    }
  }

  return (
    <div className="min-h-[100dvh] bg-[#040d21] pt-14">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#0c1d3d] to-[#040d21] py-12">
        <div className="container-ef text-center">
          <ScrollReveal>
            <h1 className="font-heading text-[clamp(1.75rem,4vw,2.75rem)] text-[#f0f4fa] mb-3">
              Hassle-Free Visa Processing
            </h1>
            <p className="text-sm text-[#8a9bb8] max-w-lg mx-auto">
              Let our visa experts handle the paperwork. Fast, reliable, and stress-free visa services for any destination.
            </p>
          </ScrollReveal>
        </div>
      </div>

      <div className="container-ef py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Info */}
          <div>
            <ScrollReveal>
              <h2 className="font-heading text-xl text-[#f0f4fa] mb-6">How It Works</h2>
              <div className="space-y-5 mb-10">
                {visaSteps.map((step) => (
                  <div key={step.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#d4af37]/10 flex items-center justify-center shrink-0">
                      <step.icon size={18} className="text-[#d4af37]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#f0f4fa] mb-1">{step.title}</h3>
                      <p className="text-sm text-[#8a9bb8]">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <h2 className="font-heading text-xl text-[#f0f4fa] mb-4">Supported Countries</h2>
              <div className="grid grid-cols-2 gap-2">
                {visaCountries.map((country) => (
                  <div key={country.country} className="glass-card rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Globe size={14} className="text-[#d4af37]" />
                      <span className="text-sm font-medium text-[#f0f4fa]">{country.country}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {country.types.map(t => (
                        <span key={t} className="px-2 py-0.5 bg-white/5 rounded text-[10px] text-[#8a9bb8]">{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Form */}
          <ScrollReveal>
            <div className="glass-card rounded-2xl p-6 md:p-8">
              {submitted ? (
                <div className="text-center py-10">
                  <CheckCircle size={48} className="text-[#10b981] mx-auto mb-4" />
                  <h3 className="font-heading text-xl text-[#f0f4fa] mb-2">Application Submitted!</h3>
                  <p className="text-sm text-[#8a9bb8]">Our team will contact you within 24 hours.</p>
                </div>
              ) : (
                <>
                  <h3 className="font-heading text-lg text-[#f0f4fa] mb-5">Start Your Application</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs text-[#8a9bb8] uppercase tracking-wider mb-1.5">Full Name</label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full h-11 px-4 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-xl text-[#f0f4fa] text-sm placeholder:text-[#8a9bb8]/50 input-gold"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-[#8a9bb8] uppercase tracking-wider mb-1.5">Nationality</label>
                        <select
                          value={formData.nationality}
                          onChange={e => setFormData({ ...formData, nationality: e.target.value })}
                          className="w-full h-11 px-3 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-xl text-[#f0f4fa] text-sm input-gold"
                        >
                          <option value="">Select</option>
                          <option value="nigerian">Nigerian</option>
                          <option value="kenyan">Kenyan</option>
                          <option value="ghanaian">Ghanaian</option>
                          <option value="south-african">South African</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-[#8a9bb8] uppercase tracking-wider mb-1.5">Destination</label>
                        <select
                          value={formData.destination}
                          onChange={e => setFormData({ ...formData, destination: e.target.value })}
                          className="w-full h-11 px-3 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-xl text-[#f0f4fa] text-sm input-gold"
                        >
                          <option value="">Select</option>
                          {visaCountries.map(c => (
                            <option key={c.country} value={c.country}>{c.country}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-[#8a9bb8] uppercase tracking-wider mb-1.5">Visa Type</label>
                        <select
                          value={formData.visaType}
                          onChange={e => setFormData({ ...formData, visaType: e.target.value })}
                          className="w-full h-11 px-3 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-xl text-[#f0f4fa] text-sm input-gold"
                        >
                          <option value="">Select</option>
                          <option value="tourist">Tourist</option>
                          <option value="business">Business</option>
                          <option value="student">Student</option>
                          <option value="work">Work</option>
                          <option value="pilgrimage">Pilgrimage</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-[#8a9bb8] uppercase tracking-wider mb-1.5">Travel Date</label>
                        <input
                          type="date"
                          value={formData.travelDate}
                          onChange={e => setFormData({ ...formData, travelDate: e.target.value })}
                          className="w-full h-11 px-3 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-xl text-[#f0f4fa] text-sm input-gold"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-[#8a9bb8] uppercase tracking-wider mb-1.5">Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full h-11 px-4 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-xl text-[#f0f4fa] text-sm placeholder:text-[#8a9bb8]/50 input-gold"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#8a9bb8] uppercase tracking-wider mb-1.5">Phone</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full h-11 px-4 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-xl text-[#f0f4fa] text-sm placeholder:text-[#8a9bb8]/50 input-gold"
                        placeholder="+234 800 000 0000"
                      />
                    </div>

                    {/* Upload Zone */}
                    <div className="border-2 border-dashed border-[rgba(138,155,184,0.2)] rounded-xl p-6 text-center hover:border-[#d4af37]/30 transition-colors cursor-pointer">
                      <Upload size={24} className="text-[#8a9bb8] mx-auto mb-2" />
                      <p className="text-sm text-[#8a9bb8]">Drag & drop documents here</p>
                      <p className="text-xs text-[#8a9bb8]/60 mt-1">or click to browse (PDF, JPG, PNG)</p>
                    </div>

                    <button type="submit" className="w-full h-12 btn-gold rounded-xl flex items-center justify-center gap-2 text-sm font-semibold">
                      <Send size={14} />
                      Start Application
                    </button>
                  </form>
                </>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  )
}

export default VisasPage
