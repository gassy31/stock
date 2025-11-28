import { StockTable } from '@/components/dashboard/StockTable'

export default function Home() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">
          Top Performing Stocks
        </h1>
        <p className="text-gray-600">
          Real-time data and analytics for the best-performing U.S. stocks
        </p>
      </div>

      {/* Stock Table */}
      <StockTable />
    </div>
  )
}
