// Formatting utility functions

/**
 * Format number as currency (USD)
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

/**
 * Format number with commas
 */
export function formatNumber(value: number, decimals: number = 0): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

/**
 * Format percentage
 */
export function formatPercent(value: number, decimals: number = 2): string {
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(decimals)}%`
}

/**
 * Format large numbers with K, M, B, T suffixes
 */
export function formatCompactNumber(value: number): string {
  if (value >= 1_000_000_000_000) {
    return `${(value / 1_000_000_000_000).toFixed(2)}T`
  }
  if (value >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(2)}B`
  }
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(2)}M`
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(2)}K`
  }
  return value.toFixed(2)
}

/**
 * Format volume (always with suffix)
 */
export function formatVolume(value: number): string {
  return formatCompactNumber(value)
}

/**
 * Format market cap with suffix
 */
export function formatMarketCap(value: number): string {
  return `$${formatCompactNumber(value)}`
}

/**
 * Get color class for change percentage
 */
export function getChangeColor(change: number): string {
  if (change > 0) return 'text-positive'
  if (change < 0) return 'text-negative'
  return 'text-gray-500'
}

/**
 * Get background color class for change percentage
 */
export function getChangeBgColor(change: number): string {
  if (change > 0) return 'bg-positive/10'
  if (change < 0) return 'bg-negative/10'
  return 'bg-gray-100'
}
