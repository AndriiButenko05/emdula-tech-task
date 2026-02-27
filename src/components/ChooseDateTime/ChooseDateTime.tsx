import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  DAY_NAMES,
  MONTH_NAMES,
  TIME_SLOTS,
  TIMEZONES,
} from "../../utils/time";
import SchedulerLayout from "../SchedulerLayout/SchedulerLayout";
import type { ChooseDateTimeProps } from "../../types/types";
import { TimezoneDropdown } from "../TimezoneDropdown/TimezoneDropdown";
export default function ChooseDateTime({
  onNext,
  initialDate,
  initialTime,
}: ChooseDateTimeProps) {
  const today = new Date();
  const [viewYear, setViewYear] = useState<number>(today.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<Date | null>(initialDate);
  const [selectedTime, setSelectedTime] = useState<string | null>(initialTime);
  const [calendarKey, setCalendarKey] = useState<number>(0);
  const [slideDir, setSlideDir] = useState<"left" | "right">("right");
  const [calVisible, setCalVisible] = useState<boolean>(true);
  const [timePanelVisible, setTimePanelVisible] =
    useState<boolean>(!!initialDate);
  const [timezone, setTimezone] = useState(TIMEZONES[0]);
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDay = (() => {
    const d = new Date(viewYear, viewMonth, 1).getDay();
    return (d + 6) % 7;
  })();
  const isAvailable = (day: number): boolean => {
    const d = new Date(viewYear, viewMonth, day);
    const weekday = (d.getDay() + 6) % 7;
    const isPast =
      d < new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return !isPast && weekday < 5;
  };
  const isSelected = (day: number): boolean =>
    !!selectedDate &&
    selectedDate.getFullYear() === viewYear &&
    selectedDate.getMonth() === viewMonth &&
    selectedDate.getDate() === day;
  const isToday = (day: number): boolean =>
    today.getFullYear() === viewYear &&
    today.getMonth() === viewMonth &&
    today.getDate() === day;
  const isTodaySelected = (): boolean =>
    !!selectedDate &&
    selectedDate.getFullYear() === today.getFullYear() &&
    selectedDate.getMonth() === today.getMonth() &&
    selectedDate.getDate() === today.getDate();
  const isTimeAvailable = (time: string): boolean => {
    if (!isTodaySelected()) return true;
    const [h, m] = time.split(":").map(Number);
    const slotMinutes = h * 60 + m;
    const nowMinutes = today.getHours() * 60 + today.getMinutes();
    return slotMinutes > nowMinutes;
  };
  const changeMonth = (dir: "prev" | "next"): void => {
    setSlideDir(dir === "next" ? "left" : "right");
    setCalVisible(false);
    setTimeout(() => {
      if (dir === "prev") {
        if (viewMonth === 0) {
          setViewMonth(11);
          setViewYear((y) => y - 1);
        } else setViewMonth((m) => m - 1);
      } else {
        if (viewMonth === 11) {
          setViewMonth(0);
          setViewYear((y) => y + 1);
        } else setViewMonth((m) => m + 1);
      }
      setCalendarKey((k) => k + 1);
      setCalVisible(true);
    }, 180);
  };
  const handleDayClick = (day: number): void => {
    if (!isAvailable(day)) return;
    setSelectedDate(new Date(viewYear, viewMonth, day));
    setSelectedTime(null);
    setTimePanelVisible(true);
  };
  const formatSelected = (): string => {
    if (!selectedDate) return "";
    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    return `${days[selectedDate.getDay()]}, ${MONTH_NAMES[selectedDate.getMonth()]} ${selectedDate.getDate()}`;
  };
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  const canProceed = selectedDate !== null && selectedTime !== null;
  const hasDatePicked = !!selectedDate;
  return (
    <SchedulerLayout>
      <div className={`flex flex-col ${hasDatePicked ? "md:flex-row" : ""}`}>
        <div
          className="p-8 border-white/10"
          style={{
            flex: hasDatePicked ? "1" : "unset",
            width: hasDatePicked ? undefined : "100%",
            borderRight: hasDatePicked
              ? "1px solid rgba(255,255,255,0.1)"
              : "none",
            transition: "all 0.35s ease",
          }}
        >
          <h2 className="text-xl font-bold text-white mb-6">
            Select a Date & Time
          </h2>
          <div className="flex items-center justify-between mb-5">
            <button
              onClick={() => changeMonth("prev")}
              className="p-2 text-[#9090a0] hover:text-white transition-colors duration-200"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="text-white font-semibold">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <button
              onClick={() => changeMonth("next")}
              style={{ transition: "background 0.2s, transform 0.15s" }}
              className="w-9 h-9 rounded-full bg-[#c89a2e] flex items-center justify-center text-black hover:bg-[#e0b040] hover:scale-110 active:scale-95"
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="grid grid-cols-7 mb-2">
            {DAY_NAMES.map((d) => (
              <div
                key={d}
                className="text-center text-xs text-[#9090a0] font-medium py-1"
              >
                {d}
              </div>
            ))}
          </div>
          <div
            key={calendarKey}
            style={{
              opacity: calVisible ? 1 : 0,
              transform: calVisible
                ? "translateX(0)"
                : slideDir === "left"
                  ? "translateX(-20px)"
                  : "translateX(20px)",
              transition: "opacity 0.2s ease, transform 0.2s ease",
            }}
            className="grid grid-cols-7 gap-y-1"
          >
            {cells.map((day, idx) => {
              if (!day) return <div key={`e-${idx}`} />;
              const avail = isAvailable(day);
              const sel = isSelected(day);
              const tod = isToday(day);
              return (
                <div
                  key={day}
                  className="flex items-center justify-center py-1"
                >
                  <button
                    onClick={() => handleDayClick(day)}
                    disabled={!avail}
                    style={{
                      transition:
                        "background 0.15s, transform 0.12s, box-shadow 0.15s",
                    }}
                    className={`w-10 h-10 rounded-full text-sm font-semibold relative
                      ${
                        sel
                          ? "bg-[#f0c040] text-black shadow-[0_0_16px_rgba(240,192,64,0.4)]"
                          : avail
                            ? "bg-[#3d2e10] text-[#e0aa30] hover:bg-[#5a4118] hover:scale-110 hover:shadow-[0_0_12px_rgba(200,154,46,0.3)] cursor-pointer"
                            : "text-[#444455] cursor-default"
                      }`}
                  >
                    {day}
                    {tod && !sel && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#e0aa30] rounded-full" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
          <div className="mt-6">
            <p className="text-white font-semibold mb-2 text-sm">Time zone</p>
            <TimezoneDropdown value={timezone} onChange={setTimezone} />
          </div>
        </div>
        {hasDatePicked && (
          <div className="w-full md:w-72 px-6 py-6 flex flex-col">
            <div
              style={{
                opacity: timePanelVisible ? 1 : 0,
                transform: timePanelVisible
                  ? "translateX(0)"
                  : "translateX(20px)",
                transition: "opacity 0.3s ease, transform 0.3s ease",
                pointerEvents: timePanelVisible ? "auto" : "none",
              }}
              className="flex flex-col flex-1"
            >
              <h3 className="text-[#9090a0] font-medium mb-4 text-sm">
                {formatSelected()}
              </h3>
              <div
                className="flex-1 overflow-y-scroll max-h-105"
                style={
                  {
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                  } as React.CSSProperties
                }
              >
                <style>{".hide-scroll::-webkit-scrollbar{display:none}"}</style>
                <div className="hide-scroll space-y-3 px-1">
                  {TIME_SLOTS.map((time, i) => {
                    const available = isTimeAvailable(time);
                    const selected = selectedTime === time;
                    return (
                      <button
                        key={time}
                        onClick={() => available && setSelectedTime(time)}
                        disabled={!available}
                        style={{
                          transition:
                            "background 0.15s, border-color 0.15s, transform 0.12s, box-shadow 0.15s, opacity 0.15s",
                          transitionDelay: timePanelVisible
                            ? `${Math.min(i, 8) * 35}ms`
                            : "0ms",
                          opacity: timePanelVisible ? (available ? 1 : 0.3) : 0,
                          transform: timePanelVisible
                            ? "translateX(0)"
                            : "translateX(12px)",
                          cursor: available ? "pointer" : "not-allowed",
                        }}
                        className={`w-full py-3.5 rounded-xl border text-sm font-semibold
                          ${
                            selected
                              ? "bg-[#e0aa30] border-[#e0aa30] text-black shadow-[0_0_16px_rgba(224,170,48,0.35)] scale-[1.02]"
                              : available
                                ? "border-[#c89a2e] text-[#c89a2e] hover:bg-[#3d2e10] hover:scale-[1.02] bg-transparent"
                                : "border-[#2e2d3e] text-[#444455] bg-transparent line-through"
                          }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>
              <button
                onClick={() =>
                  canProceed &&
                  onNext({ date: selectedDate!, time: selectedTime! })
                }
                disabled={!canProceed}
                style={{
                  transition:
                    "background 0.2s, transform 0.15s, box-shadow 0.2s, opacity 0.3s",
                }}
                className={`mt-4 w-full py-4 rounded-xl font-bold text-base
                  ${
                    canProceed
                      ? "bg-[#e0aa30] text-black hover:bg-[#f0c040] hover:scale-[1.03] hover:shadow-[0_4px_24px_rgba(224,170,48,0.4)] active:scale-[0.97]"
                      : "bg-[#3a3a4a] text-[#666677] cursor-not-allowed opacity-60"
                  }`}
              >
                Next
              </button>
            </div>
          </div>
        )}
        {!hasDatePicked && (
          <div
            style={{
              opacity: 0.5,
              transition: "opacity 0.3s ease",
            }}
            className="px-8 pb-6 text-right"
          >
            <p className="text-[#55556a] text-sm">
              Select a date to see available times
            </p>
          </div>
        )}
      </div>
    </SchedulerLayout>
  );
}
