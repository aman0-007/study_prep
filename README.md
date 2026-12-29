# MBA Prep Planner (PWA)

An offline-first Progressive Web App for daily study routines, weekly tracking, and a 17-week MBA prep roadmap, designed with a calm Notion / Samsung Notes–inspired interface.

## Features
- **Today**: Date stepper, progress summary, **All / Left / Done** filters, category pills, live `NOW` highlight with remaining time, and a ruled **Notes & Mistake Log** sheet with sleep stepper and auto-save.
- **Week**: Weekly study target progress, stacked daily Study/Coding mini bar chart, and day-by-day breakdown.
- **17-Week Plan**: Phased roadmap with completion tracking and quick links to jump to any week.
- **Settings**: **System / Light / Dark** appearance, editable start date & weekly study target, collapsible **Weekday / Saturday / Sunday** routine editor with reordering and reset-to-defaults, plus JSON backup export/import.
- **Offline-first**: Network-first service worker (`mba-prep-v5`) for app shell updates with cached offline fallback.

## Run locally
`python3 -m http.server 8000`, then open `http://localhost:8000`.

## Install on a phone
Deploy with GitHub Pages (Settings > Pages > Deploy from branch `main` / root) and open the HTTPS URL:
- **Android (Chrome)**: Menu > Install app / Add to Home screen
- **iPhone (Safari)**: Share > Add to Home Screen

Progress is stored locally in the browser (`localStorage`). Use **Settings > Backup & Storage > Export** to keep a backup or move it across devices.
