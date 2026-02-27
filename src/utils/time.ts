import type { CookieCategory } from "../types/types";

export const MONTH_NAMES: string[] = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export const DAY_NAMES: string[] = ["MON","TUE","WED","THU","FRI","SAT","SUN"];

export const TIME_SLOTS: string[] = [
  "8:00","8:30","9:00","9:30","10:00","10:30",
  "11:00","11:30","12:00","12:30","13:00","13:30",
  "14:00","14:30","15:00",
];

export function addThirtyMin(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const total = h * 60 + m + 30;
  return `${Math.floor(total / 60)}:${total % 60 === 0 ? "00" : total % 60}`;
}

export function formatDateTime(date: Date | null, time: string | null): string {
  if (!date || !time) return "";
  const days = [
    "Sunday","Monday","Tuesday","Wednesday",
    "Thursday","Friday","Saturday",
  ];
  return `${time} - ${addThirtyMin(time)}, ${days[date.getDay()]}, ${MONTH_NAMES[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}
export const CATEGORIES: CookieCategory[] = [
  {
    id: "necessary",
    label: "Strictly Necessary",
    description: "Required for the website to function. Cannot be disabled.",
    required: true,
    defaultOn: true,
  },
  {
    id: "functional",
    label: "Functional",
    description:
      "Enable personalised features like remembering your timezone and preferences.",
    defaultOn: true,
  },
  {
    id: "analytics",
    label: "Analytics",
    description:
      "Help us understand how visitors interact with our scheduling tool.",
    defaultOn: false,
  },
  {
    id: "marketing",
    label: "Marketing",
    description:
      "Used to deliver relevant advertisements and track campaign effectiveness.",
    defaultOn: false,
  },
];
export const TIMEZONES = [
  { label: "Central European Time", offset: "UTC+1", example: "8:11pm" },
  { label: "Eastern European Time", offset: "UTC+2", example: "9:11pm" },
  { label: "Greenwich Mean Time", offset: "UTC+0", example: "7:11pm" },
  { label: "Eastern Standard Time", offset: "UTC-5", example: "2:11pm" },
  { label: "Pacific Standard Time", offset: "UTC-8", example: "11:11am" },
  { label: "India Standard Time", offset: "UTC+5:30", example: "12:41am" },
  { label: "Japan Standard Time", offset: "UTC+9", example: "4:11am" },
  { label: "Australian Eastern Time", offset: "UTC+10", example: "5:11am" },
];