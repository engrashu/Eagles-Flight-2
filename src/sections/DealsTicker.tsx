const deals = [
  'Flash Sale: 40% off Dubai flights',
  'Student Deal: London from $299',
  'Hajj Package 2026: Early bird 25% off',
  'Business Class: Buy 1 Get 1 Free',
  'Family Special: Kids fly free to Bali',
  'African Routes: Lagos to London from $450',
  'Pilgrim Offer: Umrah package from $1,299',
  'Summer Sale: Maldives honeymoon package',
]

const DealsTicker = () => {
  const items = [...deals, ...deals] // Duplicate for seamless loop

  return (
    <div className="sticky top-14 z-40 bg-[#f59e0b] h-10 overflow-hidden flex items-center">
      <div className="marquee-track">
        {items.map((deal, i) => (
          <span key={i} className="inline-flex items-center px-8 text-xs font-semibold text-[#0c1d3d] whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0c1d3d] mr-3" />
            {deal}
          </span>
        ))}
      </div>
    </div>
  )
}

export default DealsTicker
