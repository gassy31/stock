#!/bin/bash

# US Stock Market App - Project Setup Script
# Run this AFTER Node.js is installed

set -e  # Exit on error

echo "=================================="
echo "US Stock Market App - Setup"
echo "=================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
  echo "❌ Node.js is not installed!"
  echo "Please run ./install-node.sh first"
  exit 1
fi

echo "✅ Node.js detected: $(node --version)"
echo "✅ npm detected: $(npm --version)"
echo ""

# Navigate to project directory
cd /Users/gu/Documents/Projects/Stocks

echo "📦 Step 1: Initializing Next.js project..."
echo ""

# Initialize Next.js with all options
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*" --eslint --yes

echo ""
echo "✅ Next.js project initialized!"
echo ""

echo "📦 Step 2: Installing additional dependencies..."
echo ""

# Install core dependencies
npm install @tanstack/react-query yahoo-finance2 recharts lightweight-charts axios clsx tailwind-merge lucide-react date-fns

# Install dev dependencies
npm install -D prettier prettier-plugin-tailwindcss

echo ""
echo "✅ All dependencies installed!"
echo ""

echo "📁 Step 3: Creating folder structure..."
echo ""

# Create folder structure
mkdir -p app/api/stocks/top
mkdir -p app/api/stocks/search
mkdir -p app/api/stocks/\[ticker\]/quote
mkdir -p app/api/stocks/\[ticker\]/chart
mkdir -p app/api/stocks/\[ticker\]/news
mkdir -p app/stock/\[ticker\]
mkdir -p components/dashboard
mkdir -p components/stock-details
mkdir -p components/search
mkdir -p components/common
mkdir -p components/providers
mkdir -p lib/yahoo-finance
mkdir -p lib/cache
mkdir -p lib/utils
mkdir -p types
mkdir -p hooks

echo "✅ Folder structure created!"
echo ""

echo "=================================="
echo "✅ Setup Complete!"
echo "=================================="
echo ""
echo "📋 Project is ready for development!"
echo ""
echo "To start the dev server:"
echo "  npm run dev"
echo ""
echo "Then open: http://localhost:3000"
echo ""
