// API request and response types

import { Stock, StockDetails, StockQuote, StockNews, TimeRange, Sector, SortOption, SortDirection } from './stock'

// API Request types
export interface GetTopStocksRequest {
  limit?: number
  period?: TimeRange
  sector?: Sector
  sortBy?: SortOption
  sortDirection?: SortDirection
  offset?: number
}

export interface GetStockChartRequest {
  ticker: string
  range: TimeRange
  interval?: string
}

export interface SearchStocksRequest {
  query: string
  limit?: number
}

// API Response types
export interface ApiResponse<T> {
  data: T
  success: boolean
  timestamp: number
  cached?: boolean
}

export interface ApiError {
  success: false
  error: string
  message: string
  timestamp: number
}

export interface GetTopStocksResponse {
  stocks: Stock[]
  total: number
  period: TimeRange
  sector: Sector
  timestamp: number
}

export interface GetStockDetailsResponse {
  stock: StockDetails
  timestamp: number
}

export interface GetStockQuoteResponse {
  quote: StockQuote
  timestamp: number
}

export interface GetStockNewsResponse {
  news: StockNews[]
  ticker: string
  timestamp: number
}

export interface SearchStocksResponse {
  results: Array<{
    ticker: string
    name: string
    exchange: string
    type: string
  }>
  query: string
  timestamp: number
}

// Helper type for NextJS API routes
export type ApiHandler<T = any> = (
  request: Request,
  context?: any
) => Promise<Response>
