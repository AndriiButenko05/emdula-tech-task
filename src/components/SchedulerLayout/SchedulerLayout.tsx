import { useState, useEffect } from "react";
import { Clock, Video, Calendar, Globe } from "lucide-react";
import type { SchedulerLayoutProps } from "../../types/types";
import CookieModal from "../Cookiemodal/Cookiemodal";
export default function SchedulerLayout({
  children,
  subtitle,
}: SchedulerLayoutProps) {
  const [visible, setVisible] = useState(false);
  const [cookieOpen, setCookieOpen] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 20);
    return () => clearTimeout(t);
  }, []);
  return (
    <>
      <div
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(18px)",
          transition: "opacity 0.45s ease, transform 0.45s ease",
        }}
        className="w-full max-w-4xl bg-[#13121f] rounded-2xl overflow-hidden shadow-2xl"
      >
        <div className="px-8 pt-10 pb-6 text-center border-b border-white/10">
          <h1
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(-10px)",
              transition: "opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s",
            }}
            className="text-4xl font-bold text-white mb-4"
          >
            Consultation
          </h1>
          <div
            style={{
              opacity: visible ? 1 : 0,
              transition: "opacity 0.5s ease 0.25s",
            }}
            className="flex flex-wrap items-center justify-center gap-6 text-[#9090a0] text-sm"
          >
            <span className="flex items-center gap-2">
              <Clock size={16} /> 30 min
            </span>
            <span className="flex items-center gap-2">
              <Video size={16} /> Web conferencing details provided upon
              confirmation.
            </span>
            {subtitle && (
              <>
                <span className="flex items-center gap-2">
                  <Calendar size={16} /> {subtitle.datetime}
                </span>
                <span className="flex items-center gap-2">
                  <Globe size={16} /> {subtitle.timezone}
                </span>
              </>
            )}
          </div>
        </div>
        {children}
        <div className="px-8 py-4 text-center border-t border-white/10">
          <button
            onClick={() => setCookieOpen(true)}
            className="text-[#c89a2e] text-sm hover:text-[#e0aa30] transition-colors duration-200"
          >
            Cookie settings
          </button>
        </div>
      </div>
      <CookieModal isOpen={cookieOpen} onClose={() => setCookieOpen(false)} />
    </>
  );
}
