"use client";

interface LeftPageProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  calendarView: "month" | "week" | "day";
  onViewChange: (view: "month" | "week" | "day") => void;
}

const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAYS_FULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS_FULL = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function getWeekNumber(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 1);
  const diff = date.getTime() - start.getTime();
  return Math.ceil((diff / 86400000 + start.getDay() + 1) / 7);
}

function getOrdinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

const SAMPLE_EVENTS = [
  { time: "09:00", endTime: "10:30", title: "Morning Focus Session", color: "accent" as const },
  { time: "11:50", endTime: "12:30", title: "Lunch Break", color: "muted" as const },
  { time: "14:30", endTime: "16:00", title: "Review Design Mockups", color: "accent" as const },
];

function timeToOffset(time: string, startHour: number): number {
  const [h, m] = time.split(":").map(Number);
  return (h - startHour) * 48 + (m / 60) * 48;
}

function timeDuration(start: string, end: string): number {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  return ((eh * 60 + em) - (sh * 60 + sm)) / 60 * 48;
}

export function LeftPage({ selectedDate, onDateSelect, calendarView, onViewChange }: LeftPageProps) {
  const weekNum = getWeekNumber(selectedDate);
  const dayName = DAYS_FULL[selectedDate.getDay()];
  const monthName = MONTHS_FULL[selectedDate.getMonth()];
  const dateStr = `${monthName} ${getOrdinal(selectedDate.getDate())}, ${selectedDate.getFullYear()}`;

  return (
    <div className="h-full flex flex-col p-12 pr-10">
      <header className="mb-6 shrink-0">
        <div className="flex items-center gap-3 text-[0.65rem] uppercase tracking-[2px] text-accent mb-2">
          <span>Week {weekNum}</span>
          <div className="h-px flex-1 bg-blush-faint" />
          <div className="flex gap-1" role="tablist" aria-label="Calendar view">
            {(["month", "week", "day"] as const).map((v) => (
              <button
                key={v}
                role="tab"
                aria-selected={calendarView === v}
                onClick={() => onViewChange(v)}
                className={`px-2 py-0.5 rounded text-[0.6rem] uppercase tracking-wider transition-all ${
                  calendarView === v
                    ? "bg-accent text-white"
                    : "text-ink-light hover:text-accent"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
        <h1 className="font-serif text-[2.5rem] font-normal text-ink leading-tight">{dayName}</h1>
        <p className="font-serif text-lg text-ink-medium italic mt-1">{dateStr}</p>
      </header>

      <div className="flex-1 overflow-hidden" role="tabpanel">
        {calendarView === "day" && <DayView />}
        {calendarView === "week" && <WeekView selectedDate={selectedDate} onDateSelect={onDateSelect} />}
        {calendarView === "month" && <MonthView selectedDate={selectedDate} onDateSelect={onDateSelect} />}
      </div>
    </div>
  );
}

function DayView() {
  const startHour = 8;
  const hours = Array.from({ length: 11 }, (_, i) => startHour + i);
  const nowHour = new Date().getHours();
  const nowMin = new Date().getMinutes();
  const nowOffset = (nowHour - startHour) * 48 + (nowMin / 60) * 48;
  const showIndicator = nowHour >= startHour && nowHour < startHour + 11;

  return (
    <div className="relative h-full overflow-y-auto planner-scroll pr-2" aria-label="Day schedule">
      {showIndicator && (
        <div
          className="absolute left-[45px] right-0 h-px bg-accent z-10"
          style={{ top: `${nowOffset}px` }}
          aria-label="Current time"
        >
          <div className="absolute -left-1 -top-1 w-2.5 h-2.5 bg-accent rounded-full" />
        </div>
      )}

      {hours.map((hour) => (
        <div key={hour} className="flex h-12 relative">
          <div className="w-[50px] text-xs text-ink-light text-right pr-4 -translate-y-2" aria-hidden="true">
            {String(hour).padStart(2, "0")}:00
          </div>
          <div className="flex-1 border-t border-ink-faint" />
        </div>
      ))}

      {SAMPLE_EVENTS.map((event, i) => {
        const top = timeToOffset(event.time, startHour);
        const height = timeDuration(event.time, event.endTime);
        const isAccent = event.color === "accent";

        return (
          <button
            key={i}
            className={`absolute left-[66px] right-5 rounded-r-md px-3 py-2 text-left cursor-pointer transition-all duration-200
              hover:translate-x-1 ${isAccent ? "hover:bg-[rgba(241,186,186,0.4)]" : ""}`}
            style={{
              top: `${top}px`,
              height: `${height}px`,
              background: isAccent ? "var(--accent-blush-faint)" : "transparent",
              borderLeft: `3px solid ${isAccent ? "var(--accent-rose)" : "var(--ink-light)"}`,
              boxShadow: isAccent ? "0 2px 5px rgba(186,109,115,0.05)" : "none",
            }}
            aria-label={`${event.title}, ${event.time} to ${event.endTime}`}
          >
            <span className={`text-[0.65rem] font-semibold block mb-0.5 ${isAccent ? "text-accent" : "text-ink-medium"}`}>
              {event.time} - {event.endTime}
            </span>
            <span className="text-sm text-ink">{event.title}</span>
          </button>
        );
      })}
    </div>
  );
}

function WeekView({ selectedDate, onDateSelect }: { selectedDate: Date; onDateSelect: (d: Date) => void }) {
  const startOfWeek = new Date(selectedDate);
  startOfWeek.setDate(selectedDate.getDate() - selectedDate.getDay());

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    return d;
  });

  const today = new Date();

  return (
    <div className="h-full overflow-y-auto planner-scroll">
      <div className="grid grid-cols-7 gap-px mb-3">
        {DAYS_SHORT.map((d) => (
          <div key={d} className="text-center text-[0.6rem] uppercase tracking-wider text-ink-light py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, i) => {
          const isSelected = day.toDateString() === selectedDate.toDateString();
          const isToday = day.toDateString() === today.toDateString();

          return (
            <button
              key={i}
              onClick={() => onDateSelect(day)}
              className={`aspect-square rounded-lg flex flex-col items-center justify-start pt-2 gap-1 transition-all text-sm
                ${isSelected ? "bg-accent text-white shadow-md" : ""}
                ${isToday && !isSelected ? "ring-1 ring-accent text-accent" : ""}
                ${!isSelected && !isToday ? "hover:bg-blush-faint text-ink" : ""}
              `}
              aria-label={`${DAYS_FULL[day.getDay()]} ${day.getDate()}`}
              aria-current={isToday ? "date" : undefined}
            >
              <span className="font-medium">{day.getDate()}</span>
              <div className="flex gap-0.5">
                {i % 3 === 0 && (
                  <div className={`w-1 h-1 rounded-full ${isSelected ? "bg-white/70" : "bg-accent"}`} />
                )}
                {i % 2 === 0 && (
                  <div className={`w-1 h-1 rounded-full ${isSelected ? "bg-white/50" : "bg-blush"}`} />
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-ink-faint">
        <h3 className="font-serif text-sm text-ink-medium mb-3">
          {DAYS_FULL[selectedDate.getDay()]}&apos;s Schedule
        </h3>
        {SAMPLE_EVENTS.map((event, i) => (
          <div key={i} className="flex gap-3 py-2 border-b border-ink-faint last:border-0">
            <span className="text-[0.65rem] text-accent font-semibold w-16 shrink-0">{event.time}</span>
            <span className="text-sm text-ink">{event.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MonthView({ selectedDate, onDateSelect }: { selectedDate: Date; onDateSelect: (d: Date) => void }) {
  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const today = new Date();

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="h-full" role="grid" aria-label="Month calendar">
      <div className="grid grid-cols-7 gap-px mb-2" role="row">
        {DAYS_SHORT.map((d) => (
          <div key={d} role="columnheader" className="text-center text-[0.6rem] uppercase tracking-wider text-ink-light py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (!day) return <div key={i} role="gridcell" />;

          const cellDate = new Date(year, month, day);
          const isSelected = cellDate.toDateString() === selectedDate.toDateString();
          const isToday = cellDate.toDateString() === today.toDateString();

          return (
            <button
              key={i}
              role="gridcell"
              onClick={() => onDateSelect(cellDate)}
              className={`aspect-square rounded-md flex flex-col items-center justify-center text-xs transition-all
                ${isSelected ? "bg-accent text-white shadow-md font-semibold" : ""}
                ${isToday && !isSelected ? "ring-1 ring-accent text-accent font-medium" : ""}
                ${!isSelected && !isToday ? "hover:bg-blush-faint text-ink-medium" : ""}
              `}
              aria-label={`${MONTHS_FULL[month]} ${day}`}
              aria-current={isToday ? "date" : undefined}
            >
              {day}
              {day % 4 === 0 && (
                <div className="flex gap-0.5 mt-0.5">
                  <div className={`w-1 h-1 rounded-full ${isSelected ? "bg-white/70" : "bg-accent"}`} />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
