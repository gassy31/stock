import { NextResponse } from 'next/server'
import { getQuotes, getSP500Tickers } from '@/lib/yahoo-finance/client'
import { transformQuoteToStock, sortStocks, filterBySector } from '@/lib/yahoo-finance/transformers'
import { memoryCache } from '@/lib/cache/memory-cache'
import { CACHE_KEYS, CACHE_TTL } from '@/lib/cache/cache-keys'
import { TimeRange, Sector, SortOption } from '@/types/stock'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)

    // Parse query parameters
    const limit = parseInt(searchParams.get('limit') || '50')
    const period = (searchParams.get('period') || '1D') as TimeRange
    const sector = (searchParams.get('sector') || 'All') as Sector
    const sortBy = (searchParams.get('sortBy') || 'changePercent') as SortOption

    // Generate cache key
    const cacheKey = CACHE_KEYS.TOP_STOCKS(period, sector, sortBy)

    // Check cache first
    const cached = memoryCache.get(cacheKey)
    if (cached) {
      return NextResponse.json({
        ...cached,
        cached: true,
      })
    }

    // Get S&P 500 tickers (sample for now)
    const tickers = getSP500Tickers()

    // Fetch quotes for all tickers
    const quotes = await getQuotes(tickers)

    // Transform to Stock objects
    let stocks = quotes
      .map(transformQuoteToStock)
      .filter((stock) => stock.price > 0) // Filter out invalid stocks

    // Filter by sector
    stocks = filterBySector(stocks, sector)

    // Sort stocks
    stocks = sortStocks(stocks, sortBy, 'desc')

    // Limit results
    stocks = stocks.slice(0, limit)

    // Prepare response
    const response = {
      success: true,
      data: {
        stocks,
        total: stocks.length,
        period,
        sector,
        sortBy,
      },
      timestamp: Date.now(),
    }

    // Cache the response
    memoryCache.set(cacheKey, response, CACHE_TTL.TOP_STOCKS)

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error in /api/stocks/top:', error)

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch top stocks',
        message: error instanceof Error ? error.message : 'Unknown error',
        timestamp: Date.now(),
      },
      { status: 500 }
    )
  }
}
