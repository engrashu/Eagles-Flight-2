import type { LucideIcon } from 'lucide-react'

interface FeatureCardProps {
  icon: LucideIcon
  iconColor: string
  title: string
  description: string
}

const FeatureCard = ({ icon: Icon, iconColor, title, description }: FeatureCardProps) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-300">
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${iconColor}15` }}>
        <Icon size={24} style={{ color: iconColor }} />
      </div>
      <h3 className="font-heading text-base font-semibold text-[#0c1d3d] mb-2">{title}</h3>
      <p className="text-sm text-[#8a9bb8] leading-relaxed">{description}</p>
    </div>
  )
}

export default FeatureCard
