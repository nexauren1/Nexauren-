# Nexauren Central Hub

The root-domain hub for the Nexauren digital ecosystem.

## Cloudflare Worker

- **Worker name:** `nexauren` (keep this exact name to preserve the existing service)
- **Entry point:** `src/index.js`
- **Runtime:** Cloudflare Workers Module Worker
- **Dependencies:** none
- **Bindings/secrets:** none required by the current hub
- **Primary domain:** `https://nexaurenstory.com`

The Worker serves the website directly and includes its CSS, favicon and page content. It does not require a frontend build step or external framework. The `wrangler.jsonc` file explicitly tells Wrangler to deploy the module Worker rather than trying to upload a static-assets directory.

### Cloudflare Git build settings

- **Root directory:** leave empty (repository root)
- **Build command:** leave empty
- **Deploy command:** `npx wrangler deploy`

Do not set `npm run build` as the Cloudflare build command. The npm scripts are for local validation and testing; Wrangler deploys the Worker using `wrangler.jsonc`.

## Routes

English (default):
- `/` — central hub
- `/about/` — about Nexauren
- `/ecosystem/` — websites and projects
- `/apps/` — Android apps and app projects
- `/roadmap/` — project direction
- `/faq/` — frequently asked questions
- `/contact/` — contact information
- `/privacy/` — privacy policy for this hub
- `/terms/` — terms of use
- `/cookies/` — cookie policy

Português:
- `/pt/`
- `/pt/sobre/`
- `/pt/ecossistema/`
- `/pt/aplicacoes/`
- `/pt/roteiro/`
- `/pt/perguntas/`
- `/pt/contacto/`
- `/pt/privacidade/`
- `/pt/termos/`
- `/pt/cookies/`

Technical routes:
- `/robots.txt`
- `/sitemap.xml`
- `/favicon.svg`
- `/.well-known/security.txt`

## Validation

Run `npm run check` to validate the Worker syntax and `npm test` to exercise the main routes with Node.js 22 or later. The GitHub Actions workflow runs both checks on pushes to `main` and pull requests, including a check that Wrangler still targets the `nexauren` Worker and `src/index.js` entry point.

The root `index.js` alias also points to the same Worker implementation for compatibility.

## Accuracy and project status

Public links are only included for destinations with known public URLs. Artist and Marketplace are labelled as in development; Discover is labelled as paused. Project availability and app listings can change.

The privacy, terms and cookie pages apply to this central hub only. Other subdomains, apps, stores and external platforms may have their own policies and data practices.
