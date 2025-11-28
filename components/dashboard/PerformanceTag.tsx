import { formatPercent, getChangeColor } from '@/lib/utils/format'
import { cn } from '@/lib/utils/cn'

interface PerformanceTagProps {
  change: number
  changePercent: number
  showChange?: boolean
  className?: string
}

export function PerformanceTag({
  change,
  changePercent,
  showChange = false,
  className,
}: PerformanceTagProps) {
  const isPositive = changePercent >= 0
  const isNeutral = changePercent === 0

  return (
    <div
      className={cn(
        'flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium',
        {
          'bg-positive/10 text-positive': isPositive && !isNeutral,
          'bg-negative/10 text-negative': !isPositive,
          'bg-gray-100 text-gray-600': isNeutral,
        },
        className
      )}
    >
      <span className={getChangeColor(changePercent)}>
        {formatPercent(changePercent)}
      </span>
      {showChange && (
        <span className="text-xs opacity-75">
          ({isPositive ? '+' : ''}${Math.abs(change).toFixed(2)})
        </span>
      )}
    </div>
  )
}
