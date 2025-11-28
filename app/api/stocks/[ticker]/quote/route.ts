import { NextResponse } from 'next/server'
import { getQuote } from '@/lib/yahoo-finance/client'
import { transformToStockQuote } from '@/lib/yahoo-finance/transformers'
import { memoryCache } from '@/lib/cache/memory-cache'
import { CACHE_KEYS, CACHE_TTL } from '@/lib/cache/cache-keys'

export async function GET(
  request: Request,
  context: { params: Promise<{ ticker: string }> }
) {
  try {
    const params = await context.params
    const ticker = params.ticker.toUpperCase()

    // Generate cache key
    const cacheKey = CACHE_KEYS.STOCK_QUOTE(ticker)

    // Check cache (quotes are cached for only 30 seconds)
    const cached = memoryCache.get(cacheKey)
    if (cached) {
      return NextResponse.json({
        ...cached,
        cached: true,
      })
    }

    // Fetch quote from Yahoo Finance
    const quote = await getQuote(ticker)

    // Transform to our StockQuote format
    const stockQuote = transformToStockQuote(quote)

    const response = {
      success: true,
      data: {
        quote: stockQuote,
      },
      timestamp: Date.now(),
    }

    // Cache the response for 30 seconds
    memoryCache.set(cacheKey, response, CACHE_TTL.STOCK_QUOTE)

    return NextResponse.json(response)
  } catch (error) {
    const params = await context.params
    console.error(`Error in /api/stocks/${params.ticker}/quote:`, error)

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch stock quote',
        message: error instanceof Error ? error.message : 'Unknown error',
        ticker: params.ticker,
        timestamp: Date.now(),
      },
      { status: 500 }
    )
  }
}
