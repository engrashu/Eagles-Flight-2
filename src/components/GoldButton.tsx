import { Link } from 'react-router-dom'
import { cn } from '../lib/utils'

interface GoldButtonProps {
  children: React.ReactNode
  to?: string
  onClick?: () => void
  className?: string
  variant?: 'gold' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

const GoldButton = ({ children, to, onClick, className, variant = 'gold', size = 'md', fullWidth = false }: GoldButtonProps) => {
  const baseClasses = cn(
    'inline-flex items-center justify-center font-semibold transition-all duration-200 rounded-md',
    {
      'btn-gold': variant === 'gold',
      'btn-outline': variant === 'outline',
      'px-3 py-1.5 text-xs': size === 'sm',
      'px-5 py-2.5 text-sm': size === 'md',
      'px-8 py-3.5 text-base': size === 'lg',
      'w-full': fullWidth,
    },
    className
  )

  if (to) {
    return (
      <Link to={to} className={baseClasses}>
        {children}
      </Link>
    )
  }

  return (
    <button onClick={onClick} className={baseClasses}>
      {children}
    </button>
  )
}

export default GoldButton
