# Project Memory & Session Reminders

**Last Updated:** 2025-11-27

---

## 🎯 SESSION START CHECKLIST

**ALWAYS read these documents at the start of EVERY session:**

1. ✅ **TODO.md** - Current tasks and progress
2. ✅ **docs/ROADMAP.md** - Project roadmap and phase status
3. ✅ **docs/ARCHITECTURE.md** - Technical architecture and decisions
4. ✅ **MEMORY.md** - This file (session reminders and context)

---

## 📌 CRITICAL REMINDERS

### After EVERY Change:
- ⚠️ **UPDATE TODO.md** - Mark tasks as completed, add new tasks
- ⚠️ **UPDATE ROADMAP.md** - Update phase progress and checkboxes
- ⚠️ **UPDATE MEMORY.md** - Add important context and decisions
- ⚠️ **UPDATE ARCHITECTURE.md** - Document architectural changes

### Document Status:
All documents marked as **LIVE** must be kept up-to-date:
- `TODO.md` - LIVE
- `docs/ROADMAP.md` - LIVE
- `docs/ARCHITECTURE.md` - LIVE
- `MEMORY.md` - LIVE

---

## 📚 Project Context

### What We're Building
A modern web application displaying top-performing U.S. stocks with:
- Real-time stock data and charts
- Filtering by time period, sector, market cap
- Interactive TradingView charts with technical indicators
- Global search functionality
- Stock details with fundamentals, news, and company info

### Tech Stack
- **Frontend:** Next.js 13+ (App Router), TypeScript, TailwindCSS
- **Charts:** TradingView Lightweight Charts, Recharts
- **Data:** Yahoo Finance (via yahoo-finance2 library)
- **State:** React Query (TanStack Query)
- **Caching:** In-memory cache (Node.js Map)

### Current Status
- **Phase:** Phase 3 - Dashboard - Filtering & Sorting
- **Status:** Phase 0, Phase 1, and Phase 2 complete. Dashboard with real-time stock data is live.

---

## 🗂️ Document Locations

```
/Users/gu/Documents/Projects/Stocks/
├── TODO.md                    # Main development checklist
├── MEMORY.md                  # This file - session context
├── docs/
│   ├── prd.md                 # Product Requirements Document
│   ├── ROADMAP.md             # Product roadmap with phases
│   └── ARCHITECTURE.md        # Technical architecture docs
└── (project files to be created...)
```

---

## 🎯 Current Sprint: Phase 0

### Next Immediate Tasks (In Order):
1. Initialize Next.js project with TypeScript and Tailwind
2. Install all dependencies
3. Create folder structure
4. Configure Tailwind
5. Set up React Query provider
6. Create basic header
7. Verify dev server runs

### Phase 3 Goal:
Add interactive filtering and sorting to the dashboard with URL-based state management.

---

## 🔑 Key Decisions Made

### 1. Data Provider: Yahoo Finance
- **Choice:** yahoo-finance2 npm package
- **Reason:** Free, no API key, TypeScript support
- **Risk:** Unofficial API may break
- **Mitigation:** Aggressive caching, error handling

### 2. Caching: In-Memory
- **Choice:** Node.js Map-based cache
- **Reason:** Simple, no infrastructure needed
- **Future:** Migrate to Redis when scaling

### 3. Routing: App Router
- **Choice:** Next.js 13+ App Router
- **Reason:** Modern, React Server Components, better performance

### 4. Charts: TradingView + Recharts
- **Main Charts:** TradingView Lightweight Charts (professional, performant)
- **Sparklines:** Recharts (simpler, smaller bundle for mini charts)

### 5. State Management: React Query
- **Choice:** No Redux/Zustand
- **Reason:** React Query handles server state, URL for filters, useState for UI

---

## 📋 Development Phases Overview

