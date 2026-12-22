# Jubaco SEM (Nuxt 3 + Directus)
1. `cp .env.example .env`; set `NUXT_PUBLIC_DIRECTUS_URL`, `NUXT_PUBLIC_DIRECTUS_TOKEN` (read-only), `NUXT_DIRECTUS_SERVER_TOKEN` (create on `enquiries`), `NUXT_PUBLIC_SITE_URL`.
2. Create collections per `directus/SCHEMA.md`.  3. `npm i && npm run dev`.
Without Directus the site runs on placeholders and the enquiry API returns dev-mode success.
Drop official marks in `public/brand/` and enable the `<img>` in `components/DealerMark.vue`.
See `OPEN_ITEMS.md` and `docs/MOTION_AND_FLOWS.md`.

## Run with Docker (development)

1. Install Docker Desktop and start it.
2. Copy the environment template:
   - PowerShell: `Copy-Item .env.example .env`
   - Git Bash: `cp .env.example .env`
3. Edit `.env` and add any Directus values you use. The Directus variables are optional.
4. Start the app:
   ```powershell
   docker compose up --build
   ```
5. Open `http://localhost:3000`. Stop the containers with `Ctrl+C`, or `docker compose down`.

Source files are bind-mounted, so Nuxt hot reload still works. The project dependencies live in a Docker volume.

## Build and run the production image

```powershell
docker build -t jubaco-sem .
docker run --rm -p 3000:3000 --env-file .env jubaco-sem
```

Open `http://localhost:3000`.

## Docker + Directus connection

The local Directus instance runs on host port `8057`.

1. Copy `.env.example` to `.env`.
2. Set `NUXT_PUBLIC_DIRECTUS_URL=http://host.docker.internal:8057`.
3. Set both `NUXT_PUBLIC_DIRECTUS_TOKEN` and `NUXT_DIRECTUS_SERVER_TOKEN` to a Directus static token with read access.
4. Run `docker compose up --build`.

The app reads `sem_product_categories`, `sem_products`, and `sem_solutions` by the `AME_EN` / `AME_AR` locale values.

## Licenses

Project licensing and third-party attribution are documented in [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Initialize Git

From the project directory:

```powershell
git init
git add .
git status
git -c user.name="Your Name" -c user.email="you@example.com" commit -m "Initial commit"
```
