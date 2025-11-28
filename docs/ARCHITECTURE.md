# US Stock Market Application - Architecture Documentation

**Last Updated:** 2025-11-27
**Version:** 1.0.0

---

## Table of Contents
1. [System Overview](#system-overview)
2. [Tech Stack](#tech-stack)
3. [Folder Structure](#folder-structure)
4. [Data Flow](#data-flow)
5. [Caching Strategy](#caching-strategy)
6. [API Design](#api-design)
7. [Component Architecture](#component-architecture)
8. [State Management](#state-management)
9. [Performance Optimizations](#performance-optimizations)
10. [Security Considerations](#security-considerations)

---

## System Overview

The US Stock Market application is a modern web application built with Next.js 13+ App Router, displaying real-time stock market data with interactive charts and filtering capabilities.

### High-Level Architecture

```
┌─────────────┐
│   Browser   │
│  (Client)   │
└──────┬──────┘
       │
       │ HTTP/HTTPS
       │
┌──────▼──────────────────────────┐
│   Next.js App Router            │
│  ┌──────────┐  ┌──────────┐    │
│  │  Pages   │  │API Routes│    │
│  │ (SSR/RSC)│  │          │    │
│  └──────────┘  └────┬─────┘    │
│                     │           │
│              ┌──────▼─────┐    │
│              │   Cache    │    │
│              │ (In-Memory)│    │
│              └──────┬─────┘    │
└─────────────────────┼──────────┘
                      │
               ┌──────▼──────┐
               │Yahoo Finance│
               │     API     │
               └─────────────┘
```

---

## Tech Stack

### Frontend
- **Framework:** Next.js 13+ (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **Charts:**
  - TradingView Lightweight Charts (main stock charts)
  - Recharts (sparklines)
- **Icons:** Lucide React

### Backend
- **Runtime:** Node.js (via Next.js API Routes)
- **Data Source:** Yahoo Finance (via yahoo-finance2)
- **Caching:** In-memory (Node.js Map)

### State Management
- **Server State:** TanStack Query (React Query)
- **URL State:** Next.js searchParams
- **Local State:** React useState

### Utilities
- **Date Formatting:** date-fns
- **HTTP Client:** axios
- **Class Management:** clsx + tailwind-merge

---

## Folder Structure

```
/Users/gu/Documents/Projects/Stocks/
├── app/
│   ├── layout.tsx                 # Root layout with providers
│   ├── page.tsx                   # Dashboard (home page)
│   ├── stock/
│   │   └── [ticker]/
│   │       └── page.tsx           # Stock details page
│   ├── api/
│   │   └── stocks/
│   │       ├── top/
│   │       │   └── route.ts       # GET /api/stocks/top
│   │       ├── search/
│   │       │   └── route.ts       # GET /api/stocks/search
│   │       └── [ticker]/
│   │           ├── route.ts       # GET /api/stocks/[ticker]
│   │           ├── quote/
│   │           │   └── route.ts   # GET /api/stocks/[ticker]/quote
│   │           ├── chart/
│   │           │   └── route.ts   # GET /api/stocks/[ticker]/chart
│   │           └── news/
│   │               └── route.ts   # GET /api/stocks/[ticker]/news
│   └── globals.css
├── components/
│   ├── dashboard/
│   │   ├── StockTable.tsx
│   │   ├── StockRow.tsx
│   │   ├── FilterBar.tsx
│   │   ├── MiniSparkline.tsx
│   │   └── PerformanceTag.tsx
│   ├── stock-details/
│   │   ├── StockHeader.tsx
│   │   ├── StockChart.tsx
│   │   ├── FundamentalsCard.tsx
│   │   ├── PerformanceCard.tsx
│   │   ├── CompanyProfile.tsx
│   │   └── NewsSection.tsx
│   ├── search/
│   │   ├── GlobalSearch.tsx
│   │   └── SearchResults.tsx
│   ├── common/
│   │   ├── Header.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── ErrorBoundary.tsx
│   │   └── Badge.tsx
│   └── providers/
│       └── Providers.tsx          # React Query provider
├── lib/
│   ├── yahoo-finance/
│   │   ├── client.ts              # Yahoo Finance wrapper
│   │   ├── types.ts               # YF response types
│   │   └── transformers.ts        # Data normalization
│   ├── cache/
│   │   ├── memory-cache.ts        # In-memory caching logic
│   │   └── cache-keys.ts          # Cache key constants
│   ├── utils/
│   │   ├── format.ts              # Formatting utilities
│   │   ├── calculations.ts        # Financial calculations
│   │   └── cn.ts                  # Classnames utility
│   └── constants.ts               # App-wide constants
├── types/
│   ├── stock.ts                   # Stock-related types
│   ├── api.ts                     # API request/response types
│   └── chart.ts                   # Chart data types
├── hooks/
│   ├── useStocks.ts               # React Query hook for stocks
│   ├── useStockDetails.ts         # Hook for stock details
│   ├── useStockChart.ts           # Hook for chart data
│   ├── useStockSearch.ts          # Hook for search
│   └── useDebounce.ts             # Debounce hook
├── docs/
│   ├── prd.md                     # Product Requirements
│   ├── ROADMAP.md                 # Product Roadmap
│   └── ARCHITECTURE.md            # This file
├── public/
├── .env.local
├── TODO.md
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Data Flow

### 1. Dashboard Data Flow

```
User visits /
    ↓
app/page.tsx (Server Component)
    ↓
Hydrates to Client Component with useStocks hook
    ↓
useStocks calls /api/stocks/top
    ↓
API Route checks Memory Cache
    ├─ Hit: Return cached data
    └─ Miss:
        ↓
    Fetch from Yahoo Finance
        ↓
    Transform data
        ↓
    Store in cache
        ↓
    Return data
        ↓
Dashboard renders StockTable
    ↓
Each StockRow displays stock data
```

### 2. Stock Details Data Flow

```
User clicks stock from dashboard
    ↓
Navigate to /stock/[ticker]
    ↓
app/stock/[ticker]/page.tsx
    ↓
Multiple parallel API calls:
  - /api/stocks/[ticker] (details)
  - /api/stocks/[ticker]/quote (real-time)
  - /api/stocks/[ticker]/chart (historical)
  - /api/stocks/[ticker]/news (articles)
    ↓
Each API checks cache → fetch if needed
    ↓
Components render with data
```

### 3. Search Data Flow

```
User types in search box
    ↓
useDebounce (300ms delay)
    ↓
useStockSearch hook
    ↓
/api/stocks/search?q=[query]
    ↓
Cache check → Yahoo Finance search
    ↓
SearchResults dropdown displays
    ↓
User selects → Navigate to stock details
```

---

## Caching Strategy

### In-Memory Cache Implementation

```typescript
class MemoryCache {
  private cache: Map<string, CacheEntry<any>>
  private maxSize: number = 1000

  get<T>(key: string): T | null {
    // Check if entry exists and is not expired
    // Return data or null
  }

  set<T>(key: string, data: T, ttl: number): void {
    // LRU eviction if cache is full
    // Store data with timestamp and TTL
  }
}
```

### Cache TTL Strategy

| Data Type | TTL | Rationale |
|-----------|-----|-----------|
| Top stocks list | 2 min | Balances freshness with API load |
| Stock quote | 30 sec | Near real-time price updates |
| Stock details | 5 min | Fundamentals don't change often |
| Chart data | 15 min | Historical data is static |
| News | 5 min | News updates moderately |
| Company profile | 1 hour | Company info rarely changes |
| Search results | 5 min | Search patterns repeat |

### Cache Keys

```typescript
// lib/cache/cache-keys.ts
export const CACHE_KEYS = {
  TOP_STOCKS: (period: string, sector?: string) =>
    `top_stocks_${period}_${sector || 'all'}`,
  STOCK_QUOTE: (ticker: string) =>
    `quote_${ticker}`,
  STOCK_DETAILS: (ticker: string) =>
    `details_${ticker}`,
  CHART_DATA: (ticker: string, range: string) =>
    `chart_${ticker}_${range}`,
  SEARCH: (query: string) =>
    `search_${query.toLowerCase()}`,
}
```

---

## API Design

### API Route Pattern

All API routes follow this pattern:

```typescript
export async function GET(request: Request) {
  try {
    // 1. Parse request parameters
    const params = parseParams(request)

    // 2. Generate cache key
    const cacheKey = CACHE_KEYS.SOMETHING(params)

    // 3. Check cache
    const cached = memoryCache.get(cacheKey)
    if (cached) {
      return NextResponse.json(cached)
    }

    // 4. Fetch from Yahoo Finance
    const data = await yahooFinance.someMethod(params)

    // 5. Transform data
    const transformed = transformData(data)

    // 6. Cache the result
    memoryCache.set(cacheKey, transformed, TTL)

    // 7. Return response
    return NextResponse.json(transformed)

  } catch (error) {
    // 8. Error handling
    return NextResponse.json(
      { error: 'Failed to fetch data' },
      { status: 500 }
    )
  }
}
```

### API Endpoints

| Endpoint | Method | Description | Cache TTL |
|----------|--------|-------------|-----------|
| `/api/stocks/top` | GET | Top 50 stocks | 2 min |
| `/api/stocks/search?q=` | GET | Search stocks | 5 min |
| `/api/stocks/[ticker]` | GET | Stock details | 5 min |
| `/api/stocks/[ticker]/quote` | GET | Real-time quote | 30 sec |
| `/api/stocks/[ticker]/chart` | GET | Chart data | 15 min |
| `/api/stocks/[ticker]/news` | GET | Latest news | 5 min |

---

## Component Architecture

### Server vs Client Components

**Server Components (default):**
- `app/layout.tsx`
- `app/page.tsx` (initial render)
- `app/stock/[ticker]/page.tsx` (initial render)
- Static content sections

**Client Components ('use client'):**
- All components in `components/` folder
- Interactive charts
- Search components
- Filter controls
- Components with event handlers

### Component Hierarchy

```
App Layout (Server)
├── Providers (Client - React Query)
│   ├── Header (Client)
│   │   └── GlobalSearch (Client)
│   │       └── SearchResults (Client)
│   └── Page Content
│       ├── Dashboard Page (Server → Client)
│       │   ├── FilterBar (Client)
│       │   └── StockTable (Client)
│       │       └── StockRow[] (Client)
│       │           ├── PerformanceTag (Client)
│       │           ├── Badge (Client)
│       │           └── MiniSparkline (Client)
│       └── Stock Details Page (Server → Client)
│           ├── StockHeader (Client)
│           ├── StockChart (Client)
│           ├── FundamentalsCard (Client)
│           ├── PerformanceCard (Client)
│           ├── CompanyProfile (Client)
│           └── NewsSection (Client)
```

---

## State Management

### 1. Server State (React Query)

Used for data fetching, caching, and synchronization.

```typescript
// hooks/useStocks.ts
export function useStocks(filters: FilterParams) {
  return useQuery({
    queryKey: ['stocks', filters],
    queryFn: () => fetchStocks(filters),
    staleTime: 30000, // 30 seconds
    refetchInterval: 60000, // Refetch every minute
  })
}
```

### 2. URL State (searchParams)

Used for filters, sorting, and shareable state.

```typescript
// app/page.tsx
const searchParams = useSearchParams()
const period = searchParams.get('period') || '1D'
const sector = searchParams.get('sector')
```

### 3. Local State (useState)

Used for transient UI state.

```typescript
// components/search/GlobalSearch.tsx
const [isOpen, setIsOpen] = useState(false)
const [query, setQuery] = useState('')
```

### State Flow Diagram

```
URL State (filters, sort)
    ↓
React Query (fetches with URL params)
    ↓
Component receives data
    ↓
Local State (UI interactions)
```

---

## Performance Optimizations

### 1. Code Splitting
- Use dynamic imports for heavy components
- Lazy load chart libraries
- Split by route automatically (Next.js)

### 2. Caching
- In-memory cache for API responses
- React Query cache for client state
- Next.js automatic page caching

### 3. Memoization
```typescript
// Memoize expensive calculations
const sortedStocks = useMemo(
  () => sortStocks(stocks, sortBy),
  [stocks, sortBy]
)

// Memoize callbacks
const handleClick = useCallback(() => {
  navigate(`/stock/${ticker}`)
}, [ticker, navigate])
```

### 4. Virtualization
- Consider react-window for large lists
- Infinite scroll with pagination

### 5. Image Optimization
- Use Next.js Image component
- Lazy load images below fold
- Optimize image formats (WebP)

---

## Security Considerations

### 1. API Rate Limiting
```typescript
// Implement basic rate limiting
const rateLimiter = new Map()

function checkRateLimit(ip: string): boolean {
  // Allow 60 requests per minute
  const limit = 60
  const window = 60000 // 1 minute

  // Check and update rate limit
  // Return true if allowed, false if exceeded
}
```

### 2. Input Validation
```typescript
// Validate ticker symbols
function isValidTicker(ticker: string): boolean {
  return /^[A-Z]{1,5}$/.test(ticker)
}

// Sanitize search queries
function sanitizeQuery(query: string): string {
  return query.replace(/[^a-zA-Z0-9\s]/g, '')
}
```

### 3. Error Handling
- Never expose internal errors to client
- Log errors server-side
- Return generic error messages

### 4. Environment Variables
- Never commit `.env.local`
- Use `.env.example` for documentation
- Prefix client vars with `NEXT_PUBLIC_`

---

## Deployment Architecture

### Vercel Deployment

```
User Request
    ↓
Vercel Edge Network (CDN)
    ↓
Next.js Serverless Functions
    ├── Static Pages (cached)
    ├── Dynamic Pages (SSR)
    └── API Routes (serverless)
        ↓
    In-Memory Cache (per instance)
        ↓
    Yahoo Finance API
```

### Environment Setup

```bash
# .env.local (not committed)
NEXT_PUBLIC_APP_NAME="US Stock Market"
NEXT_PUBLIC_APP_URL=https://your-domain.com

# Cache TTLs
CACHE_TOP_STOCKS_TTL=120000
CACHE_STOCK_QUOTE_TTL=30000
CACHE_STOCK_DETAILS_TTL=300000
```

---

## Future Architecture Considerations

### Scaling Horizontally
When scaling to multiple instances:
- Migrate from in-memory to Redis cache
- Share cache across instances
- Implement proper session management

### Real-time Updates
For future real-time features:
- Consider WebSocket connections
- Use Server-Sent Events (SSE)
- Implement optimistic updates

### Database Integration
If adding user features:
- PostgreSQL for relational data
- Prisma ORM for type-safe queries
- User authentication (NextAuth.js)

---

**Document Status:** LIVE - Updated as architecture evolves
