# .NET Interview Guide 🧑‍💻

An interactive interview question guide for .NET interviews — Junior, Middle, Senior.

## Features
- 📋 Question list with search and filters
- ⚡ Flashcard mode (question → flip → answer)
- ✅ Progress tracking (saved in localStorage)
- 🌙 Dark / light theme
- 📂 Filter by level and category

## Local Run

```bash
npm install
npm run dev
```

## Deploy to Vercel (Free)

### Option 1 — via GitHub (recommended)

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/dotnet-interview.git
git push -u origin main
```

2. Go to `vercel.com` → **Sign in with GitHub**
3. Click **Add New Project** → choose your repository
4. Vercel will automatically detect Vite → **Deploy** ✅

### Option 2 — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option 3 — Drag & Drop

```bash
npm run build
```
Drag the `dist/` folder to `vercel.com/new`.

## Structure

src/
  data.js   — all questions and answers
  App.jsx   — main component
  index.css — styles
