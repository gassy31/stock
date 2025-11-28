'use client'

import { useStocks } from '@/hooks/useStocks'
import { StockRow } from './StockRow'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'

export function StockTable() {
  const { data, isLoading, isError, error } = useStocks({
    limit: 50,
    period: '1D',
    sortBy: 'changePercent',
  })

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center rounded-lg border border-gray-200 bg-white">
        <div className="text-center">
          <LoadingSpinner size="lg" className="mb-4" />
          <p className="text-gray-600">Loading top performing stocks...</p>
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-8 text-center">
        <h3 className="mb-2 text-lg font-semibold text-red-900">
          Failed to Load Stocks
        </h3>
        <p className="text-red-700">
          {error instanceof Error ? error.message : 'An error occurred'}
        </p>
        <p className="mt-2 text-sm text-red-600">
          This may be due to Yahoo Finance API connectivity. Please check your network connection.
        </p>
      </div>
    )
  }

  if (!data || data.stocks.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
        <p className="text-gray-600">No stocks found</p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      {/* Table Header */}
      <div className="grid grid-cols-7 gap-4 border-b border-gray-300 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700">
        <div className="col-span-2">Stock</div>
        <div>Price</div>
        <div>Change</div>
        <div>Volume</div>
        <div>Market Cap</div>
        <div>Sector</div>
      </div>

      {/* Table Body */}
      <div className="divide-y divide-gray-200">
        {data.stocks.map((stock) => (
          <StockRow key={stock.ticker} stock={stock} />
        ))}
      </div>

      {/* Footer */}
      <div className="border-t border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-600">
        Showing {data.stocks.length} stocks · Updated{' '}
        {new Date(data.timestamp || Date.now()).toLocaleTimeString()}
      </div>
    </div>
  )
}
