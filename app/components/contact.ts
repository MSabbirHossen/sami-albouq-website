import { useRouteLoaderData } from 'react-router';
import type { loader } from '~/root';

/* Email and office hours, on every page. Missing only when the server has failed. */
export const useContact = () => useRouteLoaderData<typeof loader>('root');
