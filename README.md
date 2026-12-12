# SmartHub — website v2

A full redesign of [smarthub.qa](https://smarthub.qa/) in the **shadcn/ui** design language:
the neutral theme's colour tokens, its Card, Button, Badge, Tabs, Input, Select and Avatar styles, and its chart palette,
with light and dark mode. Content and the logo come from the old site.

Plain static HTML/CSS/JS with no build step and no framework.

```
index.html       Home: 3D-tilted hero dashboard (globe, charts, table; tilts toward the cursor), commodities,
                 lined feature grid, process, S.M.A.R.T.
about.html       Mission, vision, approach, S.M.A.R.T., founders
services.html    Buyers / Suppliers tabs and commodities (services.html#suppliers opens that tab)
contact.html     Contact form (opens the visitor's email app to info@smarthub.qa), details and map
css/styles.css   shadcn design tokens (light and .dark) and components
js/main.js       Theme toggle, mobile menu, tabs, scroll reveal, chart animation, contact form
assets/          Original logo (white PNG, shown black in light mode by a CSS filter) and favicon
```

## Run locally

```
node .claude/serve.js
```
Then open http://localhost:4173. The icons are an inline SVG sprite, so the pages also work when opened directly from disk.

## Editing shared parts

The header, footer, icon sprite and globe are copied into each page. If you change one, change it on all four pages.

## Content to confirm with the client

- The **trade-desk dashboard** on the home page is labelled "Sample data". Its routes, percentages, on-time rate and shipments are examples, not real figures. The supplier growth chart on the Services page is also an illustration.
- The homepage stats are drawn from the old site's copy ("hundreds" of brands, 8 listed commodities, 2 tracks, Sat–Thu hours).
- Partner logos and social links were placeholders on the old site, so they were left out.
- Mohammed Elwardaney's phone number on the old site has a +353 (Ireland) code. Check that it is correct.
- The old site gives two sets of opening hours. This site uses Sat–Thu 09:00–18:00.
- The map on the Contact page is a stylised illustration. The button opens the real location in Google Maps.
