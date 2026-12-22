# rodrickvy

Source for my personal site: projects, writing, and a résumé that prints to a
single page.

**Live:** [rodrickvy.vercel.app](https://rodrickvy.vercel.app) ·
mirrored at [rodrick-vy.web.app](https://rodrick-vy.web.app)

## About me

CompTIA Security+ holder and Computer Systems Technology student at BCIT, in
Vancouver, BC. I came to security from software development and I learn by
building: homelabs, networks, and apps people actually use. Working toward
security operations and governance, risk, and compliance.

`Security+` `NIST CSF 2.0` `Active Directory` `Windows Server` `OPNsense`
`Proxmox` `VLANs` `Linux` `Git`

## The site

SvelteKit, prerendered to static HTML at build time, so every page is served
as a plain file with no server on the request path.

| | |
|---|---|
| Framework | SvelteKit 2 with Svelte 5 |
| Content | Markdown with frontmatter in `site/src/content/projects` |
| Images | `@sveltejs/enhanced-img`, AVIF and WebP at several widths |
| Hosting | Vercel (primary) and Firebase Hosting (mirror) |

The adapter is chosen by host: Vercel sets `VERCEL=1` for its own build and
gets `adapter-vercel`; everywhere else writes plain files to `build/` for
`firebase deploy`.

## Working on it

```sh
cd site
npm install
npm run dev          # local development
npm run check        # type and accessibility check
npm run build        # production build
npm run deploy       # ship to both hosts
```

Two generated things, both reproducible:

- `npm run resume:pdf` renders `/resume` through headless Chrome into
  `static/Rodrick-Vyizigiro-Resume.pdf`. It has to stay one page.
- `node scripts/icons.mjs` rebuilds the favicon and app icons from
  `scripts/icon-source.png`.

Adding a project is one Markdown file in `site/src/content/projects`, with its
images in `site/src/lib/assets/projects`.
