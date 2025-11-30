# 🚀 Quick Start Guide - CodeGuard Frontend

## Prerequisites Check ✅

Before you begin, ensure you have:
- [x] Node.js 18+ installed (`node --version`)
- [x] npm or yarn installed (`npm --version`)
- [x] Git installed (for deployment)

## Installation (Already Done! ✨)

Dependencies have been installed successfully.

## Run Development Server

```bash
npm run dev
```

Then open: **http://localhost:3000**

## Build for Production

```bash
npm run build
```

## Deploy to Vercel (Free Tier)

### Option 1: Vercel CLI (Fastest)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Follow prompts, then deploy to production:
   ```bash
   vercel --prod
   ```

### Option 2: GitHub Integration (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - CodeGuard frontend"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click "Import Git Repository"
   - Select your repository
   - Vercel will auto-detect Next.js settings

3. **Add Environment Variable:**
   - In Vercel project settings → Environment Variables
   - Add: `NEXT_PUBLIC_API_BASE_URL` = `https://code-review-and-bug-generator-backend-2.onrender.com`

4. **Deploy:**
   - Click "Deploy"
   - Your app will be live at `https://your-project.vercel.app`

## Environment Variables

Make sure `.env.local` contains:

```env
NEXT_PUBLIC_API_BASE_URL=https://code-review-and-bug-generator-backend-2.onrender.com
```

## Folder Structure Overview

```
├── src/
│   ├── app/              # Pages (Next.js App Router)
│   │   ├── page.tsx      # Home/Dashboard
│   │   ├── analyze/      # Code Analysis
│   │   ├── inject-bugs/  # Bug Injection
│   │   └── metrics/      # Metrics Dashboard
│   ├── components/       # Reusable UI Components
│   ├── services/         # API Integration
│   ├── types/           # TypeScript Types
│   └── styles/          # Global CSS
├── public/              # Static Assets
├── package.json         # Dependencies
└── next.config.js       # Next.js Config
```

## Features Implemented ✨

- ✅ **Perplexity-Style UI** - Dark theme with smooth gradients
- ✅ **Pipeline Loader Animation** - Multi-step thinking animation
- ✅ **Glassmorphism Design** - Frosted glass effects
- ✅ **Monaco Editor** - VS Code-like code editor
- ✅ **Framer Motion** - Smooth animations
- ✅ **Code Analysis** - AI-powered bug detection
- ✅ **Bug Injection** - Test with intentional bugs
- ✅ **Metrics Dashboard** - Quality scores and charts
- ✅ **Fully Responsive** - Mobile, tablet, desktop

## Testing the Application

1. **Start dev server:**
   ```bash
   npm run dev
   ```

2. **Test Code Analysis:**
   - Navigate to `/analyze`
   - Paste sample code or use the default
   - Click "Analyze Code"
   - Watch the pipeline animation
   - View results with severity filtering

3. **Test Bug Injection:**
   - Navigate to `/inject-bugs`
   - Configure bug type and severity
   - Click "Inject Bugs"
   - Compare original vs buggy code

4. **Test Metrics:**
   - Navigate to `/metrics`
   - Paste code and click "Get Metrics"
   - View quality scores and distributions

## Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
npx kill-port 3000
# Then run dev server again
npm run dev
```

### Build errors
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Monaco Editor not loading
- Ensure `next.config.js` has TTF loader configuration (already included)

### API timeout
- Backend may take 3-30 seconds to respond
- Timeout is set to 60 seconds in `api.ts`

## Customization

### Change API URL
Edit `.env.local`:
```env
NEXT_PUBLIC_API_BASE_URL=https://your-backend-url.com
```

### Modify Theme Colors
Edit `tailwind.config.ts` → `theme.extend.colors`

### Add New Pages
1. Create folder in `src/app/[page-name]`
2. Add `page.tsx` file
3. Update `Sidebar.tsx` navigation

## Performance Tips

- ✅ Automatic code splitting (Next.js)
- ✅ Optimized images (Next.js Image)
- ✅ Server-side rendering enabled
- ✅ Production build minified
- ✅ Vercel Edge Network CDN

## Next Steps

1. ✅ Run `npm run dev` to test locally
2. ✅ Test all features (analyze, inject, metrics)
3. ✅ Deploy to Vercel
4. ✅ Share your live URL!

## Support

- 📖 Full README: See `README.md`
- 🐛 Issues: Open GitHub issue
- 📧 Questions: Check documentation

---

**You're all set! 🎉**

Run `npm run dev` and start analyzing code with AI!
