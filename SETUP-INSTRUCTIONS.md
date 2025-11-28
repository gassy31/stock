# Setup Instructions - US Stock Market Application

**Created:** 2025-11-27

---

## ⚠️ Prerequisites

Before starting development, you need to install Node.js and npm.

### Current Status
❌ Node.js is **NOT** installed on this system.

---

## 📦 Install Node.js

Choose one of the following methods:

### Option 1: Homebrew (Recommended for macOS)

```bash
# Install Homebrew if not already installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node

# Verify installation
node --version  # Should show v18.x.x or higher
npm --version   # Should show 9.x.x or higher
```

### Option 2: Official Installer

1. Visit https://nodejs.org/
2. Download the **LTS (Long Term Support)** version
3. Run the installer
4. Follow the installation wizard
5. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Option 3: nvm (Node Version Manager)

```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Restart your terminal or run:
source ~/.bash_profile  # or ~/.zshrc for zsh

# Install Node.js LTS
nvm install --lts

# Use the LTS version
nvm use --lts

# Verify
node --version
npm --version
```

---

## 🚀 Once Node.js is Installed

### Step 1: Navigate to Project Directory

```bash
cd /Users/gu/Documents/Projects/Stocks
```

### Step 2: Initialize Next.js Project

```bash
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"
```

**Options explanation:**
- `.` - Install in current directory
- `--typescript` - Use TypeScript
- `--tailwind` - Include TailwindCSS
- `--app` - Use App Router (Next.js 13+)
- `--no-src-dir` - Don't create src/ folder
- `--import-alias "@/*"` - Set import alias to @/*

### Step 3: Install Additional Dependencies

```bash
# Core dependencies
npm install @tanstack/react-query yahoo-finance2 recharts lightweight-charts axios clsx tailwind-merge lucide-react date-fns

# Dev dependencies
npm install -D prettier prettier-plugin-tailwindcss
```

### Step 4: Verify Installation

```bash
# Start the development server
npm run dev

# Open browser to http://localhost:3000
```

You should see the Next.js welcome page.

---

## 📋 What Happens During Installation

### Files/Folders Created by create-next-app:
```
/Users/gu/Documents/Projects/Stocks/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   ├── globals.css          # Global styles
│   └── favicon.ico
├── public/
├── node_modules/            # Dependencies (auto-generated)
├── .gitignore
├── .eslintrc.json
├── next.config.js
├── package.json
├── package-lock.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
└── README.md                # (will be overwritten by us)
```

### Files We Already Created:
```
├── docs/
│   ├── prd.md
│   ├── ROADMAP.md
│   └── ARCHITECTURE.md
├── TODO.md
├── MEMORY.md
└── SETUP-INSTRUCTIONS.md    # This file
```

---

## ✅ Post-Installation Checklist

After running the installation:

- [ ] Node.js installed (v18+ recommended)
- [ ] npm installed (v9+)
- [ ] Next.js project initialized
- [ ] All dependencies installed
- [ ] Dev server runs (`npm run dev`)
- [ ] Browser shows Next.js page at localhost:3000
- [ ] Update TODO.md to mark tasks complete
- [ ] Update MEMORY.md with installation date
- [ ] Continue to Phase 0 remaining tasks

---

## 🆘 Troubleshooting

### "command not found: npx"
- Node.js is not installed or not in PATH
- Solution: Install Node.js using one of the methods above

### "Permission denied" errors
- You may need to run commands with sudo (not recommended)
- Better solution: Fix npm permissions
  ```bash
  mkdir ~/.npm-global
  npm config set prefix '~/.npm-global'
  echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bash_profile
  source ~/.bash_profile
  ```

### Port 3000 already in use
- Another service is using port 3000
- Solution: Kill the process or use a different port
  ```bash
  # Use different port
  npm run dev -- -p 3001
  ```

### Installation hangs or is very slow
- Network issues or npm registry slow
- Solution: Try using yarn instead
  ```bash
  npm install -g yarn
  yarn create next-app . --typescript
  ```

---

## 📞 Need Help?

If you encounter issues:

1. Check Node.js version: `node --version` (need 18+)
2. Check npm version: `npm --version` (need 9+)
3. Try clearing npm cache: `npm cache clean --force`
4. Delete node_modules and reinstall: `rm -rf node_modules && npm install`
5. Check the official Next.js docs: https://nextjs.org/docs

---

## ⏭️ Next Steps

Once setup is complete:

1. ✅ Mark setup tasks as complete in TODO.md
2. ✅ Update MEMORY.md with installation notes
3. ➡️ Continue with Phase 0: Create folder structure
4. ➡️ Configure Tailwind with custom colors
5. ➡️ Set up React Query provider
6. ➡️ Create basic header component
7. ➡️ Verify dev server shows header

See TODO.md for the complete task list.

---

**Document Status:** Reference guide - keep for troubleshooting
