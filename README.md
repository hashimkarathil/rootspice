# Root & Spice — Static E-commerce Store

A responsive static storefront for a local pickle and spice-powder business.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a browser, or run a local static server from this folder (recommended):
   - `python -m http.server 5500`
   - Visit `http://localhost:5500`
3. Browse products, open a product detail page, select quantity and use Add to Cart / Buy Now. The order message opens in WhatsApp.

## Admin demo
- Open `admin.html`
- Username: `admin`
- Password: `spice@123`
- Add, edit or delete products; update the WhatsApp destination number.
- Uploaded front/back images are individually limited to **50KB**. Alternatively, enter an image URL for each view.
- Product data and settings are stored in this browser's `localStorage`; the admin login session uses `sessionStorage`.

## WhatsApp
The initial destination is **+91 77369 48900**. The admin can change it in Store Settings. The site builds an order summary with item names, quantities and total, then opens `https://wa.me/` with a pre-filled message.

## Important production limitation
This is a front-end-only static demo. A password embedded in JavaScript can be discovered by anyone, and browser localStorage is not shared between devices. It is **not secure authentication** and does not provide a central product database. Before public production use, move admin authentication and product management to a backend (for example Django/Supabase) with server-side authorization and persistent storage. WhatsApp checkout is a message hand-off; payment, stock validation and order confirmation are handled manually.

## Customisation
- Store branding and layout: `index.html`, `assets/style.css`
- Sample products: `assets/app.js` (`seedProducts`)
- Admin demo credentials: top of `assets/admin.js` (change only for local demonstration; do not treat as secure)
- Default WhatsApp number: `assets/app.js` (`DEFAULT_NUMBER`)
