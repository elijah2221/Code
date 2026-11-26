"use client";

import { useEffect, useState } from "react";

const quests = [
  ["Set an intention", "Choose one thing you want to make time for today."],
  ["Take a movement break", "Stretch, walk, or move in a way that feels good."],
  ["Write down a win", "Give yourself credit for something you did today."],
] as const;

function todayKey() {
  const date = new Date();
  return `empowerquest:${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

export default function Home() {
  const [completed, setCompleted] = useState<number[]>([]);
  const [day, setDay] = useState("");

  useEffect(() => {
    function loadToday() {
      const key = todayKey();
      let saved: number[] = [];
      try {
        const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
        if (Array.isArray(value)) {
          saved = quests.map((_, index) => index).filter((index) => value.includes(index));
        }
      } catch {
        // The checklist is still usable when browser storage is unavailable.
      }
      setCompleted(saved);
      setDay(key);
    }

    loadToday();
    const timer = window.setInterval(() => {
      if (todayKey() !== day) loadToday();
    }, 30_000);
    return () => window.clearInterval(timer);
  }, [day]);

  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(console.error);
    }
  }, []);

  function toggle(index: number) {
    const key = todayKey();
    const current = day === key ? completed : [];
    const next = current.includes(index)
      ? current.filter((item) => item !== index)
      : [...current, index];
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Keep the current session usable when writes are blocked.
    }
    setCompleted(next);
    setDay(key);
  }

  return (
    <main>
      <header>
        <p className="brand"><span aria-hidden="true">✦</span> EmpowerQuest</p>
        <h1>Today’s quests</h1>
        <p className="intro">Three small ways to make time for yourself.</p>
      </header>
      <section aria-label="Daily checklist">
        <div className="progress-heading">
          <strong>Daily progress</strong>
          <span role="status">{completed.length} of {quests.length} complete</span>
        </div>
        <progress aria-label="Daily progress" value={completed.length} max={quests.length} />
        <ul>
          {quests.map(([title, description], index) => (
            <li key={title}>
              <label>
                <input type="checkbox" checked={completed.includes(index)} disabled={!day} onChange={() => toggle(index)} />
                <span><strong>{title}</strong><span className="description">{description}</span></span>
              </label>
            </li>
          ))}
        </ul>
      </section>
      <footer>Progress saves on this device and resets each day.</footer>
    </main>
  );
}
