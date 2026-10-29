# vitor.freire — portfolio

Personal site of Vitor Freire Machado. Next.js (App Router) + TypeScript + Tailwind CSS v4 + Motion, exported as a fully static site. English at `/`, Portuguese at `/pt-br/`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

## Where things live

| What | File |
| --- | --- |
| All copy, EN | `src/content/en.ts` |
| All copy, PT-BR | `src/content/pt-br.ts` |
| Links, email, time zone | `src/content/site.ts` |
| Colors, fonts, keyframes | `src/app/globals.css` |
| Sections | `src/components/sections/*`, `src/components/hero/*` |

Both dictionaries share the `Dictionary` type in `src/content/types.ts`, so TypeScript flags any string missing in one language. Wrap words in `**double asterisks**` to highlight them in paragraphs.

## Replacing placeholders

- **Project screenshots**: drop the file in `public/projects/` and set `image: "/projects/postou.png"` on the project in both dictionaries. Without `image`, a labeled placeholder is drawn.
- **Portrait and event photo**: swap the `<Placeholder>` in `About.tsx` / `Community.tsx` for one with a `src`.
- **Email**: set `email` in `src/content/site.ts` to show an email row with a copy button in Contact.
- **Domain**: build with `NEXT_PUBLIC_SITE_URL=https://your.domain npm run build` so canonical and hreflang URLs are absolute.

## Deploy

Live at **https://d33xo2v7ihyc0u.cloudfront.net** (S3 + CloudFront, account `724772086347`, `us-east-1`).

| Resource | Name / ID |
| --- | --- |
| S3 bucket (private, Block Public Access on) | `vitorfreire-portfolio-724772086347` |
| CloudFront distribution | `E1C6URT7YFIPUB` |
| Origin Access Control | `E3TF3WCVR200O0` |
| CloudFront Function (viewer request) | `portfolio-index-rewrite` |

How it is wired:

- Only CloudFront can read the bucket (Origin Access Control plus a bucket policy scoped to the distribution ARN).
- `portfolio-index-rewrite` maps directory URLs (`/pt-br`, `/pt-br/`) to their `index.html`, since the export uses `trailingSlash: true`.
- 403 and 404 from S3 are served as `/404.html` with status 404. HTTP redirects to HTTPS.
- Cache policy is `CachingOptimized`, so the `Cache-Control` set on each object decides the TTL: a year for `_next/static/*` (hashed names), revalidation for HTML and `.txt` payloads, a day for images.

### Redeploy

```bash
NEXT_PUBLIC_SITE_URL=https://d33xo2v7ihyc0u.cloudfront.net npm run build
aws s3 sync out/_next/static s3://vitorfreire-portfolio-724772086347/_next/static --cache-control "public, max-age=31536000, immutable"
aws s3 sync out/ s3://vitorfreire-portfolio-724772086347 --delete --exclude "_next/static/*" --cache-control "public, max-age=0, must-revalidate"
```

HTML is revalidated on every request, so new content shows up right away. If you replace an image under the same file name, also run `aws cloudfront create-invalidation --distribution-id E1C6URT7YFIPUB --paths "/*"`.

When a custom domain is ready, add it as an alternate domain name on the distribution (with an ACM certificate in `us-east-1`) and rebuild with that URL in `NEXT_PUBLIC_SITE_URL`.
