# Sweety - Frontend

React (Vite) client for the Sweety blood glucose tracker API.

## Setup

Requires Node.js 22.12+ and the backend running on port 5000.

```bash
npm ci
cp .env.example .env    # Windows: copy .env.example .env
npm run dev             # http://localhost:5173
```

The backend's `CORS_ORIGIN` must be `http://localhost:5173` (its default).

## Scripts

| Command                | Purpose                       |
| ---------------------- | ----------------------------- |
| `npm run dev`          | Development server            |
| `npm run build`        | Production build into `dist/` |
| `npm run lint`         | ESLint                        |
| `npm run format:check` | Prettier                      |
| `npm test`             | Unit tests                    |

## Structure

| Folder (`src/`) | Contents                                                       |
| --------------- | -------------------------------------------------------------- |
| `api/`          | HTTP client, error mapping and one module per backend resource |
| `app/`          | Router                                                         |
| `components/`   | Shared presentational components                               |
| `config/`       | Environment validation                                         |
| `constants/`    | Route paths and time slots                                     |
| `features/`     | Feature modules (auth, readings, reports)                      |
| `hooks/`        | Shared hooks                                                   |
| `layouts/`      | Signed-out and signed-in page shells                           |
| `pages/`        | One component per route                                        |
| `styles/`       | Design tokens and global styles                                |
| `utils/`        | Framework-independent helpers                                  |
