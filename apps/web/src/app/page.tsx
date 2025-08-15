
"use client";
import styles from "./page.module.css";
import { useState, useEffect } from "react";
import TaskList from "./components/TaskList";
import TaskInput from "./components/TaskInput";
import { Task } from "./types";

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [uiMode, setUiMode] = useState<"modern" | "minimal">("modern");

  // Set initial theme on mount
  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", prefersDark);
  }, []);

  // Update <html> class when theme changes
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // --- Task CRUD UI with local state mocks ---
  const [tasks, setTasks] = useState<Task[]>([]);
  const [orderBy, setOrderBy] = useState<"created" | "completed">("created");

  const sortedTasks = [...tasks].sort((a, b) => {
    if (orderBy === "created") {
      return b.createdAt - a.createdAt;
    } else {
      // Completed date: incomplete tasks go last, completed tasks sorted by completedAt desc
      if (a.completed && b.completed) {
        return (b.completedAt ?? 0) - (a.completedAt ?? 0);
      }
      if (a.completed) return -1;
      if (b.completed) return 1;
      return b.createdAt - a.createdAt;
    }
  });
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  const addTask = () => {
    if (input.trim()) {
      setTasks((prev) => [
        {
          id: Date.now().toString(),
          text: input.trim(),
          completed: false,
          createdAt: Date.now(),
        },
        ...prev,
      ]);
      setInput("");
    }
  };

  const deleteTask = (id: string) => setTasks((prev) => prev.filter((t) => t.id !== id));
  const toggleTask = (id: string) => setTasks((prev) => prev.map((t) => {
    if (t.id !== id) return t;
    if (!t.completed) {
      // Mark as completed, set timestamp
      return { ...t, completed: true, completedAt: Date.now() };
    } else {
      // Unmark, remove timestamp
  const updated = { ...t, completed: false };
  delete updated.completedAt;
  return updated;
    }
  }));
  const startEdit = (id: string, text: string) => { setEditingId(id); setEditText(text); };
  const saveEdit = (id: string) => {
    setTasks((prev) => prev.map((t) => t.id === id ? { ...t, text: editText } : t));
    setEditingId(null); setEditText("");
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>MyTasks</h1>
        <div className={styles.headerActions}>
          <button aria-label="Toggle theme" onClick={toggleTheme} className={styles.toggleButton}>
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
          <button aria-label="Toggle UI mode" onClick={() => setUiMode((m) => (m === "modern" ? "minimal" : "modern"))} className={styles.toggleButton}>
            {uiMode === "modern" ? "Minimal UI" : "Modern UI"}
          </button>
        </div>
      </header>
      <main className={styles.main}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.subtitle}>Your Tasks</h2>
            <div className={styles.orderByGroup}>
              <label htmlFor="orderBy" className={styles.orderByLabel}>Order by:</label>
              <select
                id="orderBy"
                value={orderBy}
                onChange={e => setOrderBy(e.target.value as "created" | "completed")}
                className={styles.orderBySelect}
              >
                <option value="created">Created date</option>
                <option value="completed">Completed date</option>
              </select>
            </div>
          </div>
          <div className={styles.cardBody}>
            <TaskInput
              input={input}
              onInput={setInput}
              onAdd={addTask}
              disabled={!!editingId}
              uiMode={uiMode}
            />
            <ul className={styles.taskList}>
              <TaskList
                tasks={sortedTasks}
                uiMode={uiMode}
                editingId={editingId}
                editText={editText}
                orderBy={orderBy}
                onToggle={toggleTask}
                onStartEdit={startEdit}
                onSaveEdit={saveEdit}
                onEditText={setEditText}
                onDelete={deleteTask}
              />
            </ul>
          </div>
        </div>
      </main>
      <footer className={styles.footer}>
        <span className={styles.copyright}>
          &copy; {new Date().getFullYear()} MyTasks. All rights reserved.
        </span>
      </footer>
    </div>
  );
}
