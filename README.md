# Booking Web (Clean Architecture)

This is a minimal Vite + React + TypeScript starter for a Booking application organized with a Clean Architecture structure.

Key folders:
- `src/presentation` — UI, pages, components
- `src/domain` — Entities and domain types
- `src/data` — Repositories and data mapping
- `src/services` — API client and external integrations
- `src/styles` — Global CSS

Run locally:

```bash
# install deps
npm install
# dev server
npm run dev
```

Notes:
- The `api` client points to `VITE_API_BASE`. Set it in a `.env` file for local development.
- The code intentionally keeps separation of concerns so you can replace the data layer with mocks or other backends easily.

Next steps I can take for you:
- Add tests and linting config
- Implement authentication and state management
- Hook to a real backend and seed data

# booking-app-backend-web
