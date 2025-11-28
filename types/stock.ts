// Stock-related TypeScript types

export interface Stock {
  ticker: string
  companyName: string
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: number
  sector: string
  industry?: string
  sparklineData?: number[] // 14-day price history for mini chart
}

export interface StockDetails extends Stock {
  // Price metrics
  previousClose: number
  open: number
  dayLow: number
  dayHigh: number
  fiftyTwoWeekLow: number
  fiftyTwoWeekHigh: number

  // Fundamental metrics
  peRatio: number | null
  eps: number | null
  dividendYield: number | null
  beta: number | null
  sharesOutstanding: number | null

  // Company info
  description: string
  ceo?: string
  headquarters?: string
  website?: string
  employees?: number
  founded?: string
}

export interface StockQuote {
  ticker: string
  price: number
  change: number
  changePercent: number
  volume: number
  previousClose: number
  open: number
  dayLow: number
  dayHigh: number
  timestamp: number
}

export interface StockNews {
  id: string
  title: string
  publisher: string
  link: string
  publishedAt: Date
  thumbnail?: string
  summary?: string
}

export interface PerformanceMetrics {
  oneDay: number
  fiveDay: number
  oneMonth: number
  threeMonth: number
  sixMonth: number
  oneYear: number
  threeYear?: number
  fiveYear?: number
}

export type TimeRange = '1D' | '5D' | '1M' | '3M' | '6M' | '1Y' | '3Y' | '5Y'
export type Sector =
  | 'Technology'
  | 'Healthcare'
  | 'Financial Services'
  | 'Consumer Cyclical'
  | 'Industrials'
  | 'Communication Services'
  | 'Consumer Defensive'
  | 'Energy'
  | 'Basic Materials'
  | 'Real Estate'
  | 'Utilities'
  | 'All'

export type SortOption = 'changePercent' | 'price' | 'volume' | 'marketCap'
export type SortDirection = 'asc' | 'desc'
