import { useEffect, useRef, useState } from "react";
import { TIMEZONES } from "../../utils/time";
import { ChevronDown, Globe } from "lucide-react";
export function TimezoneDropdown({
  value,
  onChange,
}: {
  value: (typeof TIMEZONES)[0];
  onChange: (tz: (typeof TIMEZONES)[0]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [dropPos, setDropPos] = useState<{
    top: number;
    left: number;
    width: number;
  } | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        ref.current &&
        !ref.current.contains(e.target as Node) &&
        btnRef.current &&
        !btnRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);
  const handleOpen = () => {
    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      const dropdownHeight = TIMEZONES.length * 42;
      const spaceBelow = window.innerHeight - rect.bottom;
      const openUpward = spaceBelow < dropdownHeight + 16;
      setDropPos({
        top: openUpward ? rect.top - dropdownHeight - 8 : rect.bottom + 8,
        left: rect.left,
        width: Math.max(rect.width, 288),
      });
    }
    setOpen((o) => !o);
  };
  return (
    <div className="relative">
      <button
        ref={btnRef}
        onClick={handleOpen}
        className="flex items-center gap-2 text-[#9090a0] hover:text-white transition-colors duration-200 text-sm"
      >
        <Globe size={15} className="text-[#c89a2e]" />
        <span>
          {value.label} ({value.example})
        </span>
        <ChevronDown
          size={13}
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease",
          }}
        />
      </button>
      {open && dropPos && (
        <div
          ref={ref}
          style={{
            position: "fixed",
            top: dropPos.top,
            left: dropPos.left,
            width: dropPos.width,
            zIndex: 9999,
          }}
        >
          <div
            style={{
              opacity: open ? 1 : 0,
              transform: open ? "scaleY(1)" : "scaleY(0.95)",
              transformOrigin: "top",
              transition: "opacity 0.18s ease, transform 0.18s ease",
            }}
            className="bg-[#1c1b2a] border border-[#2e2d3e] rounded-xl shadow-2xl overflow-hidden"
          >
            {TIMEZONES.map((tz, i) => (
              <button
                key={tz.label}
                onClick={() => {
                  onChange(tz);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors duration-150
                  ${
                    value.label === tz.label
                      ? "bg-[#3d2e10] text-[#e0aa30]"
                      : "text-[#9090a0] hover:bg-[#252435] hover:text-white"
                  }`}
                style={{
                  opacity: open ? 1 : 0,
                  transform: open ? "translateX(0)" : "translateX(-8px)",
                  transition: `opacity 0.2s ease ${i * 25}ms, transform 0.2s ease ${i * 25}ms, background 0.15s`,
                }}
              >
                <span>{tz.label}</span>
                <span className="text-xs opacity-60">{tz.offset}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
