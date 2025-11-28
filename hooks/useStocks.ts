'use client'

import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { Stock, TimeRange, Sector, SortOption } from '@/types/stock'

interface UseStocksOptions {
  limit?: number
  period?: TimeRange
  sector?: Sector
  sortBy?: SortOption
}

interface StocksResponse {
  success: boolean
  data: {
    stocks: Stock[]
    total: number
    period: TimeRange
    sector: Sector
    sortBy: SortOption
  }
  timestamp: number
  cached?: boolean
}

export function useStocks(options: UseStocksOptions = {}) {
  const {
    limit = 50,
    period = '1D',
    sector = 'All',
    sortBy = 'changePercent',
  } = options

  return useQuery({
    queryKey: ['stocks', 'top', { limit, period, sector, sortBy }],
    queryFn: async () => {
      const params = new URLSearchParams({
        limit: limit.toString(),
        period,
        sector,
        sortBy,
      })

      const { data } = await axios.get<StocksResponse>(
        `/api/stocks/top?${params}`
      )

      if (!data.success) {
        throw new Error('Failed to fetch stocks')
      }

      return data.data
    },
    staleTime: 30000, // 30 seconds
    refetchInterval: 60000, // Refetch every minute
    retry: 2,
  })
}
