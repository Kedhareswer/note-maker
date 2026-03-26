"use client";

interface MonthTabsProps {
  months: string[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function MonthTabs({ months, activeIndex, onSelect }: MonthTabsProps) {
  return (
    <div className="absolute -right-10 top-12 flex flex-col gap-3 z-[1]">
      {months.map((month, i) => (
        <button
          key={month}
          onClick={() => onSelect(i)}
          className={`
            border border-l-0 border-paper-shadow py-4 px-2.5 text-[0.7rem] uppercase tracking-[2px] cursor-pointer
            transition-all duration-300 ease-out
            ${i === activeIndex
              ? "text-accent font-semibold bg-white translate-x-1 shadow-md"
              : "text-ink-light bg-paper hover:text-ink-medium hover:translate-x-0.5 shadow-sm"
            }
          `}
          style={{
            borderRadius: "0 8px 8px 0",
            writingMode: "vertical-rl",
            textOrientation: "mixed",
          }}
        >
          {month}
        </button>
      ))}
    </div>
  );
}
