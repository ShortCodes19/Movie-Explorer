import process from 'node:process';

export default async function handler(request, response) {
  const apiKey = process.env.OMDB_API_KEY;

  if (!apiKey) {
    response.status(500).json({
      Response: 'False',
      Error: 'Movie service is not configured.',
    });
    return;
  }

  const requestUrl = new URL(request.url, `http://${request.headers.host || 'localhost'}`);
  const params = new URLSearchParams(requestUrl.searchParams);
  params.set('apikey', apiKey);

  try {
    const upstream = await fetch(`https://www.omdbapi.com/?${params}`);
    const body = await upstream.text();
    response.status(upstream.status);
    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    response.setHeader('Cache-Control', 'no-store');
    response.send(body);
  } catch {
    response.status(502).json({
      Response: 'False',
      Error: 'Movie service is unavailable.',
    });
  }
}
