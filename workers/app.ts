import { createRequestHandler } from 'react-router';
import { newAddress } from '../app/old-addresses';

const handle = createRequestHandler(
  () => import('virtual:react-router/server-build'),
  import.meta.env.MODE,
);

const HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  // No other site may show this one inside a frame, or change where its forms go.
  'Content-Security-Policy': "frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
};

export default {
  async fetch(request: Request) {
    const url = new URL(request.url);
    const moved = newAddress(url.pathname);
    if (moved) return Response.redirect(new URL(moved, url).href, 301);
    const answer = await handle(request);
    const response = new Response(answer.body, answer);
    for (const [name, value] of Object.entries(HEADERS)) {
      if (!response.headers.has(name)) response.headers.set(name, value);
    }
    return response;
  },
};