| Phase | Status | Description |
|-------|--------|-------------|
| Phase 0 | ✅ Complete | Project setup & foundation |
| Phase 1 | ✅ Complete | Data layer & API routes |
| Phase 2 | ✅ Complete | Dashboard - basic table |
| Phase 3 | 🟡 In Progress | Dashboard - filters & sorting |
| Phase 4 | ⚪ Pending | Dashboard - sparklines & scroll |
| Phase 5 | ⚪ Pending | Stock details - basic info |
| Phase 6 | ⚪ Pending | Stock details - charts |
| Phase 7 | ⚪ Pending | Stock details - performance & news |
| Phase 8 | ⚪ Pending | Global search |
| Phase 9 | ⚪ Pending | Polish & optimization |
| Phase 10 | ⚪ Pending | Documentation & deployment |

---

## 🛠️ Important Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Production build
npm run start            # Start production server

# Type checking
npx tsc --noEmit        # Check types without building

# Linting
npm run lint            # Run ESLint

# Testing
npm test                # Run tests (when added)
```

---

## 📁 Folder Structure (Planned)

```
app/
├── layout.tsx                 # Root layout with providers
├── page.tsx                   # Dashboard (home page)
├── stock/[ticker]/page.tsx    # Stock details
├── api/stocks/                # API routes
│   ├── top/route.ts
│   ├── search/route.ts
│   └── [ticker]/
│       ├── route.ts
│       ├── quote/route.ts
│       ├── chart/route.ts
│       └── news/route.ts
components/
├── dashboard/                 # Dashboard components
├── stock-details/             # Stock detail components
├── search/                    # Search components
├── common/                    # Shared components
└── providers/                 # Context providers
lib/
├── yahoo-finance/             # YF client & transformers
├── cache/                     # Caching system
└── utils/                     # Utility functions
types/                         # TypeScript types
hooks/                         # Custom React hooks
```

---

## 💡 Development Guidelines

### Code Standards
- Use TypeScript strict mode
- Server components by default
- Only use 'use client' when necessary (interactivity, hooks, events)
- Follow Next.js App Router best practices

### Component Naming
- PascalCase for components
- Descriptive names (StockTable, not Table)
- Co-locate related components

### File Organization
- Group by feature (dashboard/, stock-details/)
- Shared code in common/ or lib/
- Types in dedicated types/ folder

### Git Workflow
- Commit frequently with clear messages
- Use conventional commits (feat:, fix:, docs:, etc.)
- Keep commits atomic

---

## 🐛 Known Issues & Blockers

### Active Blockers

**BLOCKER #1: Node.js Not Installed**
- **Issue:** Node.js and npm are not installed on the system
- **Impact:** Cannot initialize Next.js project or install dependencies
- **Solution:** Install Node.js (version 18.x or higher recommended)
- **Installation Options:**
  1. **Homebrew (Recommended for macOS):**
     ```bash
     brew install node
     ```
  2. **Official Installer:**
     - Download from https://nodejs.org/
     - Choose LTS version (Long Term Support)
  3. **nvm (Node Version Manager):**
     ```bash
     curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
     nvm install --lts
     ```
- **Verification:**
  ```bash
  node --version  # Should show v18.x.x or higher
  npm --version   # Should show 9.x.x or higher
  ```
- **Next Steps:** Once Node.js is installed, run:
  ```bash
  cd /Users/gu/Documents/Projects/Stocks
  npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"
  ```

---

## 📝 Session Notes

### Session 1 (2025-11-27) - PHASE 0, PHASE 1 & PHASE 2 COMPLETE

**Phase 0: Project Foundation**
- ✅ Created comprehensive documentation (ROADMAP, TODO, ARCHITECTURE, MEMORY)
- ✅ Created automated installation scripts
- ✅ Installed Node.js v25.2.1 via Homebrew
- ✅ Initialized Next.js 16.0.5 project with TypeScript and Tailwind
- ✅ Installed all dependencies (@tanstack/react-query, yahoo-finance2, recharts, lightweight-charts, etc.)
- ✅ Created complete folder structure (components, lib, types, hooks, app/api)
- ✅ Configured Tailwind with custom positive/negative colors
- ✅ Created React Query provider
- ✅ Created Header component with TrendingUp icon
- ✅ Updated layout with Providers and Header
- ✅ Created placeholder home page
- ✅ Dev server running on http://localhost:3000

**Phase 1: Data Layer & API Routes**
- ✅ Created complete TypeScript type system (Stock, API, Chart types)
- ✅ Built memory cache system with TTL and LRU eviction
- ✅ Created cache keys helper with configurable TTLs
- ✅ Created Yahoo Finance client wrapper (yahoo-finance2)
- ✅ Created data transformers to normalize responses
- ✅ Created formatting utilities (currency, numbers, percentages)
- ✅ Built 6 API routes:
  - `/api/stocks/top` - Top performing stocks
  - `/api/stocks/search` - Search functionality
  - `/api/stocks/[ticker]` - Stock details
  - `/api/stocks/[ticker]/quote` - Real-time quotes
  - `/api/stocks/[ticker]/chart` - Historical chart data
  - `/api/stocks/[ticker]/news` - Latest news
- ✅ Fixed Next.js 16 async params handling
- ✅ Created API Reference documentation
- ✅ Created SESSION-SUMMARY.md

**Phase 2: Dashboard - Basic Table**
- ✅ Created useStocks React Query hook for fetching stock data
- ✅ Created Badge component for sector tags
- ✅ Created PerformanceTag component with color-coded changes
- ✅ Created StockRow component with all stock data fields
- ✅ Created StockTable component with loading and error states
- ✅ Integrated dashboard with real Yahoo Finance data
- ✅ Tested with real-time stock data (AVGO, INTC, TXN, WMT, MSFT)
- ✅ Verified responsive design and hover effects

**Status:** ✅ Phase 0, Phase 1 & Phase 2 Complete (3/10 phases done)
**Progress:** 30% overall
**Next:** Phase 3 - Dashboard - Filtering & Sorting

---

## ⚡ Quick Reference

### Cache TTLs
- Top stocks: 2 min (120,000ms)
- Stock quote: 30 sec (30,000ms)
- Stock details: 5 min (300,000ms)
- Chart data: 15 min (900,000ms)
- Company profile: 1 hour (3,600,000ms)

### Performance Targets
- API response (cached): <500ms
- API response (uncached): <2s
- Page load: <3s
- Lighthouse score: >90
- Client bundle: <300KB

### API Endpoints (Planned)
- `GET /api/stocks/top` - Top 50 stocks
- `GET /api/stocks/search?q=` - Search
- `GET /api/stocks/[ticker]` - Stock details
- `GET /api/stocks/[ticker]/quote` - Real-time quote
- `GET /api/stocks/[ticker]/chart` - Chart data
- `GET /api/stocks/[ticker]/news` - News articles

---

## 🎯 Success Criteria

### Phase 0 (COMPLETE ✅)
- [x] Documentation created
- [x] Next.js project initialized
- [x] All dependencies installed
- [x] Folder structure created
- [x] Tailwind configured
- [x] React Query provider set up
- [x] Basic header component created
- [x] Dev server runs successfully showing header

### Phase 1 (COMPLETE ✅)
- [x] Type definitions created
- [x] Memory cache system implemented
- [x] Yahoo Finance client built
- [x] API routes functional
- [x] All endpoints tested and working

### Phase 2 (COMPLETE ✅)
- [x] useStocks hook created
- [x] Formatting utilities implemented
- [x] Badge component created
- [x] PerformanceTag component created
- [x] StockRow component created
- [x] StockTable component created
- [x] Dashboard displays real-time data
- [x] Loading and error states working

### Phase 3 (NEXT - In Progress)
- [ ] FilterBar component
- [ ] Time period filters
- [ ] Sector dropdown
- [ ] Market cap selector
- [ ] Sort options
- [ ] URL-based state management

---

**Remember:** Keep this document updated with important context, decisions, and reminders that will help in future sessions!
