import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Linkedin, Plane, CreditCard } from 'lucide-react'

const footerLinks = {
  company: [
    { label: 'About Us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Partner with Us', href: '#' },
  ],
  support: [
    { label: 'Help Center', href: '#' },
    { label: 'Contact Us', href: '#' },
    { label: 'FAQs', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ],
  products: [
    { label: 'Flights', href: '/flights' },
    { label: 'Hotels', href: '/hotels' },
    { label: 'Visa Services', href: '/visa' },
    { label: 'Travel Insurance', href: '#' },
    { label: 'Car Rentals', href: '#' },
    { label: 'Group Bookings', href: '#' },
  ],
}

const Footer = () => {
  return (
    <footer className="bg-[#040d21] border-t border-[rgba(138,155,184,0.15)]">
      <div className="container-ef py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                <path d="M14 2L16.5 10H24L18 15.5L20.5 24L14 19L7.5 24L10 15.5L4 10H11.5L14 2Z" fill="#d4af37" />
              </svg>
              <span className="font-heading text-base font-semibold text-[#f0f4fa]">Eagle's Flight</span>
            </Link>
            <p className="text-sm text-[#8a9bb8] mb-4">Your Gateway to the World. Smart flights, seamless journeys.</p>
            <div className="flex items-center gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-[#162544] flex items-center justify-center text-[#8a9bb8] hover:text-[#d4af37] hover:bg-[#d4af37]/10 transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2">
              <div className="h-8 px-3 bg-[#162544] rounded-md flex items-center gap-1.5 text-xs text-[#8a9bb8]">
                <Plane size={12} /> App Store
              </div>
              <div className="h-8 px-3 bg-[#162544] rounded-md flex items-center gap-1.5 text-xs text-[#8a9bb8]">
                <Plane size={12} /> Google Play
              </div>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-body text-sm font-semibold text-[#f0f4fa] uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-[#8a9bb8] hover:text-[#d4af37] transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-body text-sm font-semibold text-[#f0f4fa] uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-2.5">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-[#8a9bb8] hover:text-[#d4af37] transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-body text-sm font-semibold text-[#f0f4fa] uppercase tracking-wider mb-4">Products</h4>
            <ul className="space-y-2.5">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-[#8a9bb8] hover:text-[#d4af37] transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[rgba(138,155,184,0.15)]">
        <div className="container-ef py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#8a9bb8]">2026 Eagle's Flight. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {['Visa', 'Mastercard', 'PayPal', 'Stripe'].map((name) => (
              <div key={name} className="flex items-center gap-1 px-2 py-1 bg-[#162544] rounded text-[10px] text-[#8a9bb8]">
                <CreditCard size={10} /> {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
