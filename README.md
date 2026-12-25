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

## Business rules

The API is authoritative; the client repeats the input rules for immediate feedback.

| Rule                               | Client                            | Server                                       |
| ---------------------------------- | --------------------------------- | -------------------------------------------- |
| Whole number, 40 to 600 mg/dl      | `features/readings/validation.js` | `reading.validator.js`                       |
| No future dates                    | Date picker limit and validation  | `reading.validator.js`                       |
| One reading per slot, four per day | One row per slot                  | `reading.service.js` and database constraint |
| Own readings only                  | Protected routes                  | Every query filtered by user                 |
| Report periods and figures         | Displays API results              | `reportPeriod.js`, `report.service.js`       |

"Today" comes from the API (`APP_TIME_ZONE`), not the browser clock.

## Deployment

Set the API address as described in `.env.example` before `npm run build`, serve `dist/`,
and rewrite unknown paths to `index.html` so that page refreshes work. Set the backend's
`CORS_ORIGIN` to the deployed address.
