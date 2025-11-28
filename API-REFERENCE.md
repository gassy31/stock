# API Reference - US Stock Market Application

**Last Updated:** 2025-11-27

---

## Base URL

```
http://localhost:3000/api
```

---

## Endpoints

### 1. Get Top Performing Stocks

**GET** `/stocks/top`

Returns a list of top-performing stocks with filtering and sorting options.

**Query Parameters:**
- `limit` (optional, default: 50) - Number of stocks to return
- `period` (optional, default: '1D') - Time period: `1D`, `5D`, `1M`, `3M`, `6M`, `1Y`
- `sector` (optional, default: 'All') - Filter by sector
- `sortBy` (optional, default: 'changePercent') - Sort by: `changePercent`, `price`, `volume`, `marketCap`

**Example:**
```bash
curl 'http://localhost:3000/api/stocks/top?limit=10&period=1D&sortBy=changePercent'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "stocks": [
      {
        "ticker": "AAPL",
        "companyName": "Apple Inc.",
        "price": 181.50,
        "change": 2.45,
        "changePercent": 1.37,
        "volume": 50234000,
        "marketCap": 2850000000000,
        "sector": "Technology"
      }
    ],
    "total": 10,
    "period": "1D",
    "sector": "All",
    "sortBy": "changePercent"
  },
  "timestamp": 1700000000000,
  "cached": false
}
```

---

### 2. Search Stocks

**GET** `/stocks/search`

Search for stocks by ticker symbol or company name.

**Query Parameters:**
- `q` (required) - Search query (ticker or company name)
- `limit` (optional, default: 10) - Number of results to return

**Example:**
```bash
curl 'http://localhost:3000/api/stocks/search?q=apple&limit=5'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "results": [
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "exchange": "NASDAQ",
        "type": "Equity"
      }
    ],
    "query": "apple",
    "total": 1
  },
  "timestamp": 1700000000000
}
```

---

### 3. Get Stock Details

**GET** `/stocks/[ticker]`

Get detailed information about a specific stock.

**Path Parameters:**
- `ticker` (required) - Stock ticker symbol (e.g., AAPL, MSFT)

**Example:**
```bash
curl 'http://localhost:3000/api/stocks/AAPL'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "stock": {
      "ticker": "AAPL",
      "companyName": "Apple Inc.",
      "price": 181.50,
      "change": 2.45,
      "changePercent": 1.37,
      "volume": 50234000,
      "marketCap": 2850000000000,
      "sector": "Technology",
      "industry": "Consumer Electronics",
      "previousClose": 179.05,
      "open": 180.00,
      "dayLow": 179.50,
      "dayHigh": 182.00,
      "fiftyTwoWeekLow": 140.00,
      "fiftyTwoWeekHigh": 199.00,
      "peRatio": 28.5,
      "eps": 6.42,
      "dividendYield": 0.52,
      "beta": 1.25,
      "sharesOutstanding": 15700000000,
      "description": "Apple Inc. designs, manufactures, and markets smartphones...",
      "ceo": "Tim Cook",
      "headquarters": "Cupertino, CA, USA",
      "website": "https://www.apple.com"
    }
  },
  "timestamp": 1700000000000
}
```

---

### 4. Get Stock Quote

**GET** `/stocks/[ticker]/quote`

Get real-time quote for a specific stock (cached for 30 seconds).

**Path Parameters:**
- `ticker` (required) - Stock ticker symbol

**Example:**
```bash
curl 'http://localhost:3000/api/stocks/AAPL/quote'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "quote": {
      "ticker": "AAPL",
      "price": 181.50,
      "change": 2.45,
      "changePercent": 1.37,
      "volume": 50234000,
      "previousClose": 179.05,
      "open": 180.00,
      "dayLow": 179.50,
      "dayHigh": 182.00,
      "timestamp": 1700000000000
    }
  },
  "timestamp": 1700000000000,
  "cached": false
}
```

---

### 5. Get Stock Chart Data

**GET** `/stocks/[ticker]/chart`

Get historical price data for charting.

**Path Parameters:**
- `ticker` (required) - Stock ticker symbol

**Query Parameters:**
- `range` (optional, default: '1M') - Time range: `1D`, `5D`, `1M`, `3M`, `6M`, `1Y`, `3Y`, `5Y`

**Example:**
```bash
curl 'http://localhost:3000/api/stocks/AAPL/chart?range=1M'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "ticker": "AAPL",
    "range": "1M",
    "data": [
      {
        "timestamp": 1700000000000,
        "date": "2023-11-15T00:00:00.000Z",
        "open": 180.00,
        "high": 182.50,
        "low": 179.00,
        "close": 181.50,
        "volume": 50000000
      }
    ],
    "indicators": {
      "sma50": [180.5, 181.0, 181.5],
      "sma200": [175.0, 175.5, 176.0]
    },
    "currency": "USD",
    "timezone": "America/New_York"
  },
  "timestamp": 1700000000000
}
```

---

### 6. Get Stock News

**GET** `/stocks/[ticker]/news`

Get latest news articles for a specific stock.

**Path Parameters:**
- `ticker` (required) - Stock ticker symbol

**Query Parameters:**
- `limit` (optional, default: 8) - Number of articles to return

**Example:**
```bash
curl 'http://localhost:3000/api/stocks/AAPL/news?limit=5'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "news": [
      {
        "id": "unique-id",
        "title": "Apple Announces New Product",
        "publisher": "Reuters",
        "link": "https://example.com/article",
        "publishedAt": "2023-11-15T10:00:00.000Z",
        "thumbnail": "https://example.com/image.jpg"
      }
    ],
    "ticker": "AAPL",
    "total": 5
  },
  "timestamp": 1700000000000
}
```

---

## Error Responses

All endpoints return errors in this format:

```json
{
  "success": false,
  "error": "Failed to fetch stock quote",
  "message": "Detailed error message",
  "timestamp": 1700000000000
}
```

**HTTP Status Codes:**
- `200` - Success
- `400` - Bad Request (missing required parameters)
- `500` - Server Error (Yahoo Finance API failure)

---

## Caching

All endpoints implement caching with the following TTLs:

| Endpoint | Cache TTL |
|----------|-----------|
| `/stocks/top` | 2 minutes |
| `/stocks/search` | 5 minutes |
| `/stocks/[ticker]` | 5 minutes |
| `/stocks/[ticker]/quote` | 30 seconds |
| `/stocks/[ticker]/chart` | 15 minutes |
| `/stocks/[ticker]/news` | 5 minutes |

Cached responses include `"cached": true` in the response.

---

## Rate Limiting

Currently no rate limiting is implemented. Yahoo Finance may impose its own rate limits.

---

## Notes

- All prices are in USD
- Timestamps are in Unix milliseconds
- The API uses Yahoo Finance as the data provider
- Network connectivity required for Yahoo Finance API calls
