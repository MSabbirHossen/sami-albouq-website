# Website of Dr. Sami Albouq

The course website, in development. The approved look and behavior are in the design proposal:

- Live preview: https://msabbirhossen.github.io/sami-albouq-website/
- Its code: the `proposal` branch. Do not merge that branch here. To reuse a file, run `git checkout proposal -- <path>`.

## Run it

Needs Node 22.22 or newer.

```bash
npm install
npm run setup
npm run dev
```

Then open http://localhost:5173. `npm run setup` makes a `.env` file and a local database with the first content. Run it again after pulling new migrations; it keeps your data.

To open the admin panel, go to `/admin/reset`, enter the `ADMIN_EMAIL` from `.env`, and follow the link that `npm run dev` prints in the terminal.

| Command                | What it does                                                             |
| ---------------------- | ------------------------------------------------------------------------ |
| `npm run check`        | Everything below. Run it before a commit.                                |
| `npm run lint`         | Style and common mistakes. `npm run format` fixes what it can.           |
| `npm run typecheck`    | Types                                                                    |
| `npm test`             | Unit tests                                                               |
| `npm run test:browser` | Builds the site and tests it in Google Chrome, with accessibility checks |

The browser tests use databases of their own, in `.cloudflare/test-*`.

## What is here

| Path                                     | What it holds                                                 |
| ---------------------------------------- | ------------------------------------------------------------- |
| `app/routes.ts`                          | Every address of the site                                     |
| `app/routes/`, `app/routes/admin/`       | Student pages and admin pages                                 |
| `app/components/`                        | Parts that several pages share                                |
| `app/admin/`                             | The editor, dialogs, fields and storage of the admin panel    |
| `app/content.server.ts`                  | What students may see. Hidden and deleted things stop here    |
| `app/schema.ts`, `migrations/`           | The database. Change both together, with a new migration      |
| `app/documents.ts`                       | The shape and limits of settings and pages edited as one form |
| `app/auth.server.ts`                     | Sign-in, and who may open the admin panel                     |
| `app/weeks.ts`, `app/text.ts`            | Rules for weeks, file names and practice text                 |
| `app/app.css`, `public/loader.js`        | The design system and the page loader                         |
| `app/old-addresses.ts`                   | Where addresses of the old site go now                        |
| `workers/app.ts`, `cloudflare.config.ts` | The server and its settings                                   |

Built with React, React Router, TypeScript, Tailwind CSS and Vite, for Cloudflare Workers with D1 (database) and R2 (files). Sign-in uses Better Auth. The decisions behind it are in [docs/plan.md](docs/plan.md).

## Previews on Vercel

Vercel deploys every branch to an address of its own, to look at and compare. It has no D1 or R2, so `vercel/cloudflare.ts` stands in for them: the content starts fresh with each new server, and changes made in the admin panel do not last. The link for the admin password is in the log of the deployment. The real site needs Cloudflare.

## Before launch

1. Choose the hosting account and the address.
2. Create the database and the file storage. Put the real database id in `cloudflare.config.ts` and `scripts/setup.mjs`, and apply the migrations to it.
3. Set the secrets `ADMIN_EMAIL` and `AUTH_SECRET`, and `BETTER_AUTH_URL` with the final address.
4. Connect an email service in `app/email.server.ts`. Until then nobody can set a password on the live site.
5. Confirm the course code (CCS 3230 or CCS 3271) and the public email (`salbouq@` or `salbouq1@`).
6. Set the first day of week 1 in Settings.
7. Remove the `noindex` line in `app/root.tsx`, so search engines can list the site.
