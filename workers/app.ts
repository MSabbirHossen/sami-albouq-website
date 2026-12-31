import { createRequestHandler } from 'react-router';
import { newAddress } from '../app/old-addresses';

const handle = createRequestHandler(
  () => import('virtual:react-router/server-build'),
  import.meta.env.MODE,
);

export default {
  fetch(request: Request) {
    const url = new URL(request.url);
    const moved = newAddress(url.pathname);
    if (moved) return Response.redirect(new URL(moved, url).href, 301);
    return handle(request);
  },
};
