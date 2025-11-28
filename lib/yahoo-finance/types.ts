// Yahoo Finance API response types
// These types match the structure returned by yahoo-finance2 library

export interface YahooQuoteResponse {
  symbol: string
  shortName?: string
  longName?: string
  regularMarketPrice?: number
  regularMarketChange?: number
  regularMarketChangePercent?: number
  regularMarketVolume?: number
  regularMarketPreviousClose?: number
  regularMarketOpen?: number
  regularMarketDayLow?: number
  regularMarketDayHigh?: number
  fiftyTwoWeekLow?: number
  fiftyTwoWeekHigh?: number
  marketCap?: number
  trailingPE?: number
  epsTrailingTwelveMonths?: number
  dividendYield?: number
  beta?: number
  sharesOutstanding?: number
  sector?: string
  industry?: string
  longBusinessSummary?: string
  website?: string
  city?: string
  state?: string
  country?: string
}

export interface YahooChartBar {
  date: Date
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export interface YahooChartResponse {
  meta: {
    currency: string
    symbol: string
    exchangeName: string
    instrumentType: string
    firstTradeDate: number
    regularMarketTime: number
    gmtoffset: number
    timezone: string
    exchangeTimezoneName: string
  }
  quotes: YahooChartBar[]
}

export interface YahooSearchResult {
  symbol: string
  name: string
  exch: string
  type: string
  exchDisp: string
  typeDisp: string
}

export interface YahooNewsItem {
  uuid: string
  title: string
  publisher: string
  link: string
  providerPublishTime: number
  type: string
  thumbnail?: {
    resolutions: Array<{
      url: string
      width: number
      height: number
    }>
  }
  relatedTickers?: string[]
}
