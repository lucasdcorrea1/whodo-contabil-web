# whodo-contabil-web

[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

Accounting front-office for **Masson Contabilidade × Whodo** — a modern Vite + React + TypeScript SPA built on **shadcn/ui** (Radix primitives), Tailwind CSS, TanStack Query/Table, and Zustand for state.

## Tech stack

| Layer        | Tool                                                  |
| ------------ | ----------------------------------------------------- |
| Build tool   | Vite 5                                                |
| Language     | TypeScript 5                                          |
| UI library   | React 18                                              |
| Components   | [shadcn/ui](https://ui.shadcn.com/) (Radix primitives) + `lucide-react` icons |
| Styling      | Tailwind CSS + `tailwindcss-animate` + `class-variance-authority` + `tailwind-merge` |
| State        | Zustand                                               |
| Data         | TanStack Query + TanStack Table + Axios               |
| Forms        | React Hook Form + Zod + `@hookform/resolvers`         |
| Routing      | React Router v6                                       |
| Charts       | Recharts                                              |
| Dates        | `date-fns`                                            |
| Notifications| Sonner                                                |
| File upload  | `react-dropzone`                                      |

## Getting started

```bash
git clone https://github.com/lucasdcorrea1/whodo-contabil-web.git
cd whodo-contabil-web
npm install
npm run dev
```

## Environment variables

Create a `.env.local` at the project root (git-ignored). See `.env.example` for the expected values:

```env
VITE_API_URL=https://api.example.com
```

## Available scripts

| Script             | What it does                              |
| ------------------ | ----------------------------------------- |
| `npm run dev`      | Starts Vite in development mode.          |
| `npm run build`    | Type-checks and builds the production bundle. |
| `npm run preview`  | Serves the production build locally.      |
| `npm run lint`     | Runs ESLint.                              |

## Author

**Lucas Damas Correa**
- GitHub: [@lucasdcorrea1](https://github.com/lucasdcorrea1)
- LinkedIn: [lucas-damas](https://www.linkedin.com/in/lucas-damas/)

Released under the [MIT License](LICENSE).
