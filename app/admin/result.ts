import {
  type ClientActionFunctionArgs,
  isRouteErrorResponse,
  type ShouldRevalidateFunctionArgs,
} from 'react-router';

export type Result = { ok: true; message: string } | { ok: false; error: string };

/* Every admin page saves through this. If saving fails, the page stays and keeps what was typed. */
export async function clientAction({
  serverAction,
}: ClientActionFunctionArgs & { serverAction: () => Promise<unknown> }): Promise<Result> {
  try {
    return (await serverAction()) as Result;
  } catch (problem) {
    if (problem instanceof Response) throw problem; // a redirect
    const signedOut = isRouteErrorResponse(problem) && problem.status === 401;
    return {
      ok: false,
      error: signedOut
        ? 'You are signed out. Sign in again in another tab, then come back and save.'
        : 'Not saved. Check your connection, then try again.',
    };
  }
}

/* After a failed save nothing has changed, so nothing is loaded again. Without a connection
   that would fail too, and an error page would take the place of what was typed. */
export function shouldRevalidate({
  actionResult,
  defaultShouldRevalidate,
}: ShouldRevalidateFunctionArgs) {
  return (actionResult as Result | undefined)?.ok === false ? false : defaultShouldRevalidate;
}
