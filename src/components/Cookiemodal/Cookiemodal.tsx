import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { CATEGORIES } from "../../utils/time";
import type { CookieModalProps, Toggle } from "../../types/types";
import { Switch } from "../Switch/Switch";
export default function CookieModal({ isOpen, onClose }: CookieModalProps) {
  const [visible, setVisible] = useState(false);
  const [toggles, setToggles] = useState<Toggle>(
    Object.fromEntries(CATEGORIES.map((c) => [c.id, c.defaultOn ?? false])),
  );
  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => setVisible(true), 20);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(t);
    }
  }, [isOpen]);
  const handleAcceptAll = () => {
    setToggles(Object.fromEntries(CATEGORIES.map((c) => [c.id, true])));
    handleClose();
  };
  const handleRejectAll = () => {
    setToggles(
      Object.fromEntries(
        CATEGORIES.map((c) => [c.id, c.required ? true : false]),
      ),
    );
    handleClose();
  };
  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 300);
  };
  if (!isOpen) return null;
  return (
    <>
      <div
        onClick={handleClose}
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
      />
      <div
        style={{
          opacity: visible ? 1 : 0,
          transform: visible
            ? "translateY(0) scale(1)"
            : "translateY(24px) scale(0.97)",
          transition:
            "opacity 0.35s ease, transform 0.35s cubic-bezier(0.34,1.2,0.64,1)",
        }}
        className="fixed inset-x-4 bottom-6 md:inset-auto md:left-1/2 md:-translate-x-1/2 md:top-1/2 md:-translate-y-1/2 md:w-[520px] bg-[#13121f] border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-white/10">
          <h2 className="text-white font-bold text-lg">Cookie Settings</h2>
          <button
            onClick={handleClose}
            className="text-[#9090a0] hover:text-white transition-colors duration-200 hover:rotate-90 transition-transform"
            style={{ transition: "color 0.2s, transform 0.2s" }}
          >
            <X size={20} />
          </button>
        </div>
        <div className="px-6 py-4">
          <p className="text-[#9090a0] text-sm mb-5 leading-relaxed">
            We use cookies to enhance your scheduling experience. You can manage
            your preferences below.
          </p>
          <div className="space-y-4">
            {CATEGORIES.map((cat, i) => (
              <div
                key={cat.id}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateX(0)" : "translateX(-12px)",
                  transition: `opacity 0.3s ease ${i * 60 + 100}ms, transform 0.3s ease ${i * 60 + 100}ms`,
                }}
                className="flex items-start gap-4 p-4 bg-[#1c1b2a] rounded-xl"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-white text-sm font-semibold">
                      {cat.label}
                    </span>
                    {cat.required && (
                      <span className="text-[10px] bg-[#3d2e10] text-[#c89a2e] px-2 py-0.5 rounded-full font-medium">
                        Required
                      </span>
                    )}
                  </div>
                  <p className="text-[#9090a0] text-xs leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <Switch
                  checked={toggles[cat.id]}
                  onChange={(v) => setToggles((p) => ({ ...p, [cat.id]: v }))}
                  disabled={cat.required}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="px-6 pb-6 pt-3 flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleRejectAll}
            style={{ transition: "background 0.2s, transform 0.15s" }}
            className="flex-1 py-3 rounded-xl border border-[#2e2d3e] text-[#9090a0] text-sm font-semibold hover:border-[#c89a2e] hover:text-[#c89a2e] hover:scale-[1.02] active:scale-[0.98]"
          >
            Reject All
          </button>
          <button
            onClick={() => handleClose()}
            style={{ transition: "background 0.2s, transform 0.15s" }}
            className="flex-1 py-3 rounded-xl border border-[#c89a2e] text-[#c89a2e] text-sm font-semibold hover:bg-[#3d2e10] hover:scale-[1.02] active:scale-[0.98]"
          >
            Save Preferences
          </button>
          <button
            onClick={handleAcceptAll}
            style={{
              transition: "background 0.2s, transform 0.15s, box-shadow 0.2s",
            }}
            className="flex-1 py-3 rounded-xl bg-[#e0aa30] text-black text-sm font-bold hover:bg-[#f0c040] hover:scale-[1.02] hover:shadow-[0_4px_20px_rgba(224,170,48,0.35)] active:scale-[0.98]"
          >
            Accept All
          </button>
        </div>
      </div>
    </>
  );
}
