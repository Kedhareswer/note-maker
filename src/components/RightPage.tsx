"use client";

import { useState } from "react";

interface Task {
  id: string;
  text: string;
  completed: boolean;
  tag?: string;
  due?: string;
}

interface RightPageProps {
  selectedDate: Date;
  onOpenDay: (date: Date) => void;
}

const INITIAL_TASKS: Task[] = [
  { id: "1", text: "Finalize color palette for the landing page campaign.", completed: true, tag: "Design" },
  { id: "2", text: "Update inventory counts for new arrivals.", completed: false, tag: "Operations", due: "2:00 PM" },
  { id: "3", text: "Draft copy for the brochure layout.", completed: false },
];

export function RightPage({ selectedDate, onOpenDay }: RightPageProps) {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  return (
    <div className="h-full flex flex-col p-12 pl-10 overflow-y-auto planner-scroll">
      {/* Corner decoration */}
      <div className="absolute top-6 right-6 flex gap-1">
        <div className="w-1 h-1 rounded-full bg-blush" />
        <div className="w-1 h-1 rounded-full bg-blush opacity-50" />
      </div>

      {/* Priorities section */}
      <section className="mb-10">
        <h2 className="font-serif text-xl text-ink mb-5 relative inline-block">
          Priorities
          <span className="absolute bottom-1 left-0 w-full h-2 bg-blush-faint -z-10" />
        </h2>

        <ul className="space-y-0" role="list">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-start gap-4 py-3 border-b border-ink-faint group"
            >
              <button
                onClick={() => toggleTask(task.id)}
                className={`relative w-[18px] h-[18px] rounded-full border shrink-0 mt-0.5 transition-all ${
                  task.completed
                    ? "bg-accent border-accent"
                    : "border-ink-light hover:border-accent"
                }`}
                aria-label={task.completed ? `Mark "${task.text}" incomplete` : `Mark "${task.text}" complete`}
              >
                {task.completed && (
                  <svg className="absolute inset-0 w-full h-full p-1 text-white" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
              <div className="flex-1 min-w-0">
                <p className={`text-[0.95rem] leading-relaxed transition-colors ${
                  task.completed
                    ? "text-ink-light line-through decoration-blush"
                    : "text-ink"
                }`}>
                  {task.text}
                </p>
                {(task.tag || task.due) && (
                  <div className="flex gap-3 mt-1 text-[0.7rem] text-ink-light">
                    {task.tag && (
                      <span className="bg-desk px-2 py-0.5 rounded-full text-[0.6rem] uppercase tracking-wider">
                        {task.tag}
                      </span>
                    )}
                    {task.due && <span>Due {task.due}</span>}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Journal & Notes section */}
      <section className="flex-1">
        <h2 className="font-serif text-xl text-ink mb-5 relative inline-block">
          Journal &amp; Notes
          <span className="absolute bottom-1 left-0 w-full h-2 bg-blush-faint -z-10" />
        </h2>

        <div className="relative min-h-[200px]">
          {/* Watermark */}
          <svg
            className="absolute -bottom-5 -right-5 w-60 opacity-[0.04] pointer-events-none -rotate-[15deg]"
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <path fill="currentColor" d="M50 100 C 40 80, 20 60, 20 40 C 20 20, 40 10, 50 10 C 60 10, 80 20, 80 40 C 80 60, 60 80, 50 100 Z" />
            <path fill="currentColor" d="M50 90 C 45 70, 30 50, 30 35 C 30 20, 45 15, 50 15 C 55 15, 70 20, 70 35 C 70 50, 55 70, 50 90 Z" opacity="0.5" />
            <circle cx="50" cy="30" r="5" fill="currentColor" />
          </svg>

          {/* Ruled lines */}
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-8 border-b border-dashed border-ink-faint" />
          ))}

          {/* Handwritten note */}
          <p className="absolute top-10 left-2.5 font-serif italic text-ink-medium text-lg leading-8">
            Remember to ask Sarah about the new ceramic vases...<br />
            The matte finish works beautifully with the soft pinks.
          </p>

          {/* Click to dive deeper */}
          <button
            onClick={() => onOpenDay(selectedDate)}
            className="absolute bottom-4 right-4 text-[0.65rem] uppercase tracking-wider text-ink-light hover:text-accent transition-colors flex items-center gap-1.5 group"
            aria-label="Open full journal for this day"
          >
            <span>Open journal</span>
            <svg className="w-3 h-3 transition-transform group-hover:translate-x-0.5" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </section>
    </div>
  );
}
