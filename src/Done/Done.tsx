import { useState, useEffect } from "react";
import { Calendar, Globe, CheckCircle } from "lucide-react";
import type { DoneProps } from "../types/types";
import { formatDateTime } from "../utils/time";
import CookieModal from "../components/Cookiemodal/Cookiemodal";
export default function Done({
  selectedDate,
  selectedTime,
  bookingDetails,
  onReset,
}: DoneProps) {
  const [cookieOpen, setCookieOpen] = useState(false);
  const [phase, setPhase] = useState<number>(0);
  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 100),
      setTimeout(() => setPhase(2), 400),
      setTimeout(() => setPhase(3), 650),
      setTimeout(() => setPhase(4), 850),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);
  return (
    <>
      <div
        style={{
          opacity: phase >= 1 ? 1 : 0,
          transform:
            phase >= 1
              ? "scale(1) translateY(0)"
              : "scale(0.95) translateY(20px)",
          transition: "opacity 0.4s ease, transform 0.4s ease",
        }}
        className="w-full max-w-md bg-[#13121f] rounded-2xl overflow-hidden shadow-2xl text-center"
      >
        <div className="px-8 pt-12 pb-10">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div
                style={{
                  opacity: phase >= 2 ? 1 : 0,
                  transform: phase >= 2 ? "scale(1)" : "scale(0.5)",
                  transition:
                    "opacity 0.4s ease, transform 0.4s cubic-bezier(0.34,1.56,0.64,1)",
                }}
                className="w-20 h-20 rounded-full bg-[#2a2010] flex items-center justify-center"
              >
                <CheckCircle
                  size={44}
                  className="text-[#e0aa30]"
                  strokeWidth={1.5}
                />
              </div>
              {phase >= 2 && (
                <div
                  className="absolute inset-0 rounded-full border-2 border-[#e0aa30]"
                  style={{ animation: "pingOnce 0.7s ease-out forwards" }}
                />
              )}
            </div>
          </div>
          <div
            style={{
              opacity: phase >= 2 ? 1 : 0,
              transform: phase >= 2 ? "translateY(0)" : "translateY(10px)",
              transition: "opacity 0.4s ease 0.1s, transform 0.4s ease 0.1s",
            }}
          >
            <h1 className="text-3xl font-bold text-white mb-2">
              You are scheduled
            </h1>
            <p className="text-[#9090a0] mb-8">
              A calendar invitation has been sent to your email address.
            </p>
          </div>
          <div
            style={{
              opacity: phase >= 3 ? 1 : 0,
              transform: phase >= 3 ? "translateY(0)" : "translateY(14px)",
              transition: "opacity 0.4s ease, transform 0.4s ease",
            }}
            className="bg-[#1c1b2a] rounded-2xl p-6 text-left space-y-3 mb-8"
          >
            <div className="text-[#9090a0] text-xs font-medium uppercase tracking-widest">
              Schedule eClosing
            </div>
            {bookingDetails?.name && (
              <div className="text-white font-semibold text-lg">
                {bookingDetails.name}
              </div>
            )}
            <div className="flex items-start gap-3">
              <Calendar size={16} className="mt-0.5 shrink-0 text-[#c89a2e]" />
              <span className="text-white text-sm">
                {formatDateTime(selectedDate, selectedTime)}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Globe size={16} className="shrink-0 text-[#c89a2e]" />
              <span className="text-white text-sm">European Time</span>
            </div>
          </div>
          <div
            style={{
              opacity: phase >= 4 ? 1 : 0,
              transform: phase >= 4 ? "translateY(0)" : "translateY(10px)",
              transition: "opacity 0.35s ease, transform 0.35s ease",
            }}
          >
            <button
              onClick={onReset}
              style={{ transition: "background 0.2s, transform 0.15s" }}
              className="px-8 py-3 rounded-xl border border-[#c89a2e] text-[#c89a2e] font-semibold text-sm hover:bg-[#3d2e10] hover:scale-[1.03] active:scale-[0.97]"
            >
              Schedule another event
            </button>
          </div>
        </div>
        <div className="px-8 py-4 border-t border-white/10">
          <button
            className="text-[#c89a2e] text-sm hover:text-[#e0aa30] transition-colors duration-200"
            onClick={() => setCookieOpen(true)}
          >
            Cookie settings
          </button>
        </div>
        <style>{`
        @keyframes pingOnce {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(1.7); opacity: 0; }
        }
      `}</style>
      </div>
      <CookieModal isOpen={cookieOpen} onClose={() => setCookieOpen(false)} />
    </>
  );
}
