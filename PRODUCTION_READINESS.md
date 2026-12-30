# BBDC frontend production readiness

Status of the frontend in this repo. Nothing here has been pushed or
deployed, and no domain change has been made.

## Implemented

### Payments
- `/payment-status/` page, and any return link carrying `payment`,
  `invoice` or `invoice_number` parameters, shows the donation status.
- Paid, failed, cancelled and refunded are only shown after verification
  through `GET /public/donations/:invoiceNumber/status`. A status in the
  return link alone is never presented as confirmed. Pending re-checks a
  few times, then tells the donor to keep the invoice and contact BBDC.
- The donation form follows the payment link when one is returned. When
  none is returned, the gift is shown as pending with its invoice number,
  never as paid.
- Visitor copy never names a payment environment. The provider mode is
  read from public settings when published (`payments.mode` and similar
  keys) for internal logic only; currently no mode is published, so the
  frontend treats it as unknown and the wording stays correct either way.

### Shop
- There is no shop checkout endpoint. Orders use
  `POST /public/shop/orders`, one order per product, with the flat
  customer fields the endpoint expects. The previous payload shape would
  have been rejected.
- Only orders returned by BBDC are shown as received, with the returned
  order reference, total, and pending / payment-not-taken status. Partial
  failures keep the unplaced items in the cart and say so.
- If a future checkout step returns a `paymentUrl` or `checkoutUrl`, the
  shop follows it. Until then the page states plainly that no payment is
  taken there and BBDC confirms delivery and payment first.

### SEO
- Per-route title, description, canonical, Open Graph and Twitter tags,
  generated at build time. Canonicals always use the production origin
  (`SITE_ORIGIN`, default `https://bbdc.org.bd`), so preview deployments
  do not compete with the real domain. Product alias URLs canonicalise to
  their donation page.
- `sitemap.xml` and `robots.txt` are emitted with every build. Member,
  payment-status, thank-you, landing, blog-post and 404 are `noindex`.
  `NOINDEX=1` makes a whole build noindex. After a production build, run
  `node scripts/generate-sitemap.mjs` to add published posts and events.
- NGO structured data with the verified social profiles.
- Legacy redirects: `legacy-redirects.json` is the map, `public/.htaccess`
  is the Apache/cPanel version. Old single-segment post slugs are checked
  against published posts in the app and forwarded; unmatched slugs 404.

### Performance
- React and GSAP are separate chunks; GSAP and the animation code load
  after first paint, and feature, donation-category and payment pages are
  lazy. Initial JS dropped from one 519 kB bundle to about 339 kB
  (main 198 kB + React 141 kB, before gzip).
- Images lazy-load with async decoding and `sizes`; detail heroes are
  eager with high fetch priority; the home hero image is preloaded only on
  the home page. One combined font request, preconnects for the API and
  font hosts.

### Checks
- `npm test` runs menu-config, payment-status, order-status, redirect-map
  and visitor-copy checks (7 tests).

### Builds
- Preview (default): `npm run build` (base `/BBDC-Website/`).
- Production domain root: `BASE_PATH=/ npm run build`, verified locally.
  Links, assets and favicon follow the base automatically.

## Inputs still needed from BBDC

- Official WhatsApp number. The WhatsApp button currently goes to the
  Contact page because no number is verified (`WHATSAPP_URL` in
  `src/data.js`).
- A 1200x630 social share image. Open Graph currently uses the BBDC logo.
- Partner logos: government partners share the national seal and UNICEF
  uses its brand artwork. Official per-partner logo files would be better,
  plus confirmation each partner may be named.
- Photos: a real Ramadan / food-distribution photo (campaign artwork is
  used now), a flood or storm response photo, and images on event records
  (topic fallbacks are used until then).
- Published content for shop products, news coverage, quizzes, profile
  frames, reports and testimonials. The pages handle empty states, but
  they are only as full as what BBDC publishes.
- A verified public email address and phone number if BBDC wants them on
  the Contact page. None is shown now.
- Before cutover: export the old site's full URL inventory and add any
  slug that is not a published post to `legacy-redirects.json`; confirm
  the payment provider is in live mode and publish `payments.mode` as a
  public setting if the frontend should know; point the payment return
  URL at `/payment-status/`; decide shop delivery charges and returns
  wording with BBDC.
