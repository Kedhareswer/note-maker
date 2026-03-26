# Note Maker — "The Book" Design Document

## Vision
A personal digital planner/journal/notebook that feels like a real book — combining schedule management, task tracking, note-taking, and creative journaling in one beautiful interface.

## Design Principles
- **Clean surface, rich depth** — Overview is minimal and breathing; detail views unlock creative tools
- **Book metaphor** — Skeuomorphic planner book with ring binder, page curl, month tabs
- **Progressive disclosure** — Click to dive deeper into any day, task, or note

## Architecture

### Layout: Book Spread
- **Left page**: Calendar with day/week/month view toggle (Google Calendar style)
- **Right page**: Tasks + Journal for selected date
- **Spine**: Ring binder with metallic gradient rings
- **Tabs**: 12 month tabs on the right edge

### Views

#### Surface Level (Clean)
1. **Day View** — Time-block schedule (08:00-18:00) with event cards
2. **Week View** — 7-day grid with event dots + mini schedule below
3. **Month View** — Full month grid with event indicators

#### Deep Level (Rich) — accessed via "Open Journal"
1. **Journal Tab** — Block-based editor (headings, text with ruled lines, image placeholders)
2. **Scrapbook Tab** — Creative canvas with stickers, washi tape, dot grid background

### Components
- `PlannerBook` — Root container, manages state (selectedDate, calendarView, deepDiveDate)
- `MonthTabs` — Vertical tab strip for month navigation
- `Spine` — Ring binder visual (6 ring groups with holes)
- `LeftPage` — Calendar views (DayView, WeekView, MonthView)
- `RightPage` — Priorities list + Journal & Notes section
- `DayDetail` — Deep dive with Journal/Scrapbook tabs

## Design Tokens
- Paper: `#FDFBF9` (main), `#E8E4DF` (shadow), `#EAE6E1` (desk)
- Ink: `#171717` (dark), `#5a5652` (medium), `#A39E99` (light)
- Accent: `#BA6D73` (rose), `#F1BABA` (blush)
- Typography: Lora (serif, headings/journal), Raleway (sans, UI)

## Tech Stack
- Next.js 16 + TypeScript
- Tailwind CSS v4
- No external dependencies (pure React state for now)

## Next Steps
- Persist data (Supabase or local storage)
- Drag-and-drop for stickers
- Rich text editor for journal (Tiptap or similar)
- Mobile responsive layout (stacked pages)
- Dark mode (warm sepia tone)
