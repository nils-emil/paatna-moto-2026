# paatna-moto-2026

Front-end only blog dokumenteerib mootorrattareisi Rakverest Stelviole. Reis algab **30. mai 2026**.

## Keel

**Kogu sisu ja UI tekstid PEAVAD olema eesti keeles.** Postitused, pealkirjad, navigatsioon, kuupäevad, metadata — kõik eesti keeles. Inglise keelt kasutada ainult tehnilistes failides (kood, kommentaarid, README), mitte kunagi kasutajale nähtavas sisus.

## Tehniline stack

- **Astro** — staatiline saidi generaator
- **Cloudflare Pages** — hostimine, Git integratsioon (mitte GitHub Actions)
- **Markdown** — postituste sisu `src/content/posts/`

## Deploy

Cloudflare Pages jälgib `main` haru ja deployib automaatselt. Custom domain: `moto2026.paatna.ee`.

Build settings Cloudflare dashboardis:
- Build command: `npm run build`
- Output directory: `dist`
- Node version: 20

## Postituste lisamine

Uus postitus: `src/content/posts/YYYY-MM-DD-slug.md` koos frontmatteriga (`title`, `date`, `location`, `summary`).
