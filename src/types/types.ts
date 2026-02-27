export interface DateTimeSelection {
  date: Date;
  time: string;
}

export interface BookingDetails {
  name: string;
  email: string;
  guestEmail: string;
  notes: string;
}

export interface SubtitleProps {
  datetime: string;
  timezone: string;
}
export interface CookieCategory {
  id: string;
  label: string;
  description: string;
  required?: boolean;
  defaultOn?: boolean;
}
export type Step = 1 | 2 | 3;
export interface DetailsProps {
  selectedDate: Date | null;
  selectedTime: string | null;
  onSubmit: (details: BookingDetails) => void;
  onBack: () => void;
}
export interface AnimatedFieldProps {
  children: React.ReactNode;
  delay?: number;
}
export interface ChooseDateTimeProps {
  onNext: (selection: DateTimeSelection) => void;
  initialDate: Date | null;
  initialTime: string | null;
}
export interface DoneProps {
  selectedDate: Date | null;
  selectedTime: string | null;
  bookingDetails: BookingDetails | null;
  onReset: () => void;
}
export interface SchedulerLayoutProps {
  children: React.ReactNode;
  subtitle?: SubtitleProps;
}
export  interface CookieModalProps {
  isOpen: boolean;
  onClose: () => void;
}
export interface Toggle {
  [key: string]: boolean;
}