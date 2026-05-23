import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { mockBookings } from '../data/mockData'
import ScrollReveal from '../components/ScrollReveal'
import {
  Plane, Hotel, FileText, Heart, Settings, Bell, LogOut, CreditCard,
  User, Calendar, Award, TrendingDown, ChevronRight, Star
} from 'lucide-react'

const sidebarItems = [
  { id: 'overview', label: 'Overview', icon: Plane },
  { id: 'bookings', label: 'My Bookings', icon: Calendar },
  { id: 'saved', label: 'Saved Trips', icon: Heart },
  { id: 'loyalty', label: 'Loyalty Points', icon: Award },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'payment', label: 'Payment Methods', icon: CreditCard },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'settings', label: 'Settings', icon: Settings },
]

const DashboardPage = () => {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')

  // Default user for demo
  const demoUser = user || {
    name: 'Ama Owusu',
    email: 'ama.owusu@email.com',
    tier: 'Gold' as const,
    miles: 24500,
    avatar: '/images/avatar-1.jpg',
  }

  const stats = [
    { label: 'Total Flights', value: '12', icon: Plane, color: '#3b82f6' },
    { label: 'Miles Earned', value: demoUser.miles.toLocaleString(), icon: Award, color: '#d4af37' },
    { label: 'Next Trip', value: '14 days', icon: Calendar, color: '#22d3ee' },
    { label: 'Savings', value: '$1,240', icon: TrendingDown, color: '#10b981' },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed': return 'text-[#10b981] bg-[#10b981]/10'
      case 'Upcoming': return 'text-[#f59e0b] bg-[#f59e0b]/10'
      case 'Completed': return 'text-[#8a9bb8] bg-[#8a9bb8]/10'
      default: return 'text-[#ef4444] bg-[#ef4444]/10'
    }
  }

  return (
    <div className="min-h-[100dvh] bg-[#040d21] pt-14">
      <div className="container-ef py-6">
        <div className="flex flex-col lg:flex-row gap-5">
          {/* Sidebar */}
          <div className="lg:w-64 shrink-0">
            <div className="glass-card rounded-2xl p-4 mb-4">
              <div className="flex items-center gap-3 mb-4">
                <img src={demoUser.avatar} alt={demoUser.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-[#f0f4fa]">{demoUser.name}</p>
                  <p className="text-xs text-[#8a9bb8]">{demoUser.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-[#d4af37]/10 rounded-lg">
                <Star size={14} className="text-[#d4af37] fill-[#d4af37]" />
                <span className="text-xs font-medium text-[#d4af37]">{demoUser.tier} Member</span>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-2">
              {sidebarItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                    activeTab === item.id
                      ? 'text-[#d4af37] bg-[#d4af37]/10'
                      : 'text-[#8a9bb8] hover:text-[#f0f4fa] hover:bg-white/5'
                  }`}
                >
                  <item.icon size={16} />
                  {item.label}
                </button>
              ))}
              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[#ef4444] hover:bg-[#ef4444]/10 transition-all mt-2"
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Welcome */}
            <ScrollReveal>
              <div className="mb-6">
                <h1 className="font-heading text-xl md:text-2xl text-[#f0f4fa] mb-1">
                  Welcome back, {demoUser.name.split(' ')[0]}
                </h1>
                <p className="text-sm text-[#8a9bb8]">Here is what is happening with your travel plans.</p>
              </div>
            </ScrollReveal>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
              {stats.map((stat, i) => (
                <ScrollReveal key={stat.label} delay={i * 50}>
                  <div className="glass-card rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
                        <stat.icon size={16} style={{ color: stat.color }} />
                      </div>
                    </div>
                    <p className="font-mono text-xl font-bold text-[#f0f4fa]">{stat.value}</p>
                    <p className="text-xs text-[#8a9bb8]">{stat.label}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Quick Actions */}
            <ScrollReveal>
              <div className="flex gap-3 mb-6">
                <Link to="/flights" className="flex items-center gap-2 px-4 py-2.5 btn-gold rounded-xl text-xs font-semibold">
                  <Plane size={14} /> Book a Flight
                </Link>
                <Link to="/hotels" className="flex items-center gap-2 px-4 py-2.5 btn-outline rounded-xl text-xs font-semibold">
                  <Hotel size={14} /> Book Hotel
                </Link>
                <Link to="/visa" className="flex items-center gap-2 px-4 py-2.5 btn-outline rounded-xl text-xs font-semibold">
                  <FileText size={14} /> Visa Help
                </Link>
              </div>
            </ScrollReveal>

            {/* Recent Bookings */}
            <ScrollReveal>
              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-heading text-base text-[#f0f4fa]">Recent Bookings</h2>
                  <button className="text-xs text-[#d4af37] hover:text-[#e8c957] transition-colors flex items-center gap-1">
                    View All <ChevronRight size={12} />
                  </button>
                </div>
                <div className="space-y-3">
                  {mockBookings.map((booking) => (
                    <div key={booking.id} className="flex items-center gap-4 p-3 bg-white/5 rounded-xl">
                      <img src={booking.image} alt={booking.route} className="w-14 h-14 rounded-lg object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${getStatusColor(booking.status)}`}>
                            {booking.status}
                          </span>
                          <span className="text-[10px] text-[#8a9bb8] capitalize">{booking.type}</span>
                        </div>
                        <p className="text-sm font-medium text-[#f0f4fa] truncate">{booking.route}</p>
                        <p className="text-xs text-[#8a9bb8]">{booking.date}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono text-sm font-bold text-[#d4af37]">${booking.amount}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
