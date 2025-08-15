

# MyTasks Monorepo

MyTasks is a modern, monolithic web application inspired by Google Tasks, built for productivity, maintainability, and extensibility. It follows best practices in software engineering and is organized as a monorepo.

## What Has Been Built So Far

- **Monorepo structure** with Next.js + React + TypeScript frontend (`apps/web`) and Node.js + Express + TypeScript backend (`apps/api`).
- **Frontend**:
	- Modern, clean UI with light/dark mode toggle.
	- Task CRUD: add, edit (inline), delete, mark as done/undone.
	- Date tracking: created and done dates with badges and tooltips.
	- Minimal/modern UI toggle.
	- Order by created/done status.
	- Responsive layout and modular React components (`TaskList`, `TaskItem`, `TaskBadges`, `TaskActions`, `TaskInput`).
	- CSS Modules for styling, with most inline styles migrated.
- **Backend**:
	- Node.js + Express API for task CRUD (in-memory or file-based storage).
- **Documentation**:
	- Markdown docs in `docs/` and project root.
	- Progress tracked in `.github/copilot-instructions.md`.

## What Is Missing / To Do

- **Frontend**:
	- Complete migration of all inline styles to CSS modules.
	- Further UI/UX polish (accessibility, mobile responsiveness, animations).
	- Error handling and loading states.
	- Internationalization (i18n).
	- Automated and end-to-end tests.
- **Backend**:
	- Persistent database integration (currently in-memory).
	- Authentication (OAuth, JWT, etc.).
	- API rate limiting and validation.
	- Tests for API endpoints.
- **Monorepo/General**:
	- Shared types/validation in `packages/`.
	- CI/CD setup.
	- Performance optimizations.
	- Accessibility (a11y) improvements.

## Monorepo Structure

- `apps/web` – Next.js frontend
- `apps/api` – Node.js backend
- `packages/` – Shared code and libraries (planned)
- `docs/` – Documentation

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm (v9+ recommended)

### Install dependencies
```bash
cd apps/web && npm install
cd ../../apps/api && npm install
```

### Run frontend
```bash
cd apps/web
npm run dev
```

### Run backend
```bash
cd apps/api
npx ts-node src/index.ts
```

## Development Principles
- **SOLID:** Each module/class/function has a single responsibility and is open for extension but closed for modification.
- **DRY:** Shared logic is abstracted into reusable functions or packages.
- **Clean Code:** Code is readable, well-documented, and follows consistent conventions.

## See Also

- `docs/` for more details and design decisions.
- `.github/copilot-instructions.md` for progress tracking.
