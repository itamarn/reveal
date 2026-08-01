# Reveal v0.3 — generic local-first PWA

Reveal is a generic 12-week wellness/progress PWA. The public/static codebase contains **no personal health data**.

## Architecture
- `data/` — generic app defaults only; no personal seed values.
- `services/` — IndexedDB persistence, calculations, gamification, encryption.
- `repositories/` — storage abstraction.
- `view-models/` — app state and user actions.
- `views/` — each tab/onboarding is a separate view.
- `components/` — shared rendering primitives.
- `styles/` — premium light blue/violet design system.

The structure is intentionally MVVM-ish and designed for future migration/extension.

## Privacy
- No backend
- No account
- No analytics
- Health data stays in local IndexedDB
- Private `.reveal` imports/backups use AES-256-GCM with PBKDF2-SHA256 (200k iterations)
- Never commit private `.reveal` files to a public repository

## Run
```bash
python3 -m http.server 8080
```
Open `http://localhost:8080`.

## iPhone
Deploy the static folder over HTTPS, open in Safari, then Share → Add to Home Screen.
