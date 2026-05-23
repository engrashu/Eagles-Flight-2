import { useCountdown } from '../hooks/useCountdown'

interface CountdownTimerProps {
  targetDate: string
  className?: string
}

const CountdownUnit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="font-mono text-2xl md:text-3xl font-bold text-white tabular-nums">
      {String(value).padStart(2, '0')}
    </div>
    <span className="text-[10px] text-[#8a9bb8] uppercase tracking-wider mt-1">{label}</span>
  </div>
)

const CountdownTimer = ({ targetDate, className = '' }: CountdownTimerProps) => {
  const { days, hours, minutes, seconds, isExpired } = useCountdown(targetDate)

  if (isExpired) {
    return <div className={`font-mono text-xl text-[#d4af37] ${className}`}>Offer Expired</div>
  }

  return (
    <div className={`flex items-center gap-3 md:gap-4 ${className}`}>
      <CountdownUnit value={days} label="Days" />
      <span className="text-xl text-[#8a9bb8] pb-4">:</span>
      <CountdownUnit value={hours} label="Hrs" />
      <span className="text-xl text-[#8a9bb8] pb-4">:</span>
      <CountdownUnit value={minutes} label="Min" />
      <span className="text-xl text-[#8a9bb8] pb-4">:</span>
      <CountdownUnit value={seconds} label="Sec" />
    </div>
  )
}

export default CountdownTimer
