# Sujal Mulmi — a small corner of the internet

A personal, hand-drawn static site for Sujal Mulmi — ACCA Affiliate, curious about business, ideas, creativity, and the occasional existential thought.

The site can be opened directly or served with any static server; deployment does not require a build step. Readable CSS and JavaScript sources are kept alongside the minified files used by the pages. After editing those sources, run `npm ci` once and `npm run minify:assets` to regenerate the minified assets.

## Design direction

The site is deliberately not a polished professional portfolio. It reads more like a field notebook or a small zine. The cool dot-grid paper, cobalt ink, and highlighter marks replace the warm editorial palette and serif styling of a conventional portfolio:

- Cool paper with a faint dot grid, deep ink text, cobalt ink, vermillion annotations, and highlighter-yellow marks
- Bricolage Grotesque display type, Instrument Sans body copy, Space Mono metadata, and Caveat margin notes
- A fixed, hand-drawn SVG background with stars, eyes, spirals, arrows, and half-finished notes
- Cut-paper cards, hard offset shadows, rough rules, coloured tabs, and slightly crooked rotations
- Coloured sticky notes for the creative pursuits, and a bold cobalt contact block
- Small sketch icons that draw themselves as sections reveal
- A book-opening loader that waits for page and font readiness, then zooms into the notebook before revealing the site
- Handwritten margin notes that change with the active section
- Light theme by default, with a persisted dark theme
- Full `prefers-reduced-motion` support

## Page structure

1. **Hero** — the personal introduction, ACCA status, location, a tilted “curiosity over credentials” stamp, a note that this is a small corner of the internet, and a cut-out illustrated figure in the right margin
2. **Three ways in** — Business & Ideas, Creative Pursuits, Exploring
3. **Business & Ideas** — an expandable ACCA card with education and certifications, “the day job” experience card, a “what's next” note, three exploratory case notes, and a practical toolkit
4. **Creative Pursuits** — writing, visual experiments, and half-formed ideas on coloured sticky notes
5. **Exploring** — places, open questions, rabbit holes, and a postcard
6. **Say hi** — a bold cobalt block with a direct email, phone, copy-to-clipboard, location, and a cut-out contact illustration
7. **Case note modal** — scope indicators and takeaways for each business exercise

## Structure

```
index.html          Markup, page copy, and inline sketch SVGs
sitemap.xsl         Browser presentation for the XML sitemap
css/
  base.css          Design tokens, reset, dot-grid paper, grain, sketch background, loader, typography, reveal states
  components.css    Buttons, pills, animated sketch icons, modal, toast
  sections.css      Navbar, hero, category cards, story sections, business/creative/exploring blocks, contact, footer
  responsive.css    Breakpoints and reduced-motion rules
  sitemap.css       XML sitemap presentation and responsive styles
  *.min.css         Generated, minified stylesheets used by the pages
js/
  data.js           Contact details, ACCA papers, project case notes
  effects.js        Scroll progress, active nav state, section-aware margin notes, reveal observer, toast
  app.js            Notebook loader, ACCA chips, case note modal, theme, mobile menu, contact sync, copy, footer
  *.min.js          Generated, minified scripts used by the pages
scripts/
  minify-assets.mjs Generates minified CSS and JavaScript files
assets/
  sujal-cutout.png  Transparent illustrated figure used in the hero
  contact-figure.png  Transparent illustration used in the contact block
  404-detour.png    Transparent detour illustration used on the 404 page
  share-card.png    1200×630 social share preview
  apple-touch-icon.png  180×180 home-screen icon
favicon.ico         Root icon for browsers that request /favicon.ico
robots.txt          Crawl rules and sitemap pointer
sitemap.xml         Search-engine sitemap, styled in browsers through sitemap.xsl
404.html            Custom "this page took a detour" page
```

Scripts are classic and load in dependency order: `data` → `effects` → `app`.

## Editing content

- **Page copy, section headings, notes, pills, and sketches:** `index.html`
- **Contact details, ACCA papers, project case notes:** `js/data.js`
- **Colors, fonts, spacing, and theme tokens:** `css/base.css`

`CONTACT` in `js/data.js` syncs the email, phone and location into the page on load. Update the fallback text and links in `index.html` too so they stay correct if JavaScript is disabled.

## Deployment

The site is published with GitHub Pages from the `main` branch at `https://www.sujalmulmi.com.np`.

The domain uses Cloudflare DNS with these records, set to **DNS only**:

| Type | Name | Value |
| --- | --- | --- |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `CNAME` | `www` | `sujalmulmi.github.io` |

GitHub Pages serves the site on `www` and redirects the apex `sujalmulmi.com.np` to `www.sujalmulmi.com.np`. The `CNAME` file at the repository root tells Pages to serve the site on the custom domain.

## Sharing and search

- `index.html` carries a canonical URL plus Open Graph and Twitter card tags, using `assets/share-card.png` (1200×630) as the preview image. A concise meta description and a short keyword list describe the site in plain language.
- A `Person` JSON-LD block gives search engines and AI tools structured facts: name, role, location, and topics.
- `robots.txt` allows crawling and points at `sitemap.xml`, which lists the site's public pages.
- `sitemap.xml` stays a standard XML sitemap; `sitemap.xsl` and `css/sitemap.css` provide a visual presentation in browsers.
- `404.html` is served by GitHub Pages for unknown URLs and keeps the zine styling, including the saved theme.
- Raster illustrations use explicit dimensions and the below-the-fold contact figure lazy-loads.

## Notes

- The experience, education, certifications, skills and languages are folded into the notebook rather than presented as a separate CV page.
- Project notes are framed as exploratory exercises and use scope indicators, not invented performance results.
- The sketch background and section doodles are inline SVG. The raster assets are the hero cut-out and the contact figure, both AI-generated illustrations (not photographs) and captioned accordingly. The hero cut-out is hidden below 980px; the contact figure reflows below the copy on narrow screens.
- The hero cut-out uses a transparent PNG so it sits directly on the dot-grid paper; its soft drop shadow is drawn in CSS and has a separate dark-theme value. The contact figure is also a transparent PNG, keyed off its white background, so it sits directly on the cobalt block without a card.
