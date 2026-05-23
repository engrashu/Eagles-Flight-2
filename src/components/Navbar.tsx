import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Globe, HelpCircle, Plane, Hotel, FileText, Tag, Compass } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const navLinks = [
  { label: 'FLIGHTS', path: '/flights', icon: Plane },
  { label: 'HOTELS', path: '/hotels', icon: Hotel },
  { label: 'VISA', path: '/visa', icon: FileText },
  { label: 'DEALS', path: '/deals', icon: Tag },
  { label: 'EXPLORE', path: '/#destinations', icon: Compass },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const { isLoggedIn, user } = useAuth()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const isActive = (path: string) => {
    if (path.startsWith('/#')) return false
    return location.pathname === path
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 h-14 flex items-center transition-all duration-300 ${
          scrolled
            ? 'bg-[#040d21]/95 shadow-nav backdrop-blur-lg'
            : 'bg-[#040d21]/80 backdrop-blur-md'
        }`}
        style={{ borderBottom: '1px solid rgba(138, 155, 184, 0.15)' }}
      >
        <div className="container-ef w-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="shrink-0">
              <path d="M14 2L16.5 10H24L18 15.5L20.5 24L14 19L7.5 24L10 15.5L4 10H11.5L14 2Z" fill="#d4af37" />
            </svg>
            <div className="flex flex-col">
              <span className="font-heading text-lg font-semibold text-[#f0f4fa] leading-tight">Eagle's Flight</span>
              <span className="text-[0.6rem] text-[#8a9bb8] font-body italic tracking-wide hidden sm:block">Fly Beyond Borders</span>
            </div>
          </Link>

          {/* Center Nav - Desktop */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-xs font-semibold tracking-wider transition-colors duration-200 rounded-md ${
                  isActive(link.path)
                    ? 'text-[#d4af37] bg-[#d4af37]/10'
                    : 'text-[#8a9bb8] hover:text-[#f0f4fa] hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button className="hidden md:flex items-center gap-1 px-2 py-1.5 text-xs text-[#8a9bb8] hover:text-[#f0f4fa] transition-colors">
              <Globe size={14} />
              <span>EN</span>
            </button>
            <button className="hidden md:flex items-center p-2 text-[#8a9bb8] hover:text-[#f0f4fa] transition-colors">
              <HelpCircle size={16} />
            </button>
            {isLoggedIn ? (
              <Link
                to="/dashboard"
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-[#f0f4fa] border border-[rgba(138,155,184,0.3)] rounded-md hover:border-[#d4af37] hover:bg-[#d4af37]/10 transition-all"
              >
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#d4af37] to-[#e8c957] flex items-center justify-center text-[#0c1d3d] text-[10px] font-bold">
                  {user?.name?.[0] || 'U'}
                </div>
                <span className="hidden xl:inline">{user?.name?.split(' ')[0] || 'Account'}</span>
              </Link>
            ) : (
              <Link
                to="/dashboard"
                className="hidden sm:flex items-center px-4 py-1.5 text-xs font-semibold text-[#f0f4fa] border border-[rgba(138,155,184,0.3)] rounded-md hover:border-[#d4af37] hover:bg-[#d4af37]/10 transition-all"
              >
                Sign In
              </Link>
            )}
            <Link
              to="/flights"
              className="btn-gold px-4 py-1.5 text-xs rounded-md"
            >
              Book Now
            </Link>
            <button
              className="lg:hidden p-2 text-[#f0f4fa]"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-14 bottom-0 w-72 bg-[#0c1d3d]/95 backdrop-blur-xl border-l border-[rgba(138,155,184,0.15)] p-6 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-[#d4af37] bg-[#d4af37]/10'
                    : 'text-[#8a9bb8] hover:text-[#f0f4fa] hover:bg-white/5'
                }`}
              >
                <link.icon size={18} />
                {link.label}
              </Link>
            ))}
            <div className="mt-4 pt-4 border-t border-[rgba(138,155,184,0.15)]">
              {isLoggedIn ? (
                <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 text-sm text-[#f0f4fa]">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#d4af37] to-[#e8c957] flex items-center justify-center text-[#0c1d3d] font-bold">
                    {user?.name?.[0] || 'U'}
                  </div>
                  {user?.name || 'My Account'}
                </Link>
              ) : (
                <>
                  <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 text-sm text-[#8a9bb8]">
                    Sign In
                  </Link>
                  <Link to="/dashboard" className="btn-gold mx-4 mt-2 py-2.5 text-sm rounded-lg text-center block">
                    Create Account
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
