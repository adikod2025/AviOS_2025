# AvioS Front‑end

This is a production‑oriented Next.js application for the AvioS Intelligence dashboard.  It demonstrates how to fetch data from a secure API and visualise it with tables and charts.  The structure encourages modularity and separation of concerns.

Included:

* `pages/index.js` – the main dashboard page.  It fetches flights and metrics from the back‑end API and renders them using reusable components.
* `components/Layout.js` – a simple layout with header and footer used by all pages.
* `components/FlightTable.js` – renders a table of flights.
* `components/MetricsChart.js` – displays a pie chart using chart.js.
* `components/LoginForm.js` – renders a login form that authenticates against the back‑end and stores a JWT in local storage.
* `package.json` – includes dependencies such as `axios`, `chart.js` and `react-chartjs-2` in addition to the Next.js core libraries.

## Running Locally

1. Install dependencies (requires Node.js & npm or yarn):

   ```bash
   npm install
   # or
   yarn install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

This will start the Next.js app on `http://localhost:3000`.

The front‑end expects the back‑end API to be running locally on port `4000`.  If your API runs on a different host or port, set the `NEXT_PUBLIC_API_BASE_URL` environment variable when starting the dev server.  For example:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000 npm run dev
```

For production builds, use `npm run build` followed by `npm start`.  Next.js will output an optimized build in the `.next` directory.

### Authentication

The dashboard requires authentication to access the API.  Default credentials are defined in the back‑end for demonstration (see `backend/server.js`).  When the application first loads it presents a login form.  Upon successful login, a JSON Web Token (JWT) is stored in `localStorage` and subsequently sent in the `Authorization` header for API requests.

In production you should implement a secure authentication provider and never store passwords or secrets in the client code.

## Next Steps

* Create additional pages and components under the `pages` and `components` directories (e.g., fleet management, crew scheduling, revenue analytics).
* Integrate authentication using cookies or token‑based mechanisms, and secure API routes accordingly.
* Expand charting capabilities with time series, bar charts and heat maps to visualise trends such as fleet utilisation and revenue per route.
* Perform accessibility audits and add tests (unit and end‑to‑end) to ensure reliability.
