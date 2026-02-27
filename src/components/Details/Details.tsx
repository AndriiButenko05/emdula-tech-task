import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import type { DetailsProps, SubtitleProps } from "../../types/types";
import { formatDateTime } from "../../utils/time";
import SchedulerLayout from "../SchedulerLayout/SchedulerLayout";
import { AnimatedField } from "../AnimatedField/AnimatedField";
export default function Details({
  selectedDate,
  selectedTime,
  onSubmit,
  onBack,
}: DetailsProps) {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [guestEmail, setGuestEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [showGuests, setShowGuests] = useState<boolean>(false);
  const [guestVisible, setGuestVisible] = useState<boolean>(false);
  const [errors, setErrors] = useState<
    Partial<Record<"name" | "email", string>>
  >({});
  const subtitle: SubtitleProps = {
    datetime: formatDateTime(selectedDate, selectedTime),
    timezone: "European Time",
  };
  const inputCls = (err?: string): string =>
    `w-full bg-[#1c1b2a] border ${err ? "border-red-500" : "border-[#2e2d3e] focus:border-[#c89a2e]"} rounded-xl px-4 py-3 text-white placeholder-[#55556a] focus:outline-none transition-all duration-200`;
  const handleSubmit = (): void => {
    const errs: Partial<Record<"name" | "email", string>> = {};
    if (!name.trim()) errs.name = "Name is required";
    if (!email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "Invalid email address";
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSubmit({ name, email, guestEmail: showGuests ? guestEmail : "", notes });
  };
  const handleAddGuests = (): void => {
    setShowGuests(true);
    setTimeout(() => setGuestVisible(true), 20);
  };
  return (
    <SchedulerLayout subtitle={subtitle}>
      <div className="px-8 py-8 max-w-lg mx-auto">
        <AnimatedField delay={0}>
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={onBack}
              style={{ transition: "color 0.2s, transform 0.15s" }}
              className="text-[#9090a0] hover:text-white hover:-translate-x-0.5"
            >
              <ChevronLeft size={22} />
            </button>
            <h2 className="text-xl font-bold text-white">Enter details</h2>
          </div>
        </AnimatedField>
        <AnimatedField delay={60}>
          <div className="mb-5">
            <label className="block text-white mb-1 text-sm font-medium">
              Name <span className="text-[#e0aa30]">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((p) => ({ ...p, name: "" }));
              }}
              className={inputCls(errors.name)}
            />
            {errors.name && (
              <p
                style={{ animation: "shake 0.3s ease" }}
                className="text-red-400 text-xs mt-1"
              >
                {errors.name}
              </p>
            )}
          </div>
        </AnimatedField>
        <AnimatedField delay={120}>
          <div className="mb-5">
            <label className="block text-white mb-1 text-sm font-medium">
              Email <span className="text-[#e0aa30]">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((p) => ({ ...p, email: "" }));
              }}
              className={inputCls(errors.email)}
            />
            {errors.email && (
              <p
                style={{ animation: "shake 0.3s ease" }}
                className="text-red-400 text-xs mt-1"
              >
                {errors.email}
              </p>
            )}
          </div>
        </AnimatedField>
        <AnimatedField delay={180}>
          {!showGuests ? (
            <button
              onClick={handleAddGuests}
              style={{ transition: "background 0.2s, transform 0.15s" }}
              className="mb-5 px-5 py-2.5 rounded-full border border-[#c89a2e] text-[#c89a2e] font-semibold text-sm hover:bg-[#3d2e10] hover:scale-[1.03] active:scale-[0.97]"
            >
              Add Guests
            </button>
          ) : (
            <div
              style={{
                opacity: guestVisible ? 1 : 0,
                transform: guestVisible ? "translateY(0)" : "translateY(-8px)",
                transition: "opacity 0.3s ease, transform 0.3s ease",
              }}
              className="mb-5"
            >
              <label className="block text-white mb-1 text-sm font-medium">
                Guest Email(s)
              </label>
              <input
                type="email"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                className={inputCls()}
                autoFocus
              />
            </div>
          )}
        </AnimatedField>
        <AnimatedField delay={240}>
          <div className="mb-7">
            <label className="block text-[#9090a0] mb-2 text-sm">
              Please share anything that will help prepare our meeting
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="w-full bg-[#1c1b2a] border border-[#2e2d3e] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#c89a2e] transition-all duration-200 resize-none"
            />
          </div>
        </AnimatedField>
        <AnimatedField delay={300}>
          <button
            onClick={handleSubmit}
            style={{
              transition: "background 0.2s, transform 0.15s, box-shadow 0.2s",
            }}
            className="px-8 py-4 rounded-xl bg-[#e0aa30] text-black font-bold text-base hover:bg-[#f0c040] hover:scale-[1.03] hover:shadow-[0_4px_24px_rgba(224,170,48,0.4)] active:scale-[0.97]"
          >
            Schedule Event
          </button>
        </AnimatedField>
      </div>
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
      `}</style>
    </SchedulerLayout>
  );
}
