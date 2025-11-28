'use client'

import Link from 'next/link'
import { Stock } from '@/types/stock'
import { formatCurrency, formatVolume, formatMarketCap } from '@/lib/utils/format'
import { Badge } from '@/components/common/Badge'
import { PerformanceTag } from './PerformanceTag'

interface StockRowProps {
  stock: Stock
}

export function StockRow({ stock }: StockRowProps) {
  return (
    <Link
      href={`/stock/${stock.ticker}`}
      className="grid grid-cols-7 gap-4 border-b border-gray-200 px-4 py-3 transition-colors hover:bg-gray-50"
    >
      {/* Ticker & Company Name */}
      <div className="col-span-2 flex flex-col">
        <span className="font-semibold text-gray-900">{stock.ticker}</span>
        <span className="text-sm text-gray-500 truncate">{stock.companyName}</span>
      </div>

      {/* Price */}
      <div className="flex items-center">
        <span className="font-medium text-gray-900">
          {formatCurrency(stock.price)}
        </span>
      </div>

      {/* Change */}
      <div className="flex items-center">
        <PerformanceTag
          change={stock.change}
          changePercent={stock.changePercent}
        />
      </div>

      {/* Volume */}
      <div className="flex items-center">
        <span className="text-sm text-gray-600">{formatVolume(stock.volume)}</span>
      </div>

      {/* Market Cap */}
      <div className="flex items-center">
        <span className="text-sm text-gray-600">
          {formatMarketCap(stock.marketCap)}
        </span>
      </div>

      {/* Sector */}
      <div className="flex items-center">
        <Badge variant="secondary">{stock.sector}</Badge>
      </div>
    </Link>
  )
}
