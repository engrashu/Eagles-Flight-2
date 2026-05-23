import ScrollReveal from '../components/ScrollReveal'

const airlines = [
  { name: 'Qatar Airways', color: '#5c0d34' },
  { name: 'Emirates', color: '#c8102e' },
  { name: 'Ethiopian', color: '#0b3d91' },
  { name: 'Turkish', color: '#c70b1e' },
  { name: 'KLM', color: '#00a1e4' },
  { name: 'British Airways', color: '#075aaa' },
  { name: 'Kenya Airways', color: '#e31937' },
  { name: 'South African', color: '#002d72' },
]

const PartnerAirlinesSection = () => {
  return (
    <section className="bg-[#0c1d3d] py-14">
      <div className="container-ef">
        <ScrollReveal>
          <p className="text-center text-sm text-[#8a9bb8] mb-8">Trusted by Leading Airlines Worldwide</p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="flex items-center justify-center flex-wrap gap-6 md:gap-10">
            {airlines.map((airline) => (
              <div
                key={airline.name}
                className="group flex items-center gap-2 px-4 py-2 rounded-lg opacity-50 hover:opacity-100 transition-all duration-300 cursor-default"
              >
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-[8px] font-bold text-white" style={{ backgroundColor: airline.color }}>
                  {airline.name[0]}
                </div>
                <span className="text-xs font-medium text-[#8a9bb8] group-hover:text-[#f0f4fa] transition-colors">
                  {airline.name}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default PartnerAirlinesSection
