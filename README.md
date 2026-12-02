# T&N Web Studio

A bilingual English/Burmese site for T&N Web Studio. The client is a static Vite/React application. A Cloudflare Worker routes same-origin inquiry submissions to D1 and optionally serves public media files from an R2 bucket. The form has a clearly disclosed browser-local draft fallback in the Manus preview; only a configured Worker/D1 deployment can persist submissions for later review. This repository is integration-ready; it has **not** been connected to an owner's GitHub or Cloudflare account and no resource IDs or credentials are bundled.

## Preview in Manus

The ordinary site preview uses `pnpm dev:static`. It does not start the Cloudflare Worker. Submitting the inquiry form from preview therefore saves a draft in this browser's local storage and shows a clear notice that the studio has not received it. In the live site, a successful `POST /api/inquiries` is saved to the configured D1 database. The site does not currently send email notifications; someone must review submissions in D1 or an email provider/API must be added.

`pnpm build:static` builds and prerenders the public home page so its content is present in the first HTML response for crawlers and link previews. Once a real HTTPS website domain is connected, set `VITE_PUBLIC_SITE_URL` to that origin for accurate canonical and `og:url` tags; those tags are omitted when no actual origin is configured. A custom 1200×630 social image, Open Graph/Twitter share metadata, and page title/description are included.

## Cloudflare resource setup

Install/use Wrangler, authenticate in your own environment with `pnpm dlx wrangler login`, and create the resources:

```sh
pnpm dlx wrangler d1 create tn-studio-inquiries
pnpm dlx wrangler r2 bucket create tn-studio-media
```

Copy the created D1 `database_id` into `wrangler.toml` in place of `REPLACE_WITH_CLOUDFLARE_D1_DATABASE_ID`. The R2 bucket name in the file must match the bucket you created. Never commit tokens or real credentials. Then apply the schema and test locally:

```sh
pnpm cf:d1:migrate
pnpm cf:dev
```

`wrangler.toml` binds D1 as `DB`, R2 as `MEDIA_BUCKET`, and the generated static directory as `ASSETS`; `/api/*` runs through the Worker. The inquiry endpoint validates bounded inputs and allowed choice values, then performs a parameterized D1 insert. The public R2 read endpoint only serves keys beneath `public/` (for example `/api/media/public/studio-mark.svg`). Upload images using an authenticated Wrangler/R2 workflow; this site intentionally exposes no anonymous R2 upload endpoint.

```sh
pnpm cf:deploy
```

After deployment, set up Cloudflare account/project settings and custom domains in your own Cloudflare dashboard. Connect this repository to your own GitHub remote/action separately if you want automatic deployments; no GitHub connector or token was supplied here. Do not publish a configuration containing the D1 placeholder.

## Integrating an external API

By default the form posts to the same-origin `/api/inquiries` Worker route. For a separately hosted API, set `VITE_INQUIRY_API_URL` (see `.env.example`) to an HTTPS endpoint that accepts the same JSON payload and returns a JSON success response. The Worker remains the preferred same-origin option and avoids needing public CORS for the website.

## Branding and privacy

The site uses the owner's supplied light- and dark-mode logos in its theme-aware header/footer. The new original editorial photos are referenced from Manus-managed public storage for the Manus Preview; CSS gradient artwork is included as a fallback so an independently hosted Cloudflare version still renders vivid concept cards. To serve the same photos from the owner's Cloudflare deployment, copy the generated assets into that project's static files or R2 and replace the current `/manus-storage/public/...` image paths. Images are illustrative directions, not client work. Inquiry records contain the contact and project fields needed for a reply, a requirements list, locale, and timestamp. The Worker does not log inquiry contents. Add access controls, retention/erasure policy, spam controls, and notification integration appropriate to production before promoting the site widely.
