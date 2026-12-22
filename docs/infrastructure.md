# Infrastructure

The public site is two repos. The browser talks to the Next.js app. The Next.js app talks to the Elysia API and to Supabase. Secrets stay on the server.

```mermaid
flowchart LR
  browser[Browser]
  nextApp[Next_frontend]
  proxy["/api/v3 proxy"]
  api[Elysia_API]
  supabase[Supabase]
  browser --> nextApp
  nextApp --> proxy
  proxy -->|"Bearer from the httpOnly cookie"| api
  nextApp -->|"projects, work, education, site copy"| supabase
  nextApp -->|"API_URL for server calls"| api
```

## Who holds the session

The API session token is the httpOnly cookie `NATEE_V3_TOKEN`. The browser cannot read it. Browser calls that need the session go to the same-origin proxy at `/api/v3/*`, and that proxy adds `Authorization: Bearer`. Server code calls the API with `API_URL`, or `NEXT_PUBLIC_API_URL` when the in-cluster address is unset. See `src/lib/api-base.ts` and `src/app/api/v3/[...path]/route.ts`.

`NATEE_SIGNED_IN` is a separate cookie the browser can read. It only means "a session exists". It is not a token.

## What is public content

Projects, work, and education are rows in Supabase. The home page and `/project` read them with the anon key. Hand-picked projects are `highlight_rank` 1, 2, or 3 on `projects`. The CV link, role, location, bio, email, GitHub, and LinkedIn are the single `site_settings` row. SQL for both is `supabase/site-content.sql`. Admin writes go through `/api/admin/supabase/*` with the service-role key, and only an ADMIN session may call it.

The legacy Prisma project API is not what the public pages read.

## Version on the page

The footer shows the `package.json` version and the first seven characters of the commit that built the app, for example `v1.9.2 · a1b2c3d`. The package version changes only when `package.json` changes. The seven characters change on every build. Docker receives `GIT_SHA` from GitHub Actions. A local build uses `git rev-parse --short=7 HEAD`. If git is missing, the footer shows the package version alone.

## Secrets

Do not put API keys, database URLs, service-role keys, or session tokens in this folder or in a commit. Those stay in environment variables.
