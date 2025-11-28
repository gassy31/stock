# 📈 US Stock Market – Top Performers Web Application  
### **Product Requirements Document (PRD)**

---

## **1. Product Overview**

This project is a **web-based application** that displays the **best-performing U.S. stocks**, updated frequently.  
Users can browse a ranked list, filter performance metrics, and click any stock to open a **detailed stock information page**.

Primary goals:

- Fast, intuitive, professional-grade dashboard  
- Beautiful, modern UI  
- Smooth navigation and clear financial insights  
- Simple API and scalable architecture  

---

## **2. Target Users**

### **Primary Users**
- Retail and beginner investors  
- Intermediate traders  
- Students learning finance  

### **Secondary Users**
- Content creators  
- Analysts who need quick performance checks  

---

## **3. Core Features**

---

### **3.1 Dashboard – Top Performing Stocks**

Displays `Top 50` stocks by default.

**Features:**
- Real-time or near real-time updates  
- Performance filters:
  - `1D, 5D, 1M, 3M, 6M, 1Y`
- Filtering by:
  - Sector (Tech, Energy, Finance, etc.)
  - Market cap range  
- Sorting by:
  - % Change  
  - Price  
  - Volume  
  - Market Cap  
- Infinite scroll / pagination  
- Mini sparkline charts for each stock  

**Each stock row shows:**
- Ticker (AAPL)  
- Company Name  
- Price  
- Daily % Change (green/red)  
- Volume  
- Market Cap  
- Sector Tag  
- Mini sparkline chart (7–14 days)  

---

### **3.2 Stock Details Page**

When a stock is clicked, user navigates to a detailed view including:

#### **1. Stock Header**
- Ticker + Company name  
- Current price  
- Price % change  
- Pre-market / after-hours indicator  

#### **2. Interactive Chart**
- Line & candlestick  
- Ranges: `1D, 1W, 1M, 6M, 1Y, 5Y`  
- Indicators: `SMA 50`, `SMA 200`, `Volume`  

#### **3. Fundamentals**
- Market Cap  
- P/E Ratio  
- EPS  
- Dividend Yield  
- 52W High / Low  
- Beta  
- Shares Outstanding  

#### **4. Performance Summary**
- % Change for all ranges  
- Compared to S&P 500  

#### **5. Company Profile**
- Sector & Industry  
- Business summary  
- CEO  
- Headquarters  
- Company website  

#### **6. Latest News**
- 4–8 articles  
- Headline, source, time  

#### **7. Analyst Ratings (optional/Phase 2)**
- Buy / Hold / Sell distribution  
- Consensus target price  

---

### **3.3 Global Search**

Search by ticker or company name.  
Auto-complete results appear instantly.

---

### **3.4 Watchlist (Phase 2)**

- Add/remove stocks  
- Stored in browser LocalStorage  

---

## **4. Architecture Recommendation**

---

### **Frontend**
- Framework: **Next.js (recommended)**  
- Styling: **TailwindCSS**  
- Charts: **Recharts or TradingView lightweight-charts**  
- State & Data Fetching: **React Query**  

### **Backend**
- **Next.js API Routes** or Node.js + Express  
- Data caching (Redis recommended)  
- Cron jobs for periodic refresh  

### **Data Providers**
- Polygon.io (best)  
- Finnhub  
- AlphaVantage  
- Yahoo Finance (less reliable, free)  

### **Caching Strategy**
- List refresh interval: **2–5 minutes**  
- Stock details refresh: **15–120 seconds**  

---

## **5. API Design**

### **GET /stocks/top**
Filters:
