import { useState } from 'react'
import {
  LayoutDashboard, Calendar, Users, BarChart3, DollarSign, Plane, Tag, Headphones,
  Settings, TrendingUp, TrendingDown, Search, Edit, Trash2, Eye
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { mockBookings } from '../data/mockData'
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'

const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'bookings', label: 'Bookings', icon: Calendar },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'revenue', label: 'Revenue', icon: DollarSign },
  { id: 'flights', label: 'Flights', icon: Plane },
  { id: 'promotions', label: 'Promotions', icon: Tag },
  { id: 'support', label: 'Support', icon: Headphones },
  { id: 'settings', label: 'Settings', icon: Settings },
]

const bookingData = [
  { day: 'Mon', bookings: 45 },
  { day: 'Tue', bookings: 52 },
  { day: 'Wed', bookings: 38 },
  { day: 'Thu', bookings: 65 },
  { day: 'Fri', bookings: 78 },
  { day: 'Sat', bookings: 92 },
  { day: 'Sun', bookings: 55 },
]

const revenueData = [
  { month: 'Jan', revenue: 42000 },
  { month: 'Feb', revenue: 38000 },
  { month: 'Mar', revenue: 55000 },
  { month: 'Apr', revenue: 48000 },
  { month: 'May', revenue: 62000 },
  { month: 'Jun', revenue: 71000 },
]

const destinationData = [
  { name: 'London', value: 35, color: '#d4af37' },
  { name: 'Dubai', value: 25, color: '#3b82f6' },
  { name: 'Paris', value: 20, color: '#22d3ee' },
  { name: 'New York', value: 12, color: '#10b981' },
  { name: 'Others', value: 8, color: '#8a9bb8' },
]

