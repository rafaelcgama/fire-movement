# Frontend Client - FIRE Scenario Explorer

This directory contains the user interface for the FIRE Scenario Explorer, built as a modern React Single Page Application (SPA).

## Technical Stack
- **React (v19)**: The core UI library.
- **Vite (v7)**: The exceptionally fast build tool and development server. It leverages `esbuild` to compile TypeScript almost instantly.
- **TypeScript**: Used extensively to type the component props and, crucially, to share exact shape definitions (Interfaces) with the Python backend's Pydantic schemas via `/src/api/client.ts`.
- **Tailwind CSS (v4)**: The utility-first CSS framework responsible for the application's responsive, clean styling. Note that Vite is configured to use the official `@tailwindcss/vite` plugin.
- **Recharts**: A composable charting library built on top of D3, used to render the dynamic "Portfolio Growth vs. Age" timeline chart.
- **Lucide React**: Provides the clean SVG icon set.

---

## Component Architecture

The frontend is designed with a clear separation between data input and data visualization. 

1. **`App.tsx` (Smart Component)**: The root component that holds the global state (`results`, `isLoading`, `error`). It orchestrates rendering either the form or the dashboard based on whether a calculation has been completed.
2. **`InputForm.tsx` (Dumb Component)**: A controlled form that collects the user's financial context. Upon submission, it prevents default browser behavior and passes the typed `CalculatorRequest` object up to `App.tsx`.
3. **`ResultsDashboard.tsx` (Dumb Component)**: A presentation component that takes the `CalculatorResponse` from the backend and lays it out in a readable dashboard.
    *   It renders the `ai_advisor_text` in a prominent card.
    *   It passes the `timeline` array down to the **`TimelineChart.tsx`** component for rendering the Recharts graph.
    *   It maps over the `country_scenarios` array and renders a **`CountryCard.tsx`** for each destination, dynamically applying "Success" (green) or "Failure" (red) styling based on the feasibility of the scenario.

---

## Development Setup

### Installation
Ensure you have Node.js version 20.19+ installed.
```bash
npm install
```

### Running the Dev Server
The Vite server is configured (via `vite.config.ts`) with a proxy. Any request your React app makes to `/api/*` will be silently forwarded to `http://127.0.0.1:8000`. This bypasses strict CORS requirements during local development.

```bash
npm run dev
```
Navigate to `http://localhost:5173`.

---

## Testing

The frontend employs two distinct layers of testing.

### 1. Component Unit Tests (Vitest + Happy DOM)
Using Vitest, we test individual React components in isolation without launching a real browser. We utilize `happy-dom` as the simulated browser environment to avoid ESM loader conflicts with modern CSS parsers.

```bash
npm run test:unit
```

### 2. End-to-End Tests (Playwright)
Playwright spins up an actual headless Chromium browser, navigates to the React app, fills out the DOM form elements, clicks submit, and asserts that the resulting UI updates correctly. 

Crucially, the Playwright tests are configured to **mock the `/api/v1/calculate` network request**. This ensures the E2E tests validate the *Frontend UI State* without hitting the actual Python backend or spending the Google Gemini API rate-limit quota.

**First-time E2E setup:**
```bash
npx playwright install chromium
```

**Running the E2E suite:**
*(Note: the dev server must be running on port 5173 in another terminal tab!)*
```bash
npm run test:e2e
```
