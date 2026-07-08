import { useState, useEffect, useMemo } from "react";
import { QA, CATEGORIES, LEVELS } from "./data";
import { Search, Sun, Moon, BookOpen, Layers, CheckCircle2, Circle, RotateCcw, ChevronDown, ChevronUp, X, Zap } from "lucide-react";

const STORAGE_KEY = "dotnet_interview_progress";

function useTheme() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("dotnet_theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    localStorage.setItem("dotnet_theme", dark ? "dark" : "light");
  }, [dark]);
  return [dark, setDark];
}

function useProgress() {
  const [done, setDone] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")); }
    catch { return new Set(); }
  });
  const toggle = (id) => setDone(prev => {
    const next = new Set(prev);
    next.has(id) ? next.delete(id) : next.add(id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
    return next;
  });
  return [done, toggle];
}

// Markdown-lite renderer
function renderMarkdown(text) {
  const lines = text.split("\n");
  const result = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (line.startsWith("```")) {
      const lang = line.slice(3);
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      result.push(<pre key={i} className="code-block"><code>{codeLines.join("\n")}</code></pre>);
      i++;
      continue;
    }
    const inlineText = line.replace(/\*\*(.*?)\*\*/g, (_, t) => `<b>${t}</b>`)
      .replace(/`([^`]+)`/g, (_, t) => `<code class="inline-code">${t}</code>`);
    if (line.startsWith("• ")) {
      const items = [];
      while (i < lines.length && lines[i].startsWith("• ")) {
        const li = lines[i].slice(2).replace(/\*\*(.*?)\*\*/g, (_, t) => `<b>${t}</b>`)
          .replace(/`([^`]+)`/g, (_, t) => `<code class="inline-code">${t}</code>`);
        items.push(<li key={i} dangerouslySetInnerHTML={{ __html: li }} />);
        i++;
      }
      result.push(<ul key={`ul-${i}`}>{items}</ul>);
      continue;
    }
    result.push(<p key={i} dangerouslySetInnerHTML={{ __html: inlineText }} />);
    i++;
  }
  return result;
}

// ─── Flash card view ──────────────────────────────────────
function FlashCard({ item, onNext, onPrev, index, total, done, onToggle }) {
  const [flipped, setFlipped] = useState(false);
  useEffect(() => setFlipped(false), [item.id]);

  return (
    <div className="flashcard-wrap">
      <div className="flashcard-nav-top">
        <span className="flashcard-counter">{index + 1} / {total}</span>
        <span className={`level-pill level-${item.level.toLowerCase()}`}>{item.level}</span>
        <span className="cat-tag">{item.cat}</span>
      </div>

      <div className={`flashcard ${flipped ? "flipped" : ""}`} onClick={() => setFlipped(f => !f)}>
        <div className="flashcard-inner">
          <div className="flashcard-front">
            <div className="card-label">Питання</div>
            <div className="card-q">{item.q}</div>
            <div className="card-hint">натисніть щоб побачити відповідь</div>
          </div>
          <div className="flashcard-back">
            <div className="card-label">Відповідь</div>
            <div className="card-a">{renderMarkdown(item.a)}</div>
          </div>
        </div>
      </div>

      <div className="flashcard-actions">
        <button className="btn-ghost" onClick={onPrev}>← Назад</button>
        <button
          className={`btn-check ${done ? "checked" : ""}`}
          onClick={() => onToggle(item.id)}
        >
          {done ? <CheckCircle2 size={16} /> : <Circle size={16} />}
          {done ? "Вивчено" : "Позначити"}
        </button>
        <button className="btn-ghost" onClick={onNext}>Далі →</button>
      </div>
    </div>
  );
}

// ─── QA accordion item ────────────────────────────────────
function QAItem({ item, done, onToggle }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`qa-item ${open ? "open" : ""} ${done ? "is-done" : ""}`}>
      <div className="qa-header" onClick={() => setOpen(o => !o)}>
        <button
          className={`check-btn ${done ? "checked" : ""}`}
          onClick={e => { e.stopPropagation(); onToggle(item.id); }}
          aria-label={done ? "Позначити як невивчене" : "Позначити як вивчене"}
        >
          {done ? <CheckCircle2 size={18} /> : <Circle size={18} />}
        </button>
        <span className={`level-pill level-${item.level.toLowerCase()}`}>{item.level}</span>
        <span className="cat-tag">{item.cat}</span>
        <span className="qa-q">{item.q}</span>
        {open ? <ChevronUp size={16} className="chevron" /> : <ChevronDown size={16} className="chevron" />}
      </div>
      {open && (
        <div className="qa-answer">
          {renderMarkdown(item.a)}
        </div>
      )}
    </div>
  );
}

