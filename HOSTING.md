# Hosting this website

## Easiest: publish on Lovable
Open the project in Lovable and press **Publish**. Nothing in this folder is
needed for that; the photos and video are already stored with the project.

## Hosting it somewhere else
This folder holds the full source code of the site, and `media/` holds every
photo, picture and the video the pages show.

1. Install the tools: `bun install` (or `npm install`).
2. Try it on your computer: `bun run dev`.
3. Build it: `bun run build`.

Two things need setting up by hand on another host:

- **Pictures and video.** The pages load them from addresses that start with
  `/__l5e/assets-v1/`, which only Lovable serves. On another host, put the
  files from `media/` on that host (for example in `public/media/`) and change
  the `url` in each `src/assets/*.asset.json` file to the new address
  (for example `/media/memory-1.webp`).
- **The server.** The site is a TanStack Start app built for Cloudflare
  Workers, so the host must be able to run that kind of app. Lovable's guide:
  https://docs.lovable.dev/tips-tricks/deployment-hosting-ownership
