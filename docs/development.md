# OceanXplorer — Developer & Contributor Guide

## 1. Environment Setup

- **Node.js**: Version `v18.0.0` or higher (verified on Node `v22.18.0`).
- **Package Manager**: `npm` `v9.x` or higher.
- **Git**: Version `2.x`.

```bash
# Clone the repository
git clone https://github.com/Prayas536/sih-ocean.git
cd sih-ocean

# Install monorepo dependencies
npm install
npm run install:all
```

---

## 2. Common Scripts

| Command | Action |
|:---|:---|
| `npm run dev` | Starts backend (`:3001`) and frontend (`:5173`) concurrently. |
| `npm run dev:frontend` | Starts only the Vite frontend dev server. |
| `npm run dev:backend` | Starts only the Express backend with hot reloading. |
| `npm run typecheck` | Type-checks both frontend and backend TypeScript codebases. |
| `npm run test:backend` | Runs the automated backend test suite (17 tests). |
| `npm run build:frontend` | Compiles production bundle with Rollup chunk splitting. |
| `npm run build:backend` | Compiles backend TypeScript to `backend/dist`. |

---

## 3. Testing Conventions

- **Backend Tests**: Located in `backend/src/tests/` and compiled to `backend/dist/tests/`. Run with Node.js native test runner (`node --test`).
- **Test Invariants**:
  - All API routes must return proper HTTP status codes (`200`, `400`, `404`).
  - Slice queries must be strictly deterministic (duplicate queries return identical floating point values).
  - Validation metrics (Bias, RMSE, MAE) must satisfy mathematical definitions.
