import { Link } from 'react-router-dom'

interface DestinationCardProps {
  image: string
  city: string
  country: string
  price: string
  href?: string
}

const DestinationCard = ({ image, city, country, price, href = '/flights' }: DestinationCardProps) => {
  return (
    <Link
      to={href}
      className="group relative block aspect-[3/4] rounded-3xl overflow-hidden"
    >
      <img
        src={image}
        alt={`${city}, ${country}`}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#040d21]/90 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3 className="font-heading text-lg font-semibold text-white mb-0.5">{city}</h3>
        <p className="text-sm text-[#8a9bb8] mb-2">{country}</p>
        <p className="font-mono text-sm text-[#d4af37]">From {price}</p>
      </div>
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#d4af37]/30 rounded-3xl transition-colors duration-300" />
    </Link>
  )
}

export default DestinationCard
