// Data transformers to normalize Yahoo Finance responses

import { Stock, StockDetails, StockQuote, StockNews, TimeRange } from '@/types/stock'
import { ChartDataPoint } from '@/types/chart'
import { YahooQuoteResponse, YahooChartBar, YahooNewsItem } from './types'

/**
 * Transform Yahoo Finance quote to Stock
 */
export function transformQuoteToStock(quote: YahooQuoteResponse): Stock {
  return {
    ticker: quote.symbol,
    companyName: quote.longName || quote.shortName || quote.symbol,
    price: quote.regularMarketPrice || 0,
    change: quote.regularMarketChange || 0,
    changePercent: quote.regularMarketChangePercent || 0,
    volume: quote.regularMarketVolume || 0,
    marketCap: quote.marketCap || 0,
    sector: quote.sector || 'Unknown',
    industry: quote.industry,
  }
}

/**
 * Transform Yahoo Finance quote to StockDetails
 */
export function transformQuoteToStockDetails(quote: any): StockDetails {
  const price = quote.price || {}
  const summaryDetail = quote.summaryDetail || {}
  const profile = quote.assetProfile || {}
  const keyStats = quote.defaultKeyStatistics || {}

  return {
    // Basic stock info
    ticker: price.symbol || '',
    companyName: price.longName || price.shortName || '',
    price: price.regularMarketPrice || 0,
    change: price.regularMarketChange || 0,
    changePercent: price.regularMarketChangePercent || 0,
    volume: price.regularMarketVolume || 0,
    marketCap: price.marketCap || 0,
    sector: profile.sector || 'Unknown',
    industry: profile.industry || 'Unknown',

    // Price metrics
    previousClose: price.regularMarketPreviousClose || 0,
    open: price.regularMarketOpen || 0,
    dayLow: price.regularMarketDayLow || 0,
    dayHigh: price.regularMarketDayHigh || 0,
    fiftyTwoWeekLow: summaryDetail.fiftyTwoWeekLow || 0,
    fiftyTwoWeekHigh: summaryDetail.fiftyTwoWeekHigh || 0,

    // Fundamental metrics
    peRatio: summaryDetail.trailingPE || null,
    eps: keyStats.trailingEps || null,
    dividendYield: summaryDetail.dividendYield || null,
    beta: summaryDetail.beta || null,
    sharesOutstanding: keyStats.sharesOutstanding || null,

    // Company info
    description: profile.longBusinessSummary || '',
    ceo: profile.companyOfficers?.[0]?.name || undefined,
    headquarters: profile.city && profile.state
      ? `${profile.city}, ${profile.state}, ${profile.country}`
      : undefined,
    website: profile.website || undefined,
    employees: profile.fullTimeEmployees || undefined,
  }
}

/**
 * Transform Yahoo Finance quote to StockQuote
 */
export function transformToStockQuote(quote: YahooQuoteResponse): StockQuote {
  return {
    ticker: quote.symbol,
    price: quote.regularMarketPrice || 0,
    change: quote.regularMarketChange || 0,
    changePercent: quote.regularMarketChangePercent || 0,
    volume: quote.regularMarketVolume || 0,
    previousClose: quote.regularMarketPreviousClose || 0,
    open: quote.regularMarketOpen || 0,
    dayLow: quote.regularMarketDayLow || 0,
    dayHigh: quote.regularMarketDayHigh || 0,
    timestamp: Date.now(),
  }
}

/**
 * Transform Yahoo Finance chart bar to ChartDataPoint
 */
export function transformChartBar(bar: YahooChartBar): ChartDataPoint {
  return {
    timestamp: bar.date.getTime(),
    date: bar.date,
    open: bar.open,
    high: bar.high,
    low: bar.low,
    close: bar.close,
    volume: bar.volume,
  }
}

/**
 * Transform Yahoo Finance news to StockNews
 */
export function transformNews(item: YahooNewsItem): StockNews {
  return {
    id: item.uuid,
    title: item.title,
    publisher: item.publisher,
    link: item.link,
    publishedAt: new Date(item.providerPublishTime * 1000),
    thumbnail: item.thumbnail?.resolutions?.[0]?.url,
  }
}

/**
 * Calculate sparkline data (14-day history)
 */
export function calculateSparkline(chartData: ChartDataPoint[]): number[] {
  // Take last 14 data points for sparkline
  const last14 = chartData.slice(-14)
  return last14.map((point) => point.close)
}

/**
 * Calculate Simple Moving Average
 */
export function calculateSMA(data: number[], period: number): number[] {
  const sma: number[] = []

  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      sma.push(NaN) // Not enough data yet
      continue
    }

    const slice = data.slice(i - period + 1, i + 1)
    const sum = slice.reduce((acc, val) => acc + val, 0)
    sma.push(sum / period)
  }

  return sma
}

/**
 * Sort stocks by criteria
 */
export function sortStocks(
  stocks: Stock[],
  sortBy: 'changePercent' | 'price' | 'volume' | 'marketCap' = 'changePercent',
  direction: 'asc' | 'desc' = 'desc'
): Stock[] {
  const sorted = [...stocks].sort((a, b) => {
    const aValue = a[sortBy]
    const bValue = b[sortBy]

    if (direction === 'desc') {
      return bValue - aValue
    }
    return aValue - bValue
  })

  return sorted
}

/**
 * Filter stocks by sector
 */
export function filterBySector(stocks: Stock[], sector: string): Stock[] {
  if (sector === 'All') {
    return stocks
  }
  return stocks.filter((stock) => stock.sector === sector)
}
