# RS Vediq International website (React + Vite)

Design and content follow the `RS-Vediq-Website` static site.

    npm install
    npm run dev       # development
    npm run build     # production build in dist/

Pages: Home `/`, Products `/products`, product `/products/:slug`, About `/about`, OEM `/oem`, Contact `/contact`.

- Products come from the backend `GET /api/products` (set `VITE_API_BASE_URL`, see `.env.example`). Product images are served by the backend from `/product-images/...`.
  If the backend cannot be reached at all, the built-in list in `src/data/localProducts.js` is shown instead.
- Enquiry form sends `POST /api/enquiries` (name, email, phone, subject, message). If the backend is unreachable it offers a copy / "Open in email app" fallback.
- Contact details: `src/config.js`.
- `legacy/` holds the earlier pages (Vision, R&D, Company Overview, old components). It is not part of the build.
