"use client";

import { useState, useRef } from "react";
import { MonthTabs } from "./MonthTabs";
import { Spine } from "./Spine";
import { LeftPage } from "./LeftPage";
import { RightPage } from "./RightPage";
import { DayDetail } from "./DayDetail";
import { PageFlip } from "./PageFlip";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function PlannerBook() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [calendarView, setCalendarView] = useState<"month" | "week" | "day">("day");
  const [deepDiveDate, setDeepDiveDate] = useState<Date | null>(null);

  // Flip keys — incrementing triggers a flip animation
  const [leftFlipKey, setLeftFlipKey] = useState(0);
  const [rightFlipKey, setRightFlipKey] = useState(0);
  const [leftFlipType, setLeftFlipType] = useState<"full-forward" | "full-backward" | "soft" | "quick">("quick");
  const [rightFlipType, setRightFlipType] = useState<"full-forward" | "full-backward" | "soft" | "quick">("soft");

  const prevMonthRef = useRef(selectedDate.getMonth());
  const selectedMonth = selectedDate.getMonth();

  // Month change → full dramatic flip on both pages
  const handleMonthSelect = (i: number) => {
    const direction = i > prevMonthRef.current ? "full-forward" : "full-backward";
    prevMonthRef.current = i;

    setLeftFlipType(direction);
    setRightFlipType(direction);
    setLeftFlipKey((k) => k + 1);
    setRightFlipKey((k) => k + 1);

    const d = new Date(selectedDate);
    d.setMonth(i);
    d.setDate(1);
    setSelectedDate(d);
  };

  // Day change → soft flip on right page only
  const handleDateSelect = (d: Date) => {
    if (d.toDateString() !== selectedDate.toDateString()) {
      setRightFlipType("soft");
      setRightFlipKey((k) => k + 1);
    }
    setSelectedDate(d);
  };

  // View toggle → quick flip on left page only
  const handleViewChange = (view: "month" | "week" | "day") => {
    if (view !== calendarView) {
      setLeftFlipType("quick");
      setLeftFlipKey((k) => k + 1);
    }
    setCalendarView(view);
  };

  // Deep dive toggle → soft flip on right page
  const handleOpenDay = (d: Date) => {
    setRightFlipType("soft");
    setRightFlipKey((k) => k + 1);
    setDeepDiveDate(d);
  };

  const handleBackFromDetail = () => {
    setRightFlipType("full-backward");
    setRightFlipKey((k) => k + 1);
    setDeepDiveDate(null);
  };

  return (
    <div className="relative" style={{ perspective: "2000px" }}>
      {/* Month tabs on the right edge */}
      <MonthTabs
        months={MONTHS}
        activeIndex={selectedMonth}
        onSelect={handleMonthSelect}
      />

      {/* The book */}
      <div
        className="relative flex bg-paper rounded-r-xl"
        style={{
          width: "1060px",
          height: "720px",
          borderRadius: "4px 12px 12px 4px",
          boxShadow: `
            -1px 0 2px rgba(0,0,0,0.02),
            1px 0 2px rgba(0,0,0,0.02),
            0 20px 40px rgba(0,0,0,0.08),
            0 4px 12px rgba(0,0,0,0.04),
            20px 20px 60px rgba(0,0,0,0.05),
            inset -2px 0 4px rgba(0,0,0,0.02)
          `,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Page stack effect */}
        <div
          className="absolute top-1 -right-1.5 bottom-[-4px] w-full rounded-r-xl -z-10"
          style={{
            background: "linear-gradient(to right, transparent 98%, #EAE5DF 98%, #F2EFEA 99%, #DCD7D0 100%)",
            boxShadow: "2px 2px 5px rgba(0,0,0,0.05)",
          }}
        />

        {/* Left page with flip */}
        <div
          className="flex-1 relative"
          style={{
            borderRadius: "4px 0 0 4px",
            background: "linear-gradient(to right, var(--paper-main) 85%, #F4F1ED 95%, #EBE7E1 100%)",
          }}
        >
          <PageFlip side="left" flipKey={leftFlipKey} flipType={leftFlipType}>
            <LeftPage
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
              calendarView={calendarView}
              onViewChange={handleViewChange}
            />
          </PageFlip>
        </div>

        {/* Spine / Ring binder */}
        <Spine />

        {/* Right page with flip */}
        <div
          className="flex-1 relative"
          style={{
            borderRadius: "0 12px 12px 0",
            background: "linear-gradient(to left, var(--paper-main) 85%, #F4F1ED 95%, #EBE7E1 100%)",
          }}
        >
          <PageFlip side="right" flipKey={rightFlipKey} flipType={rightFlipType}>
            {deepDiveDate ? (
              <DayDetail date={deepDiveDate} onBack={handleBackFromDetail} />
            ) : (
              <RightPage
                selectedDate={selectedDate}
                onOpenDay={handleOpenDay}
              />
            )}
          </PageFlip>

          {/* Page curl */}
          <div className="absolute bottom-0 right-0 w-24 h-24 z-20 cursor-pointer group">
            <div
              className="absolute bottom-0 right-0 w-0 h-0 transition-all duration-400 pointer-events-none rounded-tl-lg group-hover:w-16 group-hover:h-16"
              style={{
                background: "linear-gradient(135deg, transparent 45%, #fff 50%, #e0dcd7 55%, transparent 60%)",
                boxShadow: "-4px -4px 10px rgba(0,0,0,0.05)",
                transitionTimingFunction: "cubic-bezier(0.25, 1, 0.5, 1)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
