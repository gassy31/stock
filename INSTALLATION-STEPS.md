# Installation Steps - US Stock Market Application

**Created:** 2025-11-27

---

## ⚠️ Important: You Need Administrator Access

To install Node.js on your Mac, you'll need administrator privileges. This requires entering your password.

---

## 🚀 Quick Installation (2 Simple Steps)

### Step 1: Install Node.js

Open Terminal and run:

```bash
cd /Users/gu/Documents/Projects/Stocks
./install-node.sh
```

**What happens:**
- Installs Homebrew (package manager for macOS)
- Installs Node.js and npm
- Verifies installation
- You'll be asked for your password (this is normal and safe)

### Step 2: Setup Project

After Step 1 completes, run:

```bash
./setup-project.sh
```

**What happens:**
- Initializes Next.js project with TypeScript and Tailwind
- Installs all required dependencies
- Creates complete folder structure
- Sets up the project for development

---

## 🎯 What You'll Be Asked

### During Homebrew Installation:
1. **Password:** Your Mac login password (required for installation)
2. **Press RETURN/ENTER:** To confirm installation

### During Next.js Setup:
- The script handles all options automatically
- Just wait for completion (~2-5 minutes depending on internet speed)

---

## ✅ Verification

After both scripts complete, verify everything works:

```bash
# Check Node.js
node --version  # Should show v18.x or higher

# Check npm
npm --version   # Should show v9.x or higher

# Start development server
npm run dev
```

Then open your browser to: **http://localhost:3000**

You should see the Next.js welcome page!

---

## 🆘 If Something Goes Wrong

### "Permission denied" when running script
```bash
chmod +x install-node.sh
chmod +x setup-project.sh
```

### "command not found: node" after installation
Close your terminal and open a new one, then try again.

### Installation hangs or fails
1. Press Ctrl+C to cancel
2. Try the manual installation below

---

## 📋 Manual Installation (If Scripts Don't Work)

### 1. Install Homebrew Manually

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Follow the prompts and enter your password when asked.

### 2. Add Homebrew to PATH (Apple Silicon Macs only)

```bash
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"
```

### 3. Install Node.js

```bash
brew install node
```

### 4. Verify

```bash
node --version
npm --version
```

### 5. Initialize Next.js Project

```bash
cd /Users/gu/Documents/Projects/Stocks
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*" --eslint
```

Answer the prompts:
- TypeScript: Yes
- ESLint: Yes
- Tailwind CSS: Yes
- `src/` directory: No
- App Router: Yes
- Import alias: Yes (@/*)

### 6. Install Dependencies

```bash
npm install @tanstack/react-query yahoo-finance2 recharts lightweight-charts axios clsx tailwind-merge lucide-react date-fns
npm install -D prettier prettier-plugin-tailwindcss
```

### 7. Create Folder Structure

```bash
mkdir -p app/api/stocks/{top,search,[ticker]/{quote,chart,news}}
mkdir -p app/stock/[ticker]
mkdir -p components/{dashboard,stock-details,search,common,providers}
mkdir -p lib/{yahoo-finance,cache,utils}
mkdir -p types hooks
```

### 8. Start Dev Server

```bash
npm run dev
```

---

## 🎉 Next Steps After Installation

Once installation is complete:

1. ✅ Update TODO.md - Mark installation tasks as complete
2. ✅ Update MEMORY.md - Add installation date and notes
3. ➡️ Continue with Phase 0 development tasks
4. ➡️ Claude will configure Tailwind and create components

---

## 📞 Need Help?

If you encounter issues:

1. **Check Node.js version:** Must be v18 or higher
2. **Restart terminal:** Close and open a new terminal window
3. **Check internet connection:** Downloads require stable internet
4. **Verify disk space:** Need ~500MB free space

---

**Ready?** Run the installation script and let Claude know when it's done!

```bash
cd /Users/gu/Documents/Projects/Stocks
./install-node.sh
```
