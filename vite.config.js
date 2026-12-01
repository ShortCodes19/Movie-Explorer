import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import process from 'node:process'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      {
        name: 'omdb-development-proxy',
        configureServer(server) {
          server.middlewares.use('/api/movies', async (request, response) => {
            if (!env.OMDB_API_KEY) {
              response.statusCode = 500
              response.setHeader('Content-Type', 'application/json')
              response.end(JSON.stringify({ Response: 'False', Error: 'Set OMDB_API_KEY in .env and restart the dev server.' }))
              return
            }

            const url = new URL(request.url, 'http://localhost')
            url.searchParams.set('apikey', env.OMDB_API_KEY)
            try {
              const upstream = await fetch(`https://www.omdbapi.com/${url.search}`)
              response.statusCode = upstream.status
              response.setHeader('Content-Type', 'application/json; charset=utf-8')
              response.end(await upstream.text())
            } catch {
              response.statusCode = 502
              response.setHeader('Content-Type', 'application/json')
              response.end(JSON.stringify({ Response: 'False', Error: 'Movie service is unavailable.' }))
            }
          })
        },
      },
    ],
  }
})
