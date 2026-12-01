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

Deploy to a Node.js host that can run the included server. Set `OMDB_API_KEY` in the host's server-side environment settings, then build and start the app:

```sh
npm ci
npm run build
npm start
```

The server listens on `PORT` (default `3001`), serves the production build from `dist/`, and forwards `/api/movies` requests to OMDb. A static-only host cannot run this protected API proxy unless you deploy the API separately and configure the frontend to use it.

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
