# STAY — Short-Let & Vacation Rental Website Template

A clean, responsive, zero-dependency HTML, CSS, and JavaScript website template built for short-let apartments, boutique hotels, vacation rental hosts, and hospitality startups.

## Included Files
- `index.html` — Search hero, location/guest filtering, category pills, and responsive property grid.
- `listing.html` — Dynamic property detail page (`?id=...`) with photo gallery, amenities, host badge, and live check-in/check-out price calculator.
- `host.html` — Host landing page with interactive monthly earnings slider and onboarding form.
- `trips.html` — Saved wishlist and reservation confirmation tracker powered by `localStorage`.
- `css/style.css` — Clean CSS custom properties (`:root`) and mobile-first responsive rules.
- `js/listings-data.js` — Single data file for all property listings, prices, images, and currency settings.
- `js/app.js` — Search filtering, category tabs, wishlist state, booking math, and UI toasts.

## Quick Customization
1. **Change Currency or Brand Name:** Open `js/listings-data.js` and edit `STORE_CONFIG.currencySymbol` (`"₦"`, `"$"`, `"£"`, `"€"`) and `STORE_CONFIG.brandName`.
2. **Add or Edit Properties:** Update the `LISTINGS` array in `js/listings-data.js`. Every property automatically gets its own detail page at `listing.html?id=your-property-id`.
3. **Brand Colors:** Edit `--accent` and `--ink` at the top of `css/style.css`.

## License
- **Personal License:** Use for one personal or single-brand rental website.
- **Commercial License:** Use for unlimited client builds and commercial projects. Redistribution or resale of the raw template ZIP is prohibited.