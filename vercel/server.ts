/* Turns a request on Vercel into the one that the Cloudflare server expects. */
import type { IncomingMessage, ServerResponse } from 'node:http';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import type { ReadableStream } from 'node:stream/web';
import app from '../workers/app';

export default async function handle(message: IncomingMessage, answer: ServerResponse) {
  const headers = new Headers();
  for (let i = 0; i < message.rawHeaders.length; i += 2) {
    headers.append(message.rawHeaders[i], message.rawHeaders[i + 1]);
  }
  // Vercel sets x-real-ip itself. A visitor must not be able to choose this address.
  headers.set('cf-connecting-ip', headers.get('x-real-ip') ?? '127.0.0.1');
  const protocol = headers.get('x-forwarded-proto') ?? 'http';
  const hasBody = message.method !== 'GET' && message.method !== 'HEAD';
  const response = await app.fetch(
    new Request(new URL(message.url ?? '/', `${protocol}://${headers.get('host')}`), {
      method: message.method,
      headers,
      body: hasBody ? (Readable.toWeb(message) as unknown as BodyInit) : undefined,
      duplex: 'half',
    } as RequestInit),
  );

  answer.statusCode = response.status;
  for (const [name, value] of response.headers) {
    if (name !== 'set-cookie') answer.setHeader(name, value);
  }
  const cookies = response.headers.getSetCookie();
  if (cookies.length) answer.setHeader('set-cookie', cookies);
  if (!response.body) return void answer.end();
  try {
    await pipeline(Readable.fromWeb(response.body as ReadableStream), answer);
  } catch (error) {
    // The visitor left before the page was complete.
    if ((error as NodeJS.ErrnoException).code !== 'ERR_STREAM_PREMATURE_CLOSE') throw error;
  }
}
