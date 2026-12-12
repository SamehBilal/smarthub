# SmartHub — website v2

A full redesign of [smarthub.qa](https://smarthub.qa/), built on the **Resend DESIGN.md** system
(pure black canvas, white as the only brand color, hairline elevation, no shadows, accent colors used only as dots and soft glows).
Only the content was carried over from the old site.

Plain static HTML/CSS/JS with no build step.

```
index.html      Home
about.html      Mission, vision, approach, S.M.A.R.T. DNA, founders
services.html   Buyers · Suppliers · Commodities
contact.html    Contact form (opens mail client → info@smarthub.qa) + details
css/styles.css  Design tokens + components
js/main.js      Mobile nav, scroll reveal, tabs, contact form
```

## Run locally

```
node .claude/serve.js
```
Then open http://localhost:4173

## Fonts

Resend's licensed faces were replaced with free Google Fonts:
Domaine Display → **Instrument Serif**, ABC Favorit → **Inter Tight**, plus **Inter** (UI) and **Geist Mono** (code/data).

## Content to confirm with the client

- The shipments/order panel on the homepage is **illustrative**: the routes, volumes and statuses are examples, not real data.
- The homepage stats are drawn from the old site's copy ("hundreds" of brands, 8 listed commodities, 2 tracks, Sat–Thu hours). There were no real figures to use.
- Partner logos and social links were placeholders on the old site, so they were left out.
- The old site lists Mohammed Elwardaney's phone with a +353 (Ireland) code. Check that it is correct.
- The old site gives two sets of opening hours. This site uses Sat–Thu 09:00–18:00.
- The logo is a typographic wordmark. Replace it with the official logo file if needed.
