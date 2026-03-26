"use client";

import { useState } from "react";

interface DayDetailProps {
  date: Date;
  onBack: () => void;
}

const MONTHS_FULL = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const STICKERS = [
  { emoji: "\u2b50", label: "Star" },
  { emoji: "\u2764\ufe0f", label: "Heart" },
  { emoji: "\ud83c\udf3f", label: "Herb" },
  { emoji: "\ud83c\udf38", label: "Cherry Blossom" },
  { emoji: "\u2615", label: "Coffee" },
  { emoji: "\ud83d\udccc", label: "Pin" },
  { emoji: "\ud83d\udca1", label: "Idea" },
  { emoji: "\ud83c\udfb5", label: "Music" },
];

const WASHI_COLORS = [
  "bg-[#F1BABA]",
  "bg-[#BAD4C8]",
  "bg-[#C8C1D8]",
  "bg-[#F0D9A8]",
  "bg-[#A8C8E8]",
];

interface StickerPlacement {
  id: string;
  emoji: string;
  x: number;
  y: number;
}

interface NoteBlock {
  id: string;
  type: "text" | "heading" | "image-placeholder";
  content: string;
}

export function DayDetail({ date, onBack }: DayDetailProps) {
  const [stickers, setStickers] = useState<StickerPlacement[]>([]);
  const [activeTab, setActiveTab] = useState<"journal" | "scrapbook">("journal");
  const [notes, setNotes] = useState<NoteBlock[]>([
    { id: "1", type: "heading", content: "Today's Reflections" },
    { id: "2", type: "text", content: "" },
  ]);
  const [washiStrips, setWashiStrips] = useState<string[]>([]);

  const dayStr = `${MONTHS_FULL[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;

  const addSticker = (emoji: string) => {
    setStickers((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        emoji,
        x: 40 + Math.random() * 300,
        y: 100 + Math.random() * 300,
      },
    ]);
  };

  const addWashi = (color: string) => {
    setWashiStrips((prev) => [...prev, color]);
  };

  const addNoteBlock = (type: NoteBlock["type"]) => {
    setNotes((prev) => [
      ...prev,
      { id: Date.now().toString(), type, content: "" },
    ]);
  };

  const updateNote = (id: string, content: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, content } : n))
    );
  };

  return (
    <div className="h-full flex flex-col p-8 pl-10 animate-[fadeIn_0.3s_ease-out]">
      <nav className="flex items-center gap-4 mb-6 shrink-0" aria-label="Day detail navigation">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-[0.7rem] uppercase tracking-wider text-ink-light hover:text-accent transition-colors"
          aria-label="Back to overview"
        >
          <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M8 2L4 6l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back
        </button>
        <div className="h-px flex-1 bg-ink-faint" aria-hidden="true" />
        <span className="font-serif italic text-ink-medium text-sm">{dayStr}</span>
      </nav>

      <div className="flex gap-6 mb-6 shrink-0 border-b border-ink-faint" role="tablist" aria-label="Detail view tabs">
        {(["journal", "scrapbook"] as const).map((tab) => (
          <button
            key={tab}
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 text-sm capitalize transition-all border-b-2 -mb-px ${
              activeTab === tab
                ? "border-accent text-accent font-medium"
                : "border-transparent text-ink-light hover:text-ink-medium"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto planner-scroll relative" role="tabpanel">
        {activeTab === "journal" ? (
          <JournalView notes={notes} onUpdateNote={updateNote} onAddBlock={addNoteBlock} />
        ) : (
          <ScrapbookView stickers={stickers} washiStrips={washiStrips} onAddSticker={addSticker} onAddWashi={addWashi} />
        )}
      </div>
    </div>
  );
}

function JournalView({
  notes,
  onUpdateNote,
  onAddBlock,
}: {
  notes: NoteBlock[];
  onUpdateNote: (id: string, content: string) => void;
  onAddBlock: (type: NoteBlock["type"]) => void;
}) {
  return (
    <div className="space-y-4">
      {notes.map((block) => {
        if (block.type === "heading") {
          return (
            <input
              key={block.id}
              type="text"
              defaultValue={block.content}
              onChange={(e) => onUpdateNote(block.id, e.target.value)}
              className="w-full font-serif text-2xl text-ink bg-transparent border-none outline-none placeholder:text-ink-faint"
              placeholder="Untitled"
              aria-label="Note heading"
            />
          );
        }

        if (block.type === "image-placeholder") {
          return (
            <div
              key={block.id}
              className="w-full h-40 rounded-lg border-2 border-dashed border-ink-faint flex items-center justify-center text-ink-light text-sm hover:border-accent hover:text-accent transition-colors cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label="Drop an image here"
            >
              Drop an image here
            </div>
          );
        }

        return (
          <textarea
            key={block.id}
            defaultValue={block.content}
            onChange={(e) => onUpdateNote(block.id, e.target.value)}
            className="w-full min-h-[120px] font-serif text-ink-medium text-base leading-8 bg-transparent border-none outline-none resize-none placeholder:text-ink-faint"
            placeholder="Start writing..."
            aria-label="Note content"
            style={{
              backgroundImage: "repeating-linear-gradient(transparent, transparent 31px, var(--ink-faint) 31px, var(--ink-faint) 32px)",
              backgroundPositionY: "-1px",
            }}
          />
        );
      })}

      <div className="flex gap-2 pt-4 border-t border-ink-faint">
        <button
          onClick={() => onAddBlock("text")}
          className="px-3 py-1.5 text-[0.65rem] uppercase tracking-wider text-ink-light hover:text-accent hover:bg-blush-faint rounded transition-all"
        >
          + Text
        </button>
        <button
          onClick={() => onAddBlock("heading")}
          className="px-3 py-1.5 text-[0.65rem] uppercase tracking-wider text-ink-light hover:text-accent hover:bg-blush-faint rounded transition-all"
        >
          + Heading
        </button>
        <button
          onClick={() => onAddBlock("image-placeholder")}
          className="px-3 py-1.5 text-[0.65rem] uppercase tracking-wider text-ink-light hover:text-accent hover:bg-blush-faint rounded transition-all"
        >
          + Image
        </button>
      </div>
    </div>
  );
}

function ScrapbookView({
  stickers,
  washiStrips,
  onAddSticker,
  onAddWashi,
}: {
  stickers: StickerPlacement[];
  washiStrips: string[];
  onAddSticker: (emoji: string) => void;
  onAddWashi: (color: string) => void;
}) {
  return (
    <div>
      <div className="mb-4 p-3 bg-desk/50 rounded-lg">
        <p className="text-[0.6rem] uppercase tracking-wider text-ink-light mb-2">Stickers</p>
        <div className="flex gap-2 mb-3 flex-wrap">
          {STICKERS.map((s) => (
            <button
              key={s.label}
              onClick={() => onAddSticker(s.emoji)}
              className="w-8 h-8 rounded-md hover:bg-blush-faint transition-colors flex items-center justify-center text-lg hover:scale-110"
              aria-label={`Add ${s.label} sticker`}
            >
              {s.emoji}
            </button>
          ))}
        </div>
        <p className="text-[0.6rem] uppercase tracking-wider text-ink-light mb-2">Washi Tape</p>
        <div className="flex gap-2">
          {WASHI_COLORS.map((color, i) => (
            <button
              key={i}
              onClick={() => onAddWashi(color)}
              className={`w-16 h-4 rounded-sm ${color} opacity-60 hover:opacity-100 transition-opacity`}
              aria-label="Add washi tape strip"
            />
          ))}
        </div>
      </div>

      <div
        className="relative min-h-[400px] rounded-lg border border-dashed border-ink-faint bg-paper"
        style={{
          backgroundImage: "radial-gradient(circle, var(--ink-faint) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
        aria-label="Scrapbook canvas"
      >
        {washiStrips.map((color, i) => (
          <div
            key={i}
            className={`absolute h-6 ${color} opacity-40 rounded-sm`}
            style={{
              top: `${20 + i * 60}px`,
              left: "10px",
              right: "10px",
              transform: `rotate(${-2 + Math.random() * 4}deg)`,
            }}
            aria-hidden="true"
          />
        ))}

        {stickers.map((s) => (
          <span
            key={s.id}
            className="absolute text-2xl cursor-grab active:cursor-grabbing hover:scale-125 transition-transform select-none"
            style={{ left: `${s.x}px`, top: `${s.y}px` }}
            role="img"
            aria-label="Sticker"
          >
            {s.emoji}
          </span>
        ))}

        {stickers.length === 0 && washiStrips.length === 0 && (
          <p className="absolute inset-0 flex items-center justify-center text-ink-light text-sm">
            Add stickers and washi tape to decorate this page
          </p>
        )}
      </div>
    </div>
  );
}
