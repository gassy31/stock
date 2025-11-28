// Chart-related types

import { TimeRange } from './stock'

export interface ChartDataPoint {
  timestamp: number // Unix timestamp
  date: Date
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export interface ChartData {
  ticker: string
  range: TimeRange
  data: ChartDataPoint[]
  currency: string
  timezone: string
}

export interface TechnicalIndicator {
  sma50?: number[] // Simple Moving Average 50-day
  sma200?: number[] // Simple Moving Average 200-day
  ema?: number[] // Exponential Moving Average
  rsi?: number[] // Relative Strength Index
  macd?: {
    macd: number[]
    signal: number[]
    histogram: number[]
  }
}

export interface ChartWithIndicators extends ChartData {
  indicators: TechnicalIndicator
}

export type ChartType = 'line' | 'candlestick' | 'area'
export type ChartInterval = '1m' | '5m' | '15m' | '30m' | '1h' | '1d' | '1w' | '1mo'

export interface ChartConfig {
  type: ChartType
  showVolume: boolean
  showSMA50: boolean
  showSMA200: boolean
  height: number
  showGrid: boolean
  showCrosshair: boolean
}
