# RibbonWin website

The landing page and the pages the Microsoft Store needs (privacy policy, support, terms of use) for RibbonWin.

Built with [Astro](https://astro.build) and [Preact](https://preactjs.com). The design was made in Claude Design
(canvas "RibbonWin website — sample looks", page "Chosen direction") and ported here.

## Run it

```powershell
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run deploy   # build and publish to Cloudflare Pages
npm run preview  # serve the built site
```

## Where things are

| Path | What |
|---|---|
| `src/lib/site.ts` | App name, Microsoft Store link, developer name, email and profile links |
| `src/lib/content.ts` | FAQ questions and answers |
| `src/pages/` | `index`, `privacy`, `support`, `terms` |
| `src/components/demo/` | The two interactive demos (Preact): `HeroDemo.jsx` (self-playing desktop) and `MessyDesktop.jsx` (switch tiling on, drag the strip). Both share `logic.js` |
| `src/components/*.astro` | Static sections: feature cards, setup steps, FAQ, download block, header, footer |
| `src/styles/global.css` | Shared styles, card animations, text-page styles |
| `public/images/`, `public/logos/` | Photos and paintings (public domain / CC0, see Terms page) and app logos |

## Before launch

- Put the Store product ID in `STORE_PRODUCT_ID` (`src/lib/site.ts`), so the download buttons open the listing.
- Set `site` in `astro.config.mjs` to the real address.
- The taskbar shows Microsoft and Spotify logos (trademarks). The Terms page says the site isn't affiliated with them.
- Fonts are bundled with the site (no Google Fonts), so the privacy policy's "no tracking" stays true.

## Deploy

The site is hosted on Cloudflare Pages (project `ribbonwin`) at https://ribbonwin.yudee.dev.
Deploys are manual, from your machine:

```powershell
npx wrangler login   # once; approve in the browser
npm run deploy       # builds the site and uploads dist/ to Cloudflare Pages
```

`wrangler.jsonc` belongs to an older Cloudflare Worker copy of the site; `npm run deploy` ignores it.
