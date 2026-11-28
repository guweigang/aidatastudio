export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/latest.json') {
      const response = await fetch('https://update.aidata.studio/latest.json', {
        cf: { cacheTtl: 0, cacheEverything: false },
        headers: { accept: 'application/json' }
      });

      const headers = new Headers(response.headers);
      headers.set('cache-control', 'no-cache, no-store, must-revalidate');
      headers.set('content-type', 'application/json; charset=utf-8');
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers
      });
    }

    return env.ASSETS.fetch(request);
  }
};
