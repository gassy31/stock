#!/bin/bash

# US Stock Market App - Node.js Installation Script
# This script will install Homebrew and Node.js

set -e  # Exit on error

echo "=================================="
echo "Node.js Installation Script"
echo "=================================="
echo ""

# Check if running on macOS
if [[ "$OSTYPE" != "darwin"* ]]; then
  echo "❌ This script is for macOS only"
  exit 1
fi

echo "📦 Step 1: Installing Homebrew..."
echo "You may be prompted for your password (this is normal)"
echo ""

# Install Homebrew
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

echo ""
echo "✅ Homebrew installed!"
echo ""

# Check if we need to add Homebrew to PATH (Apple Silicon Macs)
if [[ -d "/opt/homebrew/bin" ]]; then
  echo "🔧 Adding Homebrew to PATH..."
  echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
  eval "$(/opt/homebrew/bin/brew shellenv)"
fi

echo "📦 Step 2: Installing Node.js..."
brew install node

echo ""
echo "✅ Node.js installed!"
echo ""

# Verify installation
echo "📋 Verifying installation..."
NODE_VERSION=$(node --version)
NPM_VERSION=$(npm --version)

echo "✅ Node.js version: $NODE_VERSION"
echo "✅ npm version: $NPM_VERSION"
echo ""

echo "=================================="
echo "✅ Installation Complete!"
echo "=================================="
echo ""
echo "Next steps:"
echo "1. Close this terminal and open a new one"
echo "2. Navigate to: cd /Users/gu/Documents/Projects/Stocks"
echo "3. Run the project setup: ./setup-project.sh"
echo ""
