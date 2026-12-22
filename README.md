# Thikr Counter

An offline-first Islamic dhikr counter built with React, TypeScript, Capacitor, and SQLite — with a bilingual Arabic (RTL) / English interface, session history, daily streaks, and achievement badges.

## Overview

Thikr Counter helps you keep a daily habit of dhikr (remembrance of Allah) in the browser and on Android. Choose one of 12 built-in athkar (or add your own), tap the counter toward a target, and save each session. The app records your daily activity streak, awards badges at 100, 150, 200, and 300 consecutive days, and shows lifetime and streak statistics.

All data is stored locally on the device in SQLite: `@capacitor-community/sqlite` on Android, and `jeep-sqlite` (SQLite compiled to WebAssembly, persisted to IndexedDB) in the browser. No account or backend is required, and user data stays on the device.

## Features

- **12 seeded athkar** — SubhanAllah, Alhamdulillah, Allahu Akbar, La ilaha illAllah, Astaghfirullah, and more, each with Arabic text, an English name and translation/meaning, and an optional target count (such as 33, 100, or 7).
- **Tap counter** — a large animated counter button with tap ripples, a target progress bar, decrement, and reset.
- **Session persistence** — the selected thikr and current count are persisted to SQLite (debounced) and restored when the app reopens.
- **Session history** — saving a session records the thikr, count, date, and time. The History tab shows total count and session count, lists each saved session, and can clear all history after confirmation.
- **Daily streaks** — saving a session marks the current day as active. The app computes your current streak, total active days, and best streak.
- **Achievement badges** — Bronze (100 days), Silver (150 days), Gold (200 days), and Special (300 days) badges for consecutive days of dhikr, with locked and earned states.
- **Custom athkar** — in Settings you can add a thikr with an Arabic name (required), English name, translation, and optional target count, or delete entries (the last remaining thikr cannot be deleted).
- **Bilingual interface** — Arabic (default, right-to-left) and English (left-to-right), loaded with i18next; the selected language is stored in SQLite and restored at startup.
- **Settings and statistics** — totals for thikr count, sessions, current streak, and best streak; a clear-all-data action that removes sessions, streaks, badges, and stored settings while keeping the thikr list and chosen language.
- **Android shell** — a Capacitor Android project (`appId: com.ryl.app`, app name "Thikr tracker") is checked in under `android/`. A web app manifest and icon set are included for the web build.

## Tech stack

| Layer | Technology |
| --- | --- |
| UI | React 18, TypeScript, Vite 5, Tailwind CSS 3, Framer Motion, lucide-react, React Router 6 |
| Localization | i18next and react-i18next (`public/locales/ar`, `public/locales/en`) |
| Local data | `@capacitor-community/sqlite`, `jeep-sqlite` (SQLite WASM on the web, persisted to IndexedDB) |
| Mobile | Capacitor 8 with an Android project in `android/` |
| Deployment | Cloudflare Pages through Wrangler (`npm run deploy`); optional PM2 config in `ecosystem.config.cjs` |

## Project structure

```text
thikr-app/
|-- src/
|   |-- main.tsx              # initializes SQLite and the saved language before rendering
|   |-- App.tsx               # routes for Home, History, Badges, and Settings + bottom navigation
|   |-- pages/                # HomePage, HistoryPage, BadgesPage, SettingsPage
|   |-- components/           # IslamicHeader, BottomNav, BadgeCard, HistoryItem, Toast
|   |-- hooks/                # useCounter (counter state + debounced persistence), useStreak
|   |-- services/
|   |   |-- db.ts             # SQLite connection, schema, and default seed data
|   |   |-- db-storage.ts     # CRUD for thikr, sessions, streaks, badges, and settings
|   |   `-- badges.ts         # badge definitions and streak thresholds
|   |-- data/thikr-list.ts    # Thikr type and the 12 default athkar
|   `-- i18n/                 # i18next setup (Arabic and English)
|-- public/
|   |-- locales/              # ar/translation.json, en/translation.json
|   `-- manifest.webmanifest  # web app manifest and icon entries
|-- android/                  # Capacitor Android project
|-- assets/                   # icon and splash sources for @capacitor/assets
|-- capacitor.config.ts       # Capacitor config (appId, app name, SQLite plugin options)
|-- vite.config.ts            # copies sql-wasm.wasm into dist/assets on build
`-- wrangler.jsonc            # Cloudflare Pages configuration (output: dist)
```

## Getting started

### Prerequisites

- Node.js 18+ and npm
- For Android builds: Android Studio with an Android SDK (the Capacitor Android project is already checked in)

### Run the web app

```bash
npm install
npm run dev      # Vite dev server on http://localhost:3000 (also exposed on the LAN via --host)
```

On the web, SQLite runs through `jeep-sqlite` and persists to IndexedDB. The Vite build copies `sql-wasm.wasm` from `sql.js` into `dist/assets/`.

### Build and preview

```bash
npm run build    # production build in dist/
npm run preview  # preview the production build locally
```

### Deploy to Cloudflare Pages

```bash
npm run deploy   # runs the build, then `wrangler pages deploy dist` (requires Wrangler authentication)
```

### Android

The Android project uses the application ID `com.ryl.app` and loads the built web assets from `dist/`:

```bash
npm run build
npx cap sync android
npx cap open android   # or build with Gradle from the android/ folder
```

## License

Licensed under the [PolyForm Noncommercial License 1.0.0](LICENSE). Commercial use requires a separate license from the copyright holder. Third-party dependencies remain under their respective licenses.
