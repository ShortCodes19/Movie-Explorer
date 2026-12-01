# Movie Explorer

A responsive movie discovery app built with React and Vite. Search the OMDb catalog, browse movie information, and keep a personal favorites list in your browser.

## Features

- Search movies and series by title with paginated results
- View plots, genres, cast, directors, runtimes, and IMDb ratings
- Save favorites in browser `localStorage`
- Responsive layout and client-side routes for search, details, and favorites
- Server-side OMDb API proxy so the API key is not sent to the browser

## Tech stack

- React 19 and React Router
- Vite
- Node.js built-in HTTP server and `fetch`
- OMDb API

## Requirements

- Node.js 20.19+ or 22.12+ (required by Vite 8)
- npm
- An OMDb API key from [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)

## Local development

```sh
npm install
cp .env.example .env
```

Put your key in `.env`:

```dotenv
OMDB_API_KEY=your_omdb_api_key
PORT=3001
```

Start the development server:

```sh
npm run dev
```

Vite forwards `/api` requests to OMDb through a development middleware that reads the key from `.env`. Restart Vite after changing `.env`. The app routes are `/search`, `/details/:id`, and `/favorites`.

## Production deployment

Deploy the project to Vercel. In the Vercel project settings, add `OMDB_API_KEY` under **Settings → Environment Variables** for the environments where you deploy. The key is used only by the `/api/movies` serverless function and is never exposed to browser code. Then deploy the project; Vercel builds the Vite frontend and serves `api/movies.js` as the API function. The included `vercel.json` rewrites the React routes to `index.html` while leaving `/api/*` requests on their function route.

```sh
npm ci
npm run build
```

To run Vercel's local development environment, install or use the Vercel CLI and run:

```sh
npx vercel dev
```

Make sure `OMDB_API_KEY` is available to the local Vercel process (for example, via `vercel env pull` or your shell environment). The regular `npm run dev` workflow also remains available and uses `.env` through the Vite development middleware.

Keep real credentials in the ignored local `.env` file or your host's secret environment settings. Never put credentials in `.env.example` or variables prefixed with `VITE_`, because Vite exposes those values to browser code.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server and local OMDb proxy |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the Vite build locally |
| `npm start` | Serve the production build and protected OMDb proxy |
| `npm run lint` | Run ESLint |

## Notes

- Movie metadata and posters come from OMDb and are subject to its availability, limits, and plan.
- Favorites are saved only in the current browser and do not sync between devices.
- Add the production domain and an absolute social preview image when those are available.
