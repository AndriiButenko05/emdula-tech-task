# Calls Schedule

A clean booking/scheduling app where users can pick a date and time for a 30-minute consultation call. Think of it like a mini Calendly — pick a day, pick a time, fill in your details, done.

## What it does

- Shows a calendar where you can pick an available day (weekdays only, no past dates)
- Once you pick a day, time slots appear on the right (8:00 – 15:00 in 30-min intervals)
- If you pick today, times that already passed are greyed out and blocked
- You can change the timezone and the displayed times update accordingly
- After picking a time you fill in your name, email, and optionally add guests or a note
- At the end you get a confirmation screen with your booking summary
- Cookie settings modal included

## Tech stack

- **React** — UI and all the interactive stuff
- **TypeScript** — typed components and props so things don't break silently
- **Tailwind CSS** — styling
- **Lucide React** — icons

## Project structure

```
src/
│
├── App.tsx                # Root component, handles which step is shown
├── types.ts               # Shared TypeScript types
├── utils.ts               # Helper functions and constants (time slots, date formatting)
│
└── components/
    │
    ├── SchedulerLayout/
    │   └── SchedulerLayout.tsx      # Shared header/footer wrapper used on all screens
    │
    ├── ChooseDateTime/
    │   └── ChooseDateTime.tsx       # Step 1 — calendar + time slot picker + timezone
    │
    ├── Details/
    │   └── Details.tsx              # Step 2 — name, email, guests, notes form
    │
    ├── Done/
    │   └── Done.tsx                 # Step 3 — confirmation screen
    │
    └── CookieModal/
        └── CookieModal.tsx          # Cookie settings modal

```

## Getting started

```bash
npm install
npm run dev
```

Make sure you have `lucide-react` installed:

```bash
npm install lucide-react
```
