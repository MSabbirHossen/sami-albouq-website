# Website of Dr. Sami Albouq

The course website, in development. The approved look and behavior are in the design proposal:

- Live preview: https://msabbirhossen.github.io/sami-albouq-website/
- Its code: the `proposal` branch. Do not merge that branch here. To reuse a file, run `git checkout proposal -- <path>`.

## Run it

Needs Node 22.22 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

| Command                | What it does                                                             |
| ---------------------- | ------------------------------------------------------------------------ |
| `npm run check`        | Everything below. Run it before a commit.                                |
| `npm run lint`         | Style and common mistakes. `npm run format` fixes what it can.           |
| `npm run typecheck`    | Types                                                                    |
| `npm test`             | Unit tests                                                               |
| `npm run test:browser` | Builds the site and tests it in Google Chrome, with accessibility checks |

## What is here

| Path                                     | What it holds                                       |
| ---------------------------------------- | --------------------------------------------------- |
| `app/routes.ts`                          | Every address of the site                           |
| `app/page-titles.ts`                     | Titles of the pages that are not built yet          |
| `app/routes/`                            | Pages and the layouts around them                   |
| `app/components/`                        | Parts that several pages share                      |
| `app/content/`                           | Course content, until there is a database           |
| `app/app.css`                            | The design system: colors, type, corners and motion |
| `app/old-addresses.ts`                   | Where addresses of the old site go now              |
| `app/auth.server.ts`                     | Who may open the admin panel                        |
| `workers/app.ts`, `cloudflare.config.ts` | The server and its settings                         |

Built with React, React Router, TypeScript, Tailwind CSS and Vite, for Cloudflare Workers.

## Not decided yet

- Hosting. The database, file storage and sign-in wait for this. Until then the built site keeps everyone out of `/admin`, and only `npm run dev` opens it.
- The course code (CCS 3230 or CCS 3271) and the public email (`salbouq@` or `salbouq1@`).

The site asks search engines not to list it. Remove that line in `app/root.tsx` at launch.
