import { NextResponse } from 'next/server'
import { getChartData } from '@/lib/yahoo-finance/client'
import { transformChartBar, calculateSMA } from '@/lib/yahoo-finance/transformers'
import { memoryCache } from '@/lib/cache/memory-cache'
import { CACHE_KEYS, CACHE_TTL } from '@/lib/cache/cache-keys'
import { TimeRange } from '@/types/stock'

export async function GET(
  request: Request,
  context: { params: Promise<{ ticker: string }> }
) {
  try {
    const params = await context.params
    const { searchParams } = new URL(request.url)
    const ticker = params.ticker.toUpperCase()
    const range = (searchParams.get('range') || '1M') as TimeRange

    // Generate cache key
    const cacheKey = CACHE_KEYS.CHART_DATA(ticker, range)

    // Check cache
    const cached = memoryCache.get(cacheKey)
    if (cached) {
      return NextResponse.json({
        ...cached,
        cached: true,
      })
    }

    // Fetch chart data from Yahoo Finance
    const chartResponse = await getChartData(ticker, range)

    // Transform chart bars to our format
    const chartData = chartResponse.quotes.map(transformChartBar)

    // Calculate moving averages
    const closePrices = chartData.map((point) => point.close)
    const sma50 = calculateSMA(closePrices, 50)
    const sma200 = calculateSMA(closePrices, 200)

    const response = {
      success: true,
      data: {
        ticker,
        range,
        data: chartData,
        indicators: {
          sma50,
          sma200,
        },
        currency: chartResponse.meta.currency,
        timezone: chartResponse.meta.timezone,
      },
      timestamp: Date.now(),
    }

    // Cache the response for 15 minutes
    memoryCache.set(cacheKey, response, CACHE_TTL.CHART_DATA)

    return NextResponse.json(response)
  } catch (error) {
    const params = await context.params
    console.error(`Error in /api/stocks/${params.ticker}/chart:`, error)

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch chart data',
        message: error instanceof Error ? error.message : 'Unknown error',
        ticker: params.ticker,
        timestamp: Date.now(),
      },
      { status: 500 }
    )
  }
}
