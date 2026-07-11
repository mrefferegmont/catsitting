# Nellies Katte Pasning

A modern Next.js single-page application for booking cat sitting services.

## Features

- 📅 Date range picker (start/end dates with calendar)
- 🐱 Cat count selector
- 🏠 Indoor/outdoor cat type selection
- 📝 Cat description textarea
- ✅ Booking confirmation flow
- 🔌 Mock API layer ready to connect a real backend

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Connecting a Backend

All API calls are in `src/lib/api.ts`. Replace the mock implementations with real `fetch` calls to your backend. The `NEXT_PUBLIC_API_BASE_URL` environment variable is already wired up for the API base URL.

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [react-day-picker](https://react-day-picker.js.org/) v10
- [date-fns](https://date-fns.org/)