// ─── Progress bar ─────────────────────────────────────────
function ProgressBar({ done, total, level }) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return (
    <div className="progress-block">
      <div className="progress-label">
        <span>{level}</span>
        <span>{done}/{total} ({pct}%)</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────
export default function App() {
  const [dark, setDark] = useTheme();
  const [done, toggleDone] = useProgress();
  const [view, setView] = useState("list"); // "list" | "flash"
  const [search, setSearch] = useState("");
  const [activeLevel, setActiveLevel] = useState("Всі");
  const [activeCat, setActiveCat] = useState("Всі");
  const [flashIndex, setFlashIndex] = useState(0);
  const [showStats, setShowStats] = useState(false);

  const filtered = useMemo(() => QA.filter(item => {
    const lvl = activeLevel === "Всі" || item.level === activeLevel;
    const cat = activeCat === "Всі" || item.cat === activeCat;
    const s = search.toLowerCase();
    const txt = !s || item.q.toLowerCase().includes(s) || item.a.toLowerCase().includes(s) || item.cat.toLowerCase().includes(s);
    return lvl && cat && txt;
  }), [activeLevel, activeCat, search]);

  const flashItem = filtered[flashIndex] || null;

  const resetProgress = () => {
    if (confirm("Скинути весь прогрес?")) {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">🧑‍💻</span>
            <div>
              <div className="logo-title">.NET Interview</div>
              <div className="logo-sub">Junior · Middle · Senior</div>
            </div>
          </div>
          <div className="header-actions">
            <button className={`view-btn ${view === "list" ? "active" : ""}`} onClick={() => setView("list")}>
              <Layers size={16} /> Список
            </button>
            <button className={`view-btn ${view === "flash" ? "active" : ""}`} onClick={() => { setView("flash"); setFlashIndex(0); }}>
              <Zap size={16} /> Флеш-карти
            </button>
            <button className="icon-btn" onClick={() => setShowStats(s => !s)} title="Статистика">
              <BookOpen size={18} />
            </button>
            <button className="icon-btn" onClick={() => setDark(d => !d)} title="Тема">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>

        {/* Stats panel */}
        {showStats && (
          <div className="stats-panel">
            <div className="stats-header">
              <span>Прогрес</span>
              <button className="icon-btn sm" onClick={resetProgress}><RotateCcw size={14} /></button>
            </div>
            {LEVELS.map(lvl => {
              const items = QA.filter(q => q.level === lvl);
              const doneCount = items.filter(q => done.has(q.id)).length;
              return <ProgressBar key={lvl} level={lvl} done={doneCount} total={items.length} />;
            })}
            <ProgressBar level="Всього" done={done.size} total={QA.length} />
          </div>
        )}
      </header>

      {/* Filters */}
      <div className="filters-bar">
        <div className="search-wrap">
          <Search size={16} className="search-icon" />
          <input
            className="search-input"
            placeholder="Пошук питань..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch("")}><X size={14} /></button>
          )}
        </div>
        <div className="filter-row">
          {["Всі", ...LEVELS].map(lvl => (
            <button key={lvl} className={`filter-chip ${activeLevel === lvl ? "active level-chip-" + lvl.toLowerCase() : ""}`}
              onClick={() => setActiveLevel(lvl)}>{lvl}</button>
          ))}
        </div>
        <div className="filter-row">
          {["Всі", ...CATEGORIES].map(cat => (
            <button key={cat} className={`filter-chip sm ${activeCat === cat ? "active" : ""}`}
              onClick={() => setActiveCat(cat)}>{cat}</button>
          ))}
        </div>
        <div className="results-count">{filtered.length} питань</div>
      </div>

      {/* Content */}
      <main className="main">
        {view === "list" ? (
          <div className="qa-list">
            {filtered.length === 0 ? (
              <div className="empty">Нічого не знайдено 🔍</div>
            ) : filtered.map(item => (
              <QAItem key={item.id} item={item} done={done.has(item.id)} onToggle={toggleDone} />
            ))}
          </div>
        ) : (
          filtered.length === 0 ? (
            <div className="empty">Нічого не знайдено 🔍</div>
          ) : (
            <FlashCard
              item={flashItem}
              index={flashIndex}
              total={filtered.length}
              done={done.has(flashItem?.id)}
              onToggle={toggleDone}
              onNext={() => setFlashIndex(i => (i + 1) % filtered.length)}
              onPrev={() => setFlashIndex(i => (i - 1 + filtered.length) % filtered.length)}
            />
          )
        )}
      </main>
    </div>
  );
}
