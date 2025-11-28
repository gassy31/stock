// Yahoo Finance API client wrapper

import yahooFinance2 from 'yahoo-finance2'
import { TimeRange } from '@/types/stock'
import { YahooQuoteResponse, YahooChartResponse, YahooSearchResult } from './types'

// Initialize Yahoo Finance client with validation disabled
// This is necessary because Yahoo's API sometimes returns incomplete data
// and the strict validation would cause errors for valid symbols like BRK.B
const yahooFinance = new yahooFinance2({
  validation: false,
  suppressNotices: ['yahooSurvey'],
})

/**
 * Get quote data for a single stock
 */
export async function getQuote(ticker: string): Promise<YahooQuoteResponse> {
  try {
    const quote = await yahooFinance.quote(ticker, {}, { validateResult: false })
    return quote as YahooQuoteResponse
  } catch (error) {
    console.error(`Error fetching quote for ${ticker}:`, error)
    throw new Error(`Failed to fetch quote for ${ticker}`)
  }
}

/**
 * Get quotes for multiple stocks
 */
export async function getQuotes(tickers: string[]): Promise<YahooQuoteResponse[]> {
  try {
    const quotes = await yahooFinance.quote(tickers, {}, { validateResult: false })
    return (Array.isArray(quotes) ? quotes : [quotes]) as YahooQuoteResponse[]
  } catch (error) {
    console.error('Error fetching quotes:', error)
    throw new Error('Failed to fetch quotes')
  }
}

/**
 * Get historical chart data
 */
export async function getChartData(
  ticker: string,
  range: TimeRange
): Promise<YahooChartResponse> {
  try {
    // Convert our TimeRange to yahoo-finance2 period
    const periodMap: Record<TimeRange, string> = {
      '1D': '1d',
      '5D': '5d',
      '1M': '1mo',
      '3M': '3mo',
      '6M': '6mo',
      '1Y': '1y',
      '3Y': '3y',
      '5Y': '5y',
    }

    const intervalMap: Record<TimeRange, string> = {
      '1D': '5m',
      '5D': '15m',
      '1M': '1d',
      '3M': '1d',
      '6M': '1d',
      '1Y': '1d',
      '3Y': '1wk',
      '5Y': '1wk',
    }

    const chart = await yahooFinance.chart(ticker, {
      period1: new Date(Date.now() - getRangeInMs(range)),
      interval: intervalMap[range] as any,
    }, { validateResult: false })

    return chart as YahooChartResponse
  } catch (error) {
    console.error(`Error fetching chart for ${ticker}:`, error)
    throw new Error(`Failed to fetch chart data for ${ticker}`)
  }
}

/**
 * Search for stocks by query
 */
export async function searchStocks(query: string): Promise<YahooSearchResult[]> {
  try {
    const results = await yahooFinance.search(query, {}, { validateResult: false })
    return (results.quotes || []) as YahooSearchResult[]
  } catch (error) {
    console.error('Error searching stocks:', error)
    throw new Error('Failed to search stocks')
  }
}

/**
 * Get news for a ticker
 */
export async function getNews(ticker: string, count: number = 8) {
  try {
    const quote = await yahooFinance.quoteSummary(ticker, {
      modules: ['news'],
    }, { validateResult: false })
    return quote.news || []
  } catch (error) {
    console.error(`Error fetching news for ${ticker}:`, error)
    return []
  }
}

/**
 * Get detailed stock information
 */
export async function getStockDetails(ticker: string) {
  try {
    const summary = await yahooFinance.quoteSummary(ticker, {
      modules: ['price', 'summaryDetail', 'assetProfile', 'defaultKeyStatistics'],
    }, { validateResult: false })
    return summary
  } catch (error) {
    console.error(`Error fetching details for ${ticker}:`, error)
    throw new Error(`Failed to fetch stock details for ${ticker}`)
  }
}

/**
 * Convert TimeRange to milliseconds
 */
function getRangeInMs(range: TimeRange): number {
  const day = 24 * 60 * 60 * 1000
  const ranges: Record<TimeRange, number> = {
    '1D': 1 * day,
    '5D': 5 * day,
    '1M': 30 * day,
    '3M': 90 * day,
    '6M': 180 * day,
    '1Y': 365 * day,
    '3Y': 3 * 365 * day,
    '5Y': 5 * 365 * day,
  }
  return ranges[range]
}

/**
 * Get list of S&P 500 tickers (sample for development)
 * In production, this should be fetched from a proper source
 */
export function getSP500Tickers(): string[] {
  return [
    'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA', 'META', 'TSLA', 'BRK.B', 'UNH', 'JNJ',
    'JPM', 'V', 'PG', 'XOM', 'HD', 'CVX', 'MA', 'ABBV', 'PFE', 'AVGO',
    'COST', 'MRK', 'KO', 'PEP', 'TMO', 'WMT', 'BAC', 'CSCO', 'LLY', 'ACN',
    'MCD', 'DHR', 'ABT', 'NEE', 'DIS', 'VZ', 'ADBE', 'CMCSA', 'NKE', 'TXN',
    'PM', 'NFLX', 'UPS', 'RTX', 'INTC', 'CRM', 'BMY', 'HON', 'QCOM', 'AMGN',
  ]
}
