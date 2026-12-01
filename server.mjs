import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const port = Number(process.env.PORT || 3001);
const apiKey = process.env.OMDB_API_KEY;
const distDir = join(process.cwd(), 'dist');
const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

const server = createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);

  if (url.pathname === '/api/movies') {
    if (!apiKey) {
      response.writeHead(500, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ Response: 'False', Error: 'Movie service is not configured.' }));
      return;
    }

    const params = new URLSearchParams(url.searchParams);
    params.set('apikey', apiKey);
    try {
      const upstream = await fetch(`https://www.omdbapi.com/?${params}`);
      response.writeHead(upstream.status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      response.end(await upstream.text());
    } catch {
      response.writeHead(502, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ Response: 'False', Error: 'Movie service is unavailable.' }));
    }
    return;
  }

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405);
    response.end();
    return;
  }

  const relativePath = decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname);
  const filePath = normalize(join(distDir, relativePath));
  if (!filePath.startsWith(`${distDir}/`) && filePath !== join(distDir, 'index.html')) {
    response.writeHead(403);
    response.end();
    return;
  }

  try {
    const fileStat = await stat(filePath);
    const resolvedPath = fileStat.isDirectory() ? join(filePath, 'index.html') : filePath;
    const body = await readFile(resolvedPath);
    response.writeHead(200, {
      'Content-Type': mimeTypes[extname(resolvedPath)] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    });
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch {
    try {
      const body = await readFile(join(distDir, 'index.html'));
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(request.method === 'HEAD' ? undefined : body);
    } catch {
      response.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Build the app with npm run build before starting the production server.');
    }
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Movie Explorer server listening on port ${port}`);
});
