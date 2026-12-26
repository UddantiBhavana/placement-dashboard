# College placement dashboard

React, React Router and Vite. Needs Node.js 22.12 or newer.

## Run
Run these commands inside the `week-03` folder.

    cd week-03
    npm ci
    npm run dev                       # development server
    npm run build && npm run preview  # production build
    npx playwright install chromium   # once, before testing
    npm run build && npm run test:e2e # tests and screenshots


## Routes
`/` Overview, `/applications`, `/profile`, and `*` for the not-found screen.

## State ownership
| State | Owner | Why |
|---|---|---|
| `applications` | `App` | Overview and Applications both need it, and `App` is their common parent. |
| `filter` | `App` | It survives route changes. |
| Form fields and error | `ApplicationForm` | Only the form uses them. An unsent draft is discarded on leaving the page. |

Total, interview, selected and rejected counts and the visible list are calculated during render, never stored.
Updates create new arrays and objects (spread and `map`). Each item has a stable ID used as its key.

The application list (non-sensitive sample data) is saved in `localStorage`. Clear site data to reset.

## Route fallback
`BrowserRouter` uses real paths, so the host must serve `index.html` for unknown paths. Otherwise refreshing `/profile` returns a server 404. React Router then shows the page, or `NotFound`.
- Vite dev and preview do this by default.
- Netlify uses `public/_redirects`; Vercel uses `vercel.json`.
- On other hosts, configure the same rewrite. GitHub Pages does not support rewrites like these and needs a different setup.

## Observations
1. Company names can repeat, so they cannot be keys or update targets; IDs can.
2. Deriving counts means they cannot drift from the list.
3. With the Interview filter on, changing an item's status removes it from view. It is still in the list.

## Screenshots
![Overview](screenshots/overview.png)
![Applications](screenshots/applications.png)
![Profile](screenshots/profile.png)
![Not found](screenshots/not-found.png)

## Dependencies
- App: `react`, `react-dom`, `react-router-dom`
- Development and testing: `vite`, `@vitejs/plugin-react`, `playwright`

## Limitations
- No login; the Profile page shows fixed sample data.
- Data is stored in one browser only and is not shared between devices.
- Applications can be added and their status changed, but not edited or deleted.
- The status filter resets when the page is refreshed.
- Automated tests run in Chromium only.

## Test output
See [test-output.txt](test-output.txt).