# mishr.space

Portfolio of **Rupak Mishra**: motion design and video. Product launch films, product-in-motion reels, brand motion and showcase loops.

**Live:** [mishr.space](https://mishr.space) · hosted on GitHub Pages from `main`.

---

## Site map

| Page | File | What's on it |
| --- | --- | --- |
| Home | `index.html` | Nav, showreel, manifesto, featured films, work rows, about, contact and footer |
| Runable | `runable.html` | 4 launch films |
| Dezerv | `dezerv.html` | Interactive wealth recap, question flow, Lottie loops |
| Olvy | `olvy.html` | 4 product films |
| Playground | `play.html` | 29 loops from across projects |
| Not found | `404.html` | Fallback page |

## Project structure

| Path | Contents |
| --- | --- |
| `index.html` | Homepage: markup, styles and scripts in one file |
| `case.css`, `case.js`, `stair.js` | Shared case-page styles and behaviour |
| `v2.css`, `v2.js` | Case-page layout engine: grid, tile data, mobile layout, film player, autoplay guard |
| `cvm.js`, `recap.js` | Dezerv interactive recap and question flow |
| `lottie.min.js`, `l/` | Lottie player and animation files |
| `a/` | Images: posters, logos, portrait, Open Graph image, favicon |
| `v/` | Videos: showreel, previews, footer loop, case loops (`v/pg/` = Playground) |
| `HostGrotesk.woff2`, `JetBrainsMono.woff2` | Self-hosted fonts |
| `CNAME` | Custom domain `mishr.space` |

## Design basics

- **Colour:** ink `#0B0B0A`, white `#FAFAFA`, case-page canvas `#F4F4F4`, stone `#8C8980`, one accent Sindoor `#E0301E`. Five pigments appear only on the logo diamond and inside Playground work.
- **Type:** Host Grotesk for display and body, JetBrains Mono (uppercase) for labels, Tiro Devanagari Hindi for the मिश्र stamp only.
- **Grid:** 12 columns, 32px margins (16px and 2 columns on phones). Main films are 8 columns, 16:9, and never touch an outer grid line.
- **Motion:** camera-dolly easing `cubic-bezier(.7,0,.2,1)`; hover-only text flips on desktop, auto every 6s on touch; everything off with reduced motion.

## How changes ship

1. Every change is built and checked in the prototype first.
2. It goes live only after explicit approval ("push").
3. Each push adds an entry to the changelog below, newest first.

---

## Changelog

### 2026-12-16

- Case pages: plain still white-grey canvas (`#F4F4F4`); interactive background removed.
- Neutral white (`#FAFAFA`) everywhere; no bone tone left.
- About portrait larger on desktop and phones, cropped just below the waist, higher contrast.
- Runable and Olvy: films only, 8 columns, alternating left and right, play icon on every film.
- Playground: organised gallery rhythm (left / right / centre lanes, 80px gap), 11 new loops, laptop "An idea" clip first, resized squares and orbs, clips cropped clean; phone-charge and abstract-eye clips removed.
- Homepage text animations: hover only on desktop, auto every 6s on touch screens.
- Phones: loop clips hidden on Runable and Olvy; more breathing space between loops elsewhere.
- iOS: loop clips autoplay reliably; default cursor replaces the diamond cursor.

### 2026-12-15

- **Redesign launched:** vertical-grid case pages, Dezerv interactive recap and onboarding, Playground loops, footer loop.
- Custom in-tile film player: no YouTube controls, icon-only buttons (expand, play/pause, mute, close), smooth hand-off from poster to video, no bounce or flicker.
- All film tiles 16:9; cursor stays visible in full screen.
- Phones: expanded films play sideways, showreel plays rotated, work names fit the grid, Dezerv shows one clip per row, two-column staggered loop grid with subtle parallax.
- About: new editorial black-and-white portrait. Footer: YouTube link and full-quality lazy-loaded loop. Lighter showreel.
- Dezerv: "demo only" note on the question flow; biometric loop moved to the lower half.
- CSS and JS links version-stamped so browsers pick up updates.

### 2026-12-10

- Site taken offline behind a holding page while the redesign was built.

### 2026-12-04

- Homepage v4: manifesto panel, featured films with real videos, client logo ticker, logo work rows, full-screen footer.
- New homepage background and accents; Testsigma page restored; showreel preview loop.
