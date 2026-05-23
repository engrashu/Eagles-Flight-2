import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plane, Hotel, FileText, Briefcase, ArrowRightLeft, Calendar, Users, Tag, Search } from 'lucide-react'

const tabs = [
  { id: 'flights', label: 'Flights', icon: Plane },
  { id: 'hotels', label: 'Hotels', icon: Hotel },
  { id: 'visa', label: 'Visa', icon: FileText },
  { id: 'packages', label: 'Packages', icon: Briefcase },
]

const tripTypes = ['One-way', 'Round-trip', 'Multi-city']

const FlightSearchForm = () => {
  const [activeTab, setActiveTab] = useState('flights')
  const [tripType, setTripType] = useState('Round-trip')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [departDate, setDepartDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [passengers, setPassengers] = useState('1 Passenger, Economy')
  const [promoCode, setPromoCode] = useState('')
  const [showPromo, setShowPromo] = useState(false)
  const navigate = useNavigate()

  const handleSearch = () => {
    if (activeTab === 'flights') {
      const params = new URLSearchParams()
      if (from) params.set('from', from)
      if (to) params.set('to', to)
      if (departDate) params.set('depart', departDate)
      if (returnDate) params.set('return', returnDate)
      navigate(`/flights?${params.toString()}`)
    } else if (activeTab === 'hotels') {
      navigate('/hotels')
    } else if (activeTab === 'visa') {
      navigate('/visa')
    } else {
      navigate('/deals')
    }
  }

  const swapLocations = () => {
    setFrom(to)
    setTo(from)
  }

  return (
    <div className="w-full max-w-[1100px] mx-auto">
      {/* Tabs */}
      <div className="flex items-center gap-2 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-[#d4af37] text-[#0c1d3d]'
                : 'bg-white/10 text-[#8a9bb8] hover:bg-white/15 hover:text-[#f0f4fa]'
            }`}
          >
            <tab.icon size={14} />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Form Panel */}
      <div className="glass-card rounded-3xl p-5 md:p-7">
        {activeTab === 'flights' && (
          <>
            {/* Trip Type */}
            <div className="flex items-center gap-2 mb-4">
              {tripTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setTripType(type)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                    tripType === type
                      ? 'bg-white/15 text-[#f0f4fa]'
                      : 'text-[#8a9bb8] hover:text-[#f0f4fa]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Input Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
              {/* From */}
              <div className="lg:col-span-3 relative">
                <label className="block text-[10px] text-[#8a9bb8] uppercase tracking-wider mb-1.5">From</label>
                <input
                  type="text"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="City or Airport"
                  className="w-full h-12 px-4 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-xl text-[#f0f4fa] text-sm placeholder:text-[#8a9bb8]/50 input-gold"
                />
              </div>

              {/* Swap */}
              <div className="hidden lg:flex lg:col-span-1 items-end justify-center pb-3">
                <button onClick={swapLocations} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#8a9bb8] hover:text-[#d4af37] hover:bg-white/15 transition-all">
                  <ArrowRightLeft size={14} />
                </button>
              </div>

              {/* To */}
              <div className="lg:col-span-3">
                <label className="block text-[10px] text-[#8a9bb8] uppercase tracking-wider mb-1.5">To</label>
                <input
                  type="text"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="City or Airport"
                  className="w-full h-12 px-4 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-xl text-[#f0f4fa] text-sm placeholder:text-[#8a9bb8]/50 input-gold"
                />
              </div>

              {/* Departure */}
              <div className="lg:col-span-2">
                <label className="block text-[10px] text-[#8a9bb8] uppercase tracking-wider mb-1.5">Departure</label>
                <div className="relative">
                  <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a9bb8]" />
                  <input
                    type="date"
                    value={departDate}
                    onChange={(e) => setDepartDate(e.target.value)}
                    className="w-full h-12 pl-9 pr-3 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-xl text-[#f0f4fa] text-sm input-gold"
                  />
                </div>
              </div>

              {/* Return */}
              {tripType !== 'One-way' && (
                <div className="lg:col-span-2">
                  <label className="block text-[10px] text-[#8a9bb8] uppercase tracking-wider mb-1.5">Return</label>
                  <div className="relative">
                    <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a9bb8]" />
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full h-12 pl-9 pr-3 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-xl text-[#f0f4fa] text-sm input-gold"
                    />
                  </div>
                </div>
              )}

              {/* Passengers */}
              <div className="lg:col-span-3">
                <label className="block text-[10px] text-[#8a9bb8] uppercase tracking-wider mb-1.5">Passengers / Class</label>
                <div className="relative">
                  <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a9bb8]" />
                  <select
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                    className="w-full h-12 pl-9 pr-3 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-xl text-[#f0f4fa] text-sm appearance-none input-gold"
                  >
                    <option>1 Passenger, Economy</option>
                    <option>2 Passengers, Economy</option>
                    <option>1 Passenger, Business</option>
                    <option>1 Passenger, First</option>
                  </select>
                </div>
              </div>

              {/* Search Button */}
              <div className="lg:col-span-3 flex items-end">
                <button
                  onClick={handleSearch}
                  className="w-full h-12 btn-gold rounded-xl flex items-center justify-center gap-2 text-sm font-semibold"
                >
                  <Search size={16} />
                  Find Flights
                </button>
              </div>
            </div>

            {/* Promo Code */}
            <div className="mt-3">
              <button
                onClick={() => setShowPromo(!showPromo)}
                className="flex items-center gap-1.5 text-xs text-[#8a9bb8] hover:text-[#d4af37] transition-colors"
              >
                <Tag size={12} />
                {showPromo ? 'Hide' : 'Add'} promo code
              </button>
              {showPromo && (
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter promo code"
                  className="mt-2 w-full sm:w-64 h-10 px-4 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-lg text-[#f0f4fa] text-sm placeholder:text-[#8a9bb8]/50 input-gold"
                />
              )}
            </div>
          </>
        )}

        {activeTab === 'hotels' && (
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[10px] text-[#8a9bb8] uppercase tracking-wider mb-1.5">Destination</label>
              <input type="text" placeholder="City or Hotel name" className="w-full h-12 px-4 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-xl text-[#f0f4fa] text-sm placeholder:text-[#8a9bb8]/50 input-gold" />
            </div>
            <div>
              <label className="block text-[10px] text-[#8a9bb8] uppercase tracking-wider mb-1.5">Check-in</label>
              <input type="date" className="w-full h-12 px-3 bg-white/5 border border-[rgba(138,155,184,0.15)] rounded-xl text-[#f0f4fa] text-sm input-gold" />
            </div>
            <div className="flex items-end">
              <button onClick={handleSearch} className="w-full h-12 btn-gold rounded-xl flex items-center justify-center gap-2 text-sm font-semibold">
                <Search size={16} /> Search Hotels
              </button>
            </div>
          </div>
        )}

        {(activeTab === 'visa' || activeTab === 'packages') && (
          <div className="text-center py-8">
            <p className="text-[#8a9bb8] mb-4">
              {activeTab === 'visa' ? 'Get expert visa assistance for your next trip.' : 'Explore our exclusive travel packages.'}
            </p>
            <button onClick={handleSearch} className="h-12 px-8 btn-gold rounded-xl text-sm font-semibold">
              {activeTab === 'visa' ? 'Start Visa Application' : 'Browse Packages'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default FlightSearchForm