const mockUsers = [
  { id: 1, name: 'Ama Owusu', email: 'ama@email.com', bookings: 5, tier: 'Gold', joined: '2024-03-15' },
  { id: 2, name: 'James Mitchell', email: 'james@email.com', bookings: 12, tier: 'Platinum', joined: '2023-08-22' },
  { id: 3, name: 'Fatima Al-Rashid', email: 'fatima@email.com', bookings: 3, tier: 'Silver', joined: '2025-01-10' },
  { id: 4, name: 'Oluwaseun Adebayo', email: 'seun@email.com', bookings: 8, tier: 'Gold', joined: '2024-06-05' },
  { id: 5, name: 'Sarah Kimani', email: 'sarah@email.com', bookings: 2, tier: 'Silver', joined: '2025-04-18' },
]

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard')

  const stats = [
    { label: 'Total Bookings', value: '2,847', change: '+12.5%', up: true, icon: Calendar, color: '#3b82f6' },
    { label: 'Revenue Today', value: '$14,250', change: '+8.2%', up: true, icon: DollarSign, color: '#10b981' },
    { label: 'Active Users', value: '1,429', change: '+5.1%', up: true, icon: Users, color: '#d4af37' },
    { label: 'Pending Visas', value: '23', change: '-2.4%', up: false, icon: Headphones, color: '#f59e0b' },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed': return 'text-[#10b981] bg-[#10b981]/10'
      case 'Upcoming': return 'text-[#f59e0b] bg-[#f59e0b]/10'
      case 'Completed': return 'text-[#8a9bb8] bg-[#8a9bb8]/10'
      default: return 'text-[#ef4444] bg-[#ef4444]/10'
    }
  }

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Platinum': return 'text-[#a855f7] bg-[#a855f7]/10'
      case 'Gold': return 'text-[#d4af37] bg-[#d4af37]/10'
      default: return 'text-[#8a9bb8] bg-[#8a9bb8]/10'
    }
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <>
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
              {stats.map((stat, i) => (
                <ScrollReveal key={stat.label} delay={i * 50}>
                  <div className="glass-card rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
                        <stat.icon size={18} style={{ color: stat.color }} />
                      </div>
                      <span className={`flex items-center gap-0.5 text-xs font-medium ${stat.up ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>
                        {stat.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                        {stat.change}
                      </span>
                    </div>
                    <p className="font-mono text-xl font-bold text-[#f0f4fa]">{stat.value}</p>
                    <p className="text-xs text-[#8a9bb8]">{stat.label}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
              <ScrollReveal>
                <div className="glass-card rounded-2xl p-5">
                  <h3 className="font-heading text-sm text-[#f0f4fa] mb-4">Booking Volume (7 Days)</h3>
                  <ResponsiveContainer width="100%" height={240}>
                    <LineChart data={bookingData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(138,155,184,0.1)" />
                      <XAxis dataKey="day" stroke="#8a9bb8" fontSize={12} />
                      <YAxis stroke="#8a9bb8" fontSize={12} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#162544', border: '1px solid rgba(138,155,184,0.15)', borderRadius: '12px' }}
                        labelStyle={{ color: '#f0f4fa' }}
                      />
                      <Line type="monotone" dataKey="bookings" stroke="#d4af37" strokeWidth={2} dot={{ fill: '#d4af37', r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <div className="glass-card rounded-2xl p-5">
                  <h3 className="font-heading text-sm text-[#f0f4fa] mb-4">Revenue (Monthly)</h3>
                  <ResponsiveContainer width="100%" height={240}>
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(138,155,184,0.1)" />
                      <XAxis dataKey="month" stroke="#8a9bb8" fontSize={12} />
                      <YAxis stroke="#8a9bb8" fontSize={12} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#162544', border: '1px solid rgba(138,155,184,0.15)', borderRadius: '12px' }}
                        labelStyle={{ color: '#f0f4fa' }}
                        formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                      />
                      <Bar dataKey="revenue" fill="#d4af37" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </ScrollReveal>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <ScrollReveal>
                <div className="glass-card rounded-2xl p-5">
                  <h3 className="font-heading text-sm text-[#f0f4fa] mb-4">Top Destinations</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie data={destinationData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                        {destinationData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#162544', border: '1px solid rgba(138,155,184,0.15)', borderRadius: '12px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {destinationData.map(d => (
                      <span key={d.name} className="flex items-center gap-1 text-[10px] text-[#8a9bb8]">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                        {d.name} ({d.value}%)
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={100} className="lg:col-span-2">
                <div className="glass-card rounded-2xl p-5">
                  <h3 className="font-heading text-sm text-[#f0f4fa] mb-4">Recent Bookings</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left text-[10px] text-[#8a9bb8] uppercase tracking-wider">
                          <th className="pb-3 pr-4">ID</th>
                          <th className="pb-3 pr-4">Route</th>
                          <th className="pb-3 pr-4">Date</th>
                          <th className="pb-3 pr-4">Amount</th>
                          <th className="pb-3">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockBookings.slice(0, 4).map(b => (
                          <tr key={b.id} className="border-t border-[rgba(138,155,184,0.1)]">
                            <td className="py-3 pr-4 text-xs text-[#8a9bb8]">{b.id}</td>
                            <td className="py-3 pr-4 text-xs text-[#f0f4fa]">{b.route}</td>
                            <td className="py-3 pr-4 text-xs text-[#8a9bb8]">{b.date}</td>
                            <td className="py-3 pr-4 text-xs font-mono text-[#d4af37]">${b.amount}</td>
                            <td className="py-3">
                              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${getStatusColor(b.status)}`}>
                                {b.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </>
        )

      case 'bookings':
        return (
          <div className="glass-card rounded-2xl p-5">
            <h3 className="font-heading text-base text-[#f0f4fa] mb-4">All Bookings</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-[10px] text-[#8a9bb8] uppercase tracking-wider">
                    <th className="pb-3 pr-4">ID</th>
                    <th className="pb-3 pr-4">Type</th>
                    <th className="pb-3 pr-4">Route</th>
                    <th className="pb-3 pr-4">Date</th>
                    <th className="pb-3 pr-4">Amount</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mockBookings.map(b => (
                    <tr key={b.id} className="border-t border-[rgba(138,155,184,0.1)]">
                      <td className="py-3 pr-4 text-xs text-[#8a9bb8]">{b.id}</td>
                      <td className="py-3 pr-4 text-xs text-[#8a9bb8] capitalize">{b.type}</td>
                      <td className="py-3 pr-4 text-xs text-[#f0f4fa]">{b.route}</td>
                      <td className="py-3 pr-4 text-xs text-[#8a9bb8]">{b.date}</td>
                      <td className="py-3 pr-4 text-xs font-mono text-[#d4af37]">${b.amount}</td>
                      <td className="py-3">
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${getStatusColor(b.status)}`}>
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )

      case 'users':
        return (
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading text-base text-[#f0f4fa]">All Users</h3>
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a9bb8]" />
                <input type="text" placeholder="Search users..." className="h-9 pl-9 pr-4 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-lg text-sm text-[#f0f4fa] placeholder:text-[#8a9bb8]/50 input-gold" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-[10px] text-[#8a9bb8] uppercase tracking-wider">
                    <th className="pb-3 pr-4">User</th>
                    <th className="pb-3 pr-4">Email</th>
                    <th className="pb-3 pr-4">Bookings</th>
                    <th className="pb-3 pr-4">Tier</th>
                    <th className="pb-3 pr-4">Joined</th>
                    <th className="pb-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map(u => (
                    <tr key={u.id} className="border-t border-[rgba(138,155,184,0.1)]">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#d4af37] to-[#e8c957] flex items-center justify-center text-[#0c1d3d] text-xs font-bold">
                            {u.name[0]}
                          </div>
                          <span className="text-xs text-[#f0f4fa]">{u.name}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-xs text-[#8a9bb8]">{u.email}</td>
                      <td className="py-3 pr-4 text-xs text-[#f0f4fa]">{u.bookings}</td>
                      <td className="py-3 pr-4">
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${getTierColor(u.tier)}`}>
                          {u.tier}
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-xs text-[#8a9bb8]">{u.joined}</td>
                      <td className="py-3">
                        <div className="flex items-center gap-1">
                          <button className="p-1.5 text-[#8a9bb8] hover:text-[#3b82f6] transition-colors"><Eye size={14} /></button>
                          <button className="p-1.5 text-[#8a9bb8] hover:text-[#d4af37] transition-colors"><Edit size={14} /></button>
                          <button className="p-1.5 text-[#8a9bb8] hover:text-[#ef4444] transition-colors"><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )

      default:
        return (
          <div className="glass-card rounded-2xl p-10 text-center">
            <h3 className="font-heading text-lg text-[#f0f4fa] mb-2">Coming Soon</h3>
            <p className="text-sm text-[#8a9bb8]">This section is under development.</p>
          </div>
        )
    }
  }

  return (
    <div className="min-h-[100dvh] bg-[#040d21] pt-14">
      <div className="container-ef py-6">
        <div className="flex flex-col lg:flex-row gap-5">
          {/* Sidebar */}
          <div className="lg:w-56 shrink-0">
            <div className="glass-card rounded-2xl p-2">
              <div className="px-3 py-3 mb-2 border-b border-[rgba(138,155,184,0.1)]">
                <p className="text-sm font-semibold text-[#f0f4fa]">Admin Panel</p>
                <p className="text-xs text-[#8a9bb8]">Eagle's Flight</p>
              </div>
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
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <ScrollReveal>
              <div className="mb-6">
                <h1 className="font-heading text-xl text-[#f0f4fa] mb-1 capitalize">{activeTab}</h1>
                <p className="text-sm text-[#8a9bb8]">Manage your {activeTab} and monitor performance.</p>
              </div>
            </ScrollReveal>
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminPage
