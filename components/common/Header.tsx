'use client'

import Link from 'next/link'
import { TrendingUp } from 'lucide-react'

export function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <TrendingUp className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">
              US Stock Market
            </span>
          </Link>

          {/* Navigation - placeholder for search */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">
              Top Performing Stocks
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
