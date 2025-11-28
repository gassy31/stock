import { NextResponse } from 'next/server'
import { getNews } from '@/lib/yahoo-finance/client'
import { transformNews } from '@/lib/yahoo-finance/transformers'
import { memoryCache } from '@/lib/cache/memory-cache'
import { CACHE_KEYS, CACHE_TTL } from '@/lib/cache/cache-keys'

export async function GET(
  request: Request,
  context: { params: Promise<{ ticker: string }> }
) {
  try {
    const params = await context.params
    const { searchParams } = new URL(request.url)
    const ticker = params.ticker.toUpperCase()
    const limit = parseInt(searchParams.get('limit') || '8')

    // Generate cache key
    const cacheKey = CACHE_KEYS.NEWS(ticker)

    // Check cache
    const cached = memoryCache.get(cacheKey)
    if (cached) {
      return NextResponse.json({
        ...cached,
        cached: true,
      })
    }

    // Fetch news from Yahoo Finance
    const newsItems = await getNews(ticker, limit)

    // Transform news items to our format
    const news = newsItems.slice(0, limit).map(transformNews)

    const response = {
      success: true,
      data: {
        news,
        ticker,
        total: news.length,
      },
      timestamp: Date.now(),
    }

    // Cache the response for 5 minutes
    memoryCache.set(cacheKey, response, CACHE_TTL.NEWS)

    return NextResponse.json(response)
  } catch (error) {
    const params = await context.params
    console.error(`Error in /api/stocks/${params.ticker}/news:`, error)

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch news',
        message: error instanceof Error ? error.message : 'Unknown error',
        ticker: params.ticker,
        timestamp: Date.now(),
      },
      { status: 500 }
    )
  }
}
