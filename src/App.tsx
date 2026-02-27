import { useState } from "react";
import type { BookingDetails, DateTimeSelection, Step } from "./types/types";
import ChooseDateTime from "./components/ChooseDateTime/ChooseDateTime";
import Details from "./components/Details/Details";
import Done from "./Done/Done";
export default function App() {
  const [step, setStep] = useState<Step>(1);
  const [stepKey, setStepKey] = useState<number>(0);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(
    null,
  );
  const goTo = (s: Step): void => {
    setStepKey((k) => k + 1);
    setStep(s);
  };
  const handleDateTimeNext = ({ date, time }: DateTimeSelection): void => {
    setSelectedDate(date);
    setSelectedTime(time);
    goTo(2);
  };
  const handleDetailsSubmit = (details: BookingDetails): void => {
    setBookingDetails(details);
    goTo(3);
  };
  const handleReset = (): void => {
    setSelectedDate(null);
    setSelectedTime(null);
    setBookingDetails(null);
    goTo(1);
  };
  return (
    <div className="min-h-screen bg-[#0d0d14] flex items-center justify-center p-4">
      <div key={stepKey} className="w-full flex justify-center">
        {step === 1 && (
          <ChooseDateTime
            onNext={handleDateTimeNext}
            initialDate={selectedDate}
            initialTime={selectedTime}
          />
        )}
        {step === 2 && (
          <Details
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onSubmit={handleDetailsSubmit}
            onBack={() => goTo(1)}
          />
        )}
        {step === 3 && (
          <Done
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            bookingDetails={bookingDetails}
            onReset={handleReset}
          />
        )}
      </div>
    </div>
  );
}
