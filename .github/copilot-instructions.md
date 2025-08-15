# Copilot Instructions for MyTasks Monorepo

This file tracks the setup, progress, and next steps for the MyTasks monolithic monorepo web application.

## Project Requirements
- Monorepo with Next.js + React + TypeScript frontend
- Node.js + TypeScript backend (Express)
- Modern, well-designed UI (light/dark modes, minimal/modern toggle)
- SOLID, DRY, Clean Code principles
- Comprehensive markdown documentation (what is being built, future improvements, areas for improvement)

## What Has Been Built So Far

- Monorepo structure with `apps/web` (frontend), `apps/api` (backend), and `docs/`
- Next.js + React + TypeScript frontend with modular components and CSS Modules
- Node.js + Express + TypeScript backend for task CRUD (in-memory)
- Modern UI: light/dark mode, minimal/modern toggle, responsive layout
- Task CRUD: add, edit (inline), delete, mark as done/undone
- Date tracking: created/done badges with tooltips
- Documentation in `README.md` and `docs/`

## What Is Missing / To Do

- Complete migration of all inline styles to CSS modules
- Further UI/UX polish (accessibility, mobile, animations)
- Error handling and loading states
- Internationalization (i18n)
- Automated and end-to-end tests
- Persistent database integration (backend)
- Authentication (OAuth, JWT, etc.)
- API rate limiting and validation
- Shared types/validation in `packages/`
- CI/CD setup
- Performance optimizations

## Progress Checklist
- [x] Clarify Project Requirements
- [x] Scaffold the Project
- [x] Customize the Project
- [x] Install Required Extensions
- [x] Compile the Project
- [x] Create and Run Task
- [x] Launch the Project
- [x] Ensure Documentation is Complete
- [x] Refactor frontend into modular components
- [x] Migrate most styles to CSS Modules
- [ ] Migrate all remaining inline styles to CSS Modules
- [ ] Add persistent database to backend
- [ ] Add authentication and validation
- [ ] Add automated tests and CI/CD
- [ ] Polish UI/UX and accessibility

---

Update this file as you complete each step. See `README.md` and `docs/` for more details.
