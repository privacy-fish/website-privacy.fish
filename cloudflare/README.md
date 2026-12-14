# privacy.fish static archive

This publication directory preserves all111 public static files captured from the
live site on2026-12-14. Only website-hosting privacy wording is changed. Existing
signup forms, account-creation pages, scripts, links, metadata and media remain.
The original Hugo source and Go backend remain in the repository; this deployment
uploads only `site/`. No backend code, executable, runtime account data or secrets
are included in that directory.

The configured output is asset-only: no Worker script, origin proxy or backend
binding. Unknown paths and the retired dynamic endpoints return404 rather than a
homepage200. Exact directory rewrites preserve existing slash URLs; direct
`index.html` URLs remain available. No pages are marked inactive.

Use this directory as the Cloudflare Git build root. Verification is
`npm run verify`; publication, when separately authorized, is `npm run deploy`.
Do not rebuild Hugo as part of this archive deployment: matching source-to-output
reproducibility has not been established. The dependency is pinned by the lockfile.

Cloudflare must separately preserve the existing301 redirect from
`www.privacy.fish` to `https://privacy.fish` with path and query intact. Domain-level
redirects are not supported by the asset `_redirects` format. No host routing is
configured or changed by this local preparation.

Before pushing, check existing GitHub webhooks/Apps and the Netlify site connection.
The repository contains `netlify.toml`; public metadata alone cannot rule out a
push-triggered external deployment. The Go deployment scripts are not executed by
this build. No backend has been restored or exercised.

Privacy text describes future Cloudflare website delivery only. Mail-service and
Norwegian-hosting claims elsewhere are preserved archival text, not newly verified
facts. Publish this version only together with the actual Cloudflare cutover.

References:
- https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/
- https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/
- https://developers.cloudflare.com/workers/static-assets/headers/
- https://developers.cloudflare.com/workers/static-assets/redirects/
- https://www.cloudflare.com/privacypolicy/
