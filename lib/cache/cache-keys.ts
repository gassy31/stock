// Cache key constants and generators

import { TimeRange, Sector, SortOption } from '@/types/stock'

// Cache TTL values (in milliseconds)
export const CACHE_TTL = {
  TOP_STOCKS: 2 * 60 * 1000, // 2 minutes
  STOCK_QUOTE: 30 * 1000, // 30 seconds
  STOCK_DETAILS: 5 * 60 * 1000, // 5 minutes
  CHART_DATA: 15 * 60 * 1000, // 15 minutes
  NEWS: 5 * 60 * 1000, // 5 minutes
  SEARCH: 5 * 60 * 1000, // 5 minutes
  COMPANY_PROFILE: 60 * 60 * 1000, // 1 hour
} as const

/**
 * Generate cache keys for different data types
 */
export const CACHE_KEYS = {
  /**
   * Top stocks list with filters
   */
  TOP_STOCKS: (
    period: TimeRange = '1D',
    sector: Sector = 'All',
    sortBy: SortOption = 'changePercent'
  ): string => {
    return `top_stocks_${period}_${sector}_${sortBy}`
  },

  /**
   * Real-time stock quote
   */
  STOCK_QUOTE: (ticker: string): string => {
    return `quote_${ticker.toUpperCase()}`
  },

  /**
   * Detailed stock information
   */
  STOCK_DETAILS: (ticker: string): string => {
    return `details_${ticker.toUpperCase()}`
  },

  /**
   * Historical chart data
   */
  CHART_DATA: (ticker: string, range: TimeRange): string => {
    return `chart_${ticker.toUpperCase()}_${range}`
  },

  /**
   * Stock news articles
   */
  NEWS: (ticker: string): string => {
    return `news_${ticker.toUpperCase()}`
  },

  /**
   * Search results
   */
  SEARCH: (query: string): string => {
    return `search_${query.toLowerCase().trim()}`
  },

  /**
   * Company profile information
   */
  COMPANY_PROFILE: (ticker: string): string => {
    return `profile_${ticker.toUpperCase()}`
  },
} as const
