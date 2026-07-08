# .NET Interview Guide 🧑‍💻

Інтерактивний довідник питань для .NET інтерв'ю — Junior, Middle, Senior.

## Функції
- 📋 Список питань із пошуком та фільтрами
- ⚡ Режим флеш-карток (питання → перевернути → відповідь)
- ✅ Відстеження прогресу (зберігається в localStorage)
- 🌙 Темна / світла тема
- 📂 Фільтр по рівню та категорії

## Локальний запуск

```bash
npm install
npm run dev
```

## Деплой на Vercel (безкоштовно)

### Варіант 1 — через GitHub (рекомендовано)

1. Завантажте код на GitHub:
```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/dotnet-interview.git
git push -u origin main
```

2. Зайдіть на vercel.com → Sign in with GitHub
3. "Add New Project" → оберіть репозиторій
4. Vercel автоматично виявить Vite → Deploy ✅

### Варіант 2 — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Варіант 3 — drag & drop

```bash
npm run build
```
Перетягніть папку dist/ на vercel.com/new

## Структура

src/
  data.js   — всі питання та відповіді
  App.jsx   — головний компонент
  index.css — стилі
