import { NextResponse } from 'next/server'
import { searchStocks } from '@/lib/yahoo-finance/client'
import { memoryCache } from '@/lib/cache/memory-cache'
import { CACHE_KEYS, CACHE_TTL } from '@/lib/cache/cache-keys'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q') || ''
    const limit = parseInt(searchParams.get('limit') || '10')

    if (!query || query.length < 1) {
      return NextResponse.json(
        {
          success: false,
          error: 'Query parameter required',
          message: 'Please provide a search query',
          timestamp: Date.now(),
        },
        { status: 400 }
      )
    }

    // Generate cache key
    const cacheKey = CACHE_KEYS.SEARCH(query)

    // Check cache
    const cached = memoryCache.get(cacheKey)
    if (cached) {
      return NextResponse.json({
        ...cached,
        cached: true,
      })
    }

    // Search for stocks
    const results = await searchStocks(query)

    // Filter and limit results
    const filteredResults = results
      .filter((result) => result.type === 'EQUITY') // Only show stocks
      .slice(0, limit)
      .map((result) => ({
        ticker: result.symbol,
        name: result.name,
        exchange: result.exchDisp || result.exch,
        type: result.typeDisp || result.type,
      }))

    const response = {
      success: true,
      data: {
        results: filteredResults,
        query,
        total: filteredResults.length,
      },
      timestamp: Date.now(),
    }

    // Cache the response
    memoryCache.set(cacheKey, response, CACHE_TTL.SEARCH)

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error in /api/stocks/search:', error)

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to search stocks',
        message: error instanceof Error ? error.message : 'Unknown error',
        timestamp: Date.now(),
      },
      { status: 500 }
    )
  }
}
