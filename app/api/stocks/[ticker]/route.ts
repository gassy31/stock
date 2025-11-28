import { NextResponse } from 'next/server'
import { getStockDetails } from '@/lib/yahoo-finance/client'
import { transformQuoteToStockDetails } from '@/lib/yahoo-finance/transformers'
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
    const cacheKey = CACHE_KEYS.STOCK_DETAILS(ticker)

    // Check cache
    const cached = memoryCache.get(cacheKey)
    if (cached) {
      return NextResponse.json({
        ...cached,
        cached: true,
      })
    }

    // Fetch stock details from Yahoo Finance
    const details = await getStockDetails(ticker)

    // Transform to our StockDetails format
    const stockDetails = transformQuoteToStockDetails(details)

    const response = {
      success: true,
      data: {
        stock: stockDetails,
      },
      timestamp: Date.now(),
    }

    // Cache the response
    memoryCache.set(cacheKey, response, CACHE_TTL.STOCK_DETAILS)

    return NextResponse.json(response)
  } catch (error) {
    const params = await context.params
    console.error(`Error in /api/stocks/${params.ticker}:`, error)

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch stock details',
        message: error instanceof Error ? error.message : 'Unknown error',
        ticker: params.ticker,
        timestamp: Date.now(),
      },
      { status: 500 }
    )
  }
}
