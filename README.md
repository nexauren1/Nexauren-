# Nexauren Central Hub

The root-domain hub for the Nexauren digital ecosystem.

## Cloudflare Worker

- **Entry point:** `src/index.js`
- **Runtime:** Cloudflare Workers Module Worker
- **Dependencies:** none
- **Bindings/secrets:** none required by the current hub
- **Primary domain:** `https://nexaurenstory.com`

The Worker serves the website directly and includes its CSS, favicon and page content. It does not require a build step or external frontend framework.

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

Run `npm run check` to validate the Worker syntax and `npm test` to exercise the main routes with Node.js 22 or later. The GitHub Actions workflow runs both checks on pushes to `main` and pull requests.

Both `src/index.js` and the root `index.js` alias point to the same Worker implementation.

## Publishing

The repository was intentionally kept dependency-free. Configure the existing Cloudflare Worker deployment to use `src/index.js` as its entry point. Keep the current Worker name and domain route: changing the Worker name can detach the existing root-domain route.

If the Cloudflare Git integration already targets this repository and this entry point, commits to `main` can be deployed by that integration. Confirm the deployment status in Cloudflare before treating a new version as live.

## Accuracy and project status

Public links are only included for destinations with known public URLs. Artist and Marketplace are labelled as in development; Discover is labelled as paused. Project availability and app listings can change.

The privacy, terms and cookie pages apply to this central hub only. Other subdomains, apps, stores and external platforms may have their own policies and data practices.
