# Echosystm

A responsive, animated, multi-page Next.js site based on the client brief and a complete reference-site audit. Editable content lives in `content/site.json` and `content/studio.json`, plain text JSON files imported at build time. No API, database or backend is required.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Production

```sh
npm run build
```

Deploy the contents of the generated `out` directory to any static host. Rebuild after changing content. Preview the export locally with `npm run preview` (http://localhost:4173); `npm start` runs the same static preview server. Trailing-slash directory URLs work on ordinary static hosts.

```sh
npm run typecheck
npm run verify:export
```

The verification command checks all 46 content routes, their headings, local links/assets and generated image files. A custom 404 page is also included.

## Complete site map

- Homepage: hero, about, approach, large video showcase, five-project portfolio, concept-brand strip, core services, ecosystem cards/tabs, animated preview counters, value pills, sample feedback carousel, studio articles, creator community, Propose, contact, closing ticker/CTA and full footer.
- Main pages: About, Services, Portfolio, Journal, Careers/collaborations, enquiry, Contact, Privacy, Terms, Creators and Propose.
- Ten service/offering pages, five portfolio detail pages, fifteen original journal articles, three category pages and one editorial author page.
- Portfolio category filters, journal search, ecosystem tabs, feedback navigation, service FAQs, idea generator and local contact-message copying.

See `REFERENCE-COVERAGE.md` for the module-by-module mapping to the reference website.

## Content and interactions

- Update the original homepage/community/proposal copy in `content/site.json`. Update extended sections, services, portfolio cases, articles, page copy and footer links in `content/studio.json`.
- Work cards are explicitly marked as concept previews, not client projects.
- The contact form validates locally and copies a formatted message. It does not send messages. Add real contact details when supplied by the client.
- The idea button cycles through editable creative prompts.
- Includes responsive navigation, scroll reveals, floating compositions, a moving ticker and reduced motion support.
- Typography uses Google Fonts with local system fallbacks.
- The supplied portrait was used to generate four editorial studio images, stored in `public/images/creator-campaigns.png`. Each quadrant is framed independently through CSS background positions. Asset paths, labels, positions and alt text live in `content/site.json` under `visuals`.
- Motion includes masked heading entrances, scroll-linked hero card spreading, word-by-word scroll illumination, portrait parallax, staggered reveals, pointer tilt, a scroll progress indicator and animated footer typography. Reduced motion preferences disable these effects.
- Campaign posters are visual concepts, not claims of completed client work.
- Four additional character frames show directing on set, scriptwriting, product filming and a location shoot. Four product/lifestyle/travel campaign frames populate the portfolio. The three image atlases are in `public/images/`.
- The large film section uses a click-to-load YouTube embed. Replace `video.youtubeId` in `content/studio.json` with the client's approved showreel. The current sample is *Spring* by Blender Studio (https://www.youtube.com/watch?v=WhWc3b3KhnY), visibly credited and explicitly not Echosystm work.
- Concept brands, sample feedback and preview counters are clearly identified; no client endorsements or campaign results are claimed. Pending contact details and final legal/business information must be supplied before public launch.

The visual direction references 10X Digital Ventures: dark canvas, blue accents, centered typography, floating cards and spacious scrolling sections. It does not reuse their project content or branding.
