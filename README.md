# TaskBoard

A responsive, local-first mini project management app built with Next.js App Router, JavaScript, Tailwind CSS, reusable shadcn/ui-inspired components, and Vitest + React Testing Library.

## Requirements
- Windows 11
- Node.js 20.9 or newer (LTS recommended)
- npm
- VS Code (recommended)

## Windows 11 setup
1. Install Node.js LTS from https://nodejs.org/ and restart your terminal.
2. Open this folder in VS Code.
3. Open Terminal → New Terminal (PowerShell).
4. Run `node -v` and `npm -v` to verify installation.
5. Run `npm install`.
6. Run `npm run dev`.
7. Open http://localhost:3000 in your browser.

## Run tests
- `npm test` — run all tests once.
- `npm run test:watch` — watch tests while developing.

## Production build
- `npm run build`
- `npm start`

## Features
- Dashboard summary cards and per-project progress.
- Project create, edit, and delete. Deleting a project also deletes its tasks after confirmation.
- Task create, edit, delete, status changes, priority, due date, and description.
- Task search and status, priority, and project filters.
- Dark/light theme preference.
- Responsive sidebar and mobile navigation.
- Local persistence in browser `localStorage`.

## Data and privacy
This starter intentionally has no server/database. Data is stored in the browser profile on the device where it was created. Clearing browser site data or using another browser/device will not carry the data over. Use the browser's own profile backup/export facilities if you need a backup; a future version can add JSON import/export or a database.

## Project structure
```
app/                  Next.js App Router pages and global styles
components/           TaskBoard application and reusable UI components
components/ui/        Button, Card, Badge, Modal components
lib/                  Storage and utility helpers
 tests/                Vitest and Testing Library tests
```

## Notes
- The dashboard is available at `/dashboard`; projects at `/projects`; tasks at `/tasks`.
- The starter data is only sample content. Create, edit, or delete it from the UI.
- UI primitives follow shadcn/ui conventions and are kept in `components/ui` so you can later replace or extend them with generated shadcn components.
- Next.js Server Components are used for route entry points; the interactive workspace is a Client Component because it uses state, browser storage, and event handlers.
