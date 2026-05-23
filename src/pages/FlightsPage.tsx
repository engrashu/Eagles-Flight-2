import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { mockFlights } from '../data/mockData'
import ScrollReveal from '../components/ScrollReveal'
import { Plane, Filter, ChevronDown, Sparkles, Star, Luggage, Wifi, Utensils } from 'lucide-react'

const featureIcons: Record<string, React.ReactNode> = {
  'Meal': <Utensils size={12} />,
  'Entertainment': <Star size={12} />,
  'WiFi': <Wifi size={12} />,
  'Lie-flat seat': <Star size={12} />,
  'Lounge': <Star size={12} />,
  'Priority': <Star size={12} />,
}

const airlineColors: Record<string, string> = {
  'Qatar Airways': '#5c0d34',
  'Emirates': '#c8102e',
  'British Airways': '#075aaa',
  'Turkish Airlines': '#c70b1e',
  'Ethiopian Airlines': '#0b3d91',
  'KLM': '#00a1e4',
}

const FlightsPage = () => {
  const [searchParams] = useSearchParams()
  const [sortBy, setSortBy] = useState('best')
  const [selectedStops, setSelectedStops] = useState<string[]>([])
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([])
  const [selectedFlight, setSelectedFlight] = useState<string | null>(null)
  const [showFilters, setShowFilters] = useState(false)

  const fromParam = searchParams.get('from') || ''
  const toParam = searchParams.get('to') || ''

  const airlines = useMemo(() => [...new Set(mockFlights.map(f => f.airline))], [])

  const filteredFlights = useMemo(() => {
    let result = [...mockFlights]

    if (selectedStops.length > 0) {
      result = result.filter(f => {
        if (selectedStops.includes('nonstop')) return f.stops === 0
        if (selectedStops.includes('1stop')) return f.stops === 1
        if (selectedStops.includes('2plus')) return f.stops >= 2
        return true
      })
    }

    if (selectedAirlines.length > 0) {
      result = result.filter(f => selectedAirlines.includes(f.airline))
    }

    if (sortBy === 'cheapest') result.sort((a, b) => a.price - b.price)
    else if (sortBy === 'fastest') result.sort((a, b) => {
      const durA = parseInt(a.duration)
      const durB = parseInt(b.duration)
      return durA - durB
    })

    return result
  }, [selectedStops, selectedAirlines, sortBy])

  const toggleStops = (stop: string) => {
    setSelectedStops(prev => prev.includes(stop) ? prev.filter(s => s !== stop) : [...prev, stop])
  }

  const toggleAirline = (airline: string) => {
    setSelectedAirlines(prev => prev.includes(airline) ? prev.filter(a => a !== airline) : [...prev, airline])
  }

  return (
    <div className="min-h-[100dvh] bg-[#040d21] pt-14">
      {/* Search Header */}
      <div className="bg-[#0c1d3d] border-b border-[rgba(138,155,184,0.15)]">
        <div className="container-ef py-4">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="font-heading text-xl md:text-2xl text-[#f0f4fa]">
              {fromParam && toParam ? `${fromParam} to ${toParam}` : 'Flight Search'}
            </h1>
          </div>
          <p className="text-sm text-[#8a9bb8]">{filteredFlights.length} flights found</p>
        </div>
      </div>

      <div className="container-ef py-6">
        <div className="flex flex-col lg:flex-row gap-5">
          {/* Filters Sidebar */}
          <div className="lg:w-64 shrink-0">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden w-full flex items-center justify-between px-4 py-3 glass-card rounded-xl text-sm text-[#f0f4fa] mb-3"
            >
              <span className="flex items-center gap-2"><Filter size={16} /> Filters</span>
              <ChevronDown size={16} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            <div className={`${showFilters ? 'block' : 'hidden'} lg:block space-y-4`}>
              {/* Stops */}
              <div className="glass-card rounded-xl p-4">
                <h3 className="text-sm font-semibold text-[#f0f4fa] mb-3">Stops</h3>
                <div className="space-y-2">
                  {[
                    { key: 'nonstop', label: 'Nonstop', count: 1 },
                    { key: '1stop', label: '1 Stop', count: 4 },
                    { key: '2plus', label: '2+ Stops', count: 0 },
                  ].map(stop => (
                    <label key={stop.key} className="flex items-center gap-2.5 cursor-pointer group">
                      <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                        selectedStops.includes(stop.key) ? 'bg-[#d4af37] border-[#d4af37]' : 'border-[rgba(138,155,184,0.3)] group-hover:border-[#d4af37]'
                      }`}>
                        {selectedStops.includes(stop.key) && <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5L4 7L8 3" stroke="#0c1d3d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                      </div>
                      <input type="checkbox" className="sr-only" checked={selectedStops.includes(stop.key)} onChange={() => toggleStops(stop.key)} />
                      <span className="text-sm text-[#8a9bb8] flex-1">{stop.label}</span>
                      <span className="text-xs text-[#8a9bb8]/60">{stop.count}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Airlines */}
              <div className="glass-card rounded-xl p-4">
                <h3 className="text-sm font-semibold text-[#f0f4fa] mb-3">Airlines</h3>
                <div className="space-y-2">
                  {airlines.map(airline => (
                    <label key={airline} className="flex items-center gap-2.5 cursor-pointer group">
                      <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                        selectedAirlines.includes(airline) ? 'bg-[#d4af37] border-[#d4af37]' : 'border-[rgba(138,155,184,0.3)] group-hover:border-[#d4af37]'
                      }`}>
                        {selectedAirlines.includes(airline) && <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5L4 7L8 3" stroke="#0c1d3d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                      </div>
                      <input type="checkbox" className="sr-only" checked={selectedAirlines.includes(airline)} onChange={() => toggleAirline(airline)} />
                      <span className="text-sm text-[#8a9bb8]">{airline}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear */}
              <button
                onClick={() => { setSelectedStops([]); setSelectedAirlines([]) }}
                className="text-sm text-[#d4af37] hover:text-[#e8c957] transition-colors"
              >
                Clear all filters
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="flex-1">
            {/* Sort Bar */}
            <div className="glass-card rounded-xl px-4 py-3 flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-[#d4af37]" />
                <span className="text-xs text-[#8a9bb8]">AI Pick: Recommended for you</span>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#162544] border border-[rgba(138,155,184,0.15)] rounded-lg px-3 py-1.5 text-xs text-[#f0f4fa]"
              >
                <option value="best">Best</option>
                <option value="cheapest">Cheapest</option>
                <option value="fastest">Fastest</option>
              </select>
            </div>

            {/* Flight Cards */}
            <div className="space-y-3">
              {filteredFlights.map((flight, i) => (
                <ScrollReveal key={flight.id} delay={i * 50}>
                  <div
                    className={`glass-card rounded-xl p-4 md:p-5 transition-all duration-200 cursor-pointer ${
                      selectedFlight === flight.id ? 'border-[#d4af37]/50 shadow-gold-glow' : 'hover:border-[rgba(138,155,184,0.3)]'
                    }`}
                    onClick={() => setSelectedFlight(selectedFlight === flight.id ? null : flight.id)}
                  >
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      {/* Airline */}
                      <div className="flex items-center gap-3 md:w-36 shrink-0">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                          style={{ backgroundColor: airlineColors[flight.airline] || '#3b82f6' }}
                        >
                          {flight.airlineCode}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#f0f4fa]">{flight.airline}</p>
                          <p className="text-xs text-[#8a9bb8]">{flight.class}</p>
                        </div>
                      </div>

                      {/* Flight Details */}
                      <div className="flex-1 flex items-center gap-4">
                        <div className="text-center">
                          <p className="font-mono text-lg text-[#f0f4fa]">{flight.departureTime}</p>
                          <p className="text-xs text-[#8a9bb8]">{flight.fromCode}</p>
                        </div>
                        <div className="flex-1 flex flex-col items-center">
                          <div className="flex items-center gap-2 w-full">
                            <div className="h-px flex-1 bg-[rgba(138,155,184,0.3)]" />
                            <Plane size={14} className="text-[#8a9bb8] shrink-0" />
                            <div className="h-px flex-1 bg-[rgba(138,155,184,0.3)]" />
                          </div>
                          <p className="text-xs text-[#8a9bb8] mt-1">{flight.duration}</p>
                          {flight.stops > 0 && (
                            <p className="text-[10px] text-[#f59e0b]">{flight.stops} stop ({flight.stopCity})</p>
                          )}
                          {flight.stops === 0 && <p className="text-[10px] text-[#10b981]">Nonstop</p>}
                        </div>
                        <div className="text-center">
                          <p className="font-mono text-lg text-[#f0f4fa]">{flight.arrivalTime}</p>
                          <p className="text-xs text-[#8a9bb8]">{flight.toCode}</p>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="flex md:flex-col items-center md:items-end gap-2 md:w-28 shrink-0">
                        <div className="text-right">
                          <p className="font-mono text-xl font-bold text-[#d4af37]">${flight.price}</p>
                          <p className="text-[10px] text-[#8a9bb8]">per person</p>
                        </div>
                        <button className="h-9 px-5 btn-gold rounded-lg text-xs font-semibold">Select</button>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {selectedFlight === flight.id && (
                      <div className="mt-4 pt-4 border-t border-[rgba(138,155,184,0.15)]">
                        <p className="text-xs font-semibold text-[#8a9bb8] uppercase tracking-wider mb-3">Included Features</p>
                        <div className="flex flex-wrap gap-2">
                          {flight.features.map(f => (
                            <span key={f} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 rounded-lg text-xs text-[#8a9bb8]">
                              {featureIcons[f] || <Luggage size={12} />}
                              {f}
                            </span>
                          ))}
                        </div>
                        <div className="mt-4 flex gap-3">
                          <button className="h-10 px-6 btn-gold rounded-lg text-xs font-semibold">Book Now</button>
                          <button className="h-10 px-6 btn-outline rounded-lg text-xs font-semibold">Save for Later</button>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FlightsPage
