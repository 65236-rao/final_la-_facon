# La Façon

La Façon is a premium, photo-based virtual try-on frontend built with React, Vite, React Router, and Lucide icons.

## Features

- Responsive fashion-editorial homepage
- Original La Façon SVG brand mark and favicon
- JPG, PNG, and WEBP photo upload with size/type validation
- Extensive mock wearable catalog with category, audience, and text filters
- Product selection and try-on workspace
- Backend-powered try-on service with loading, success, and error states
- Before-and-after comparison slider
- Downloadable generated preview
- Wearable target-region metadata
- Gender-neutral audience filtering
- Unsupported preview-only products clearly identified
- Route fallback and application error recovery
- Accessible landmarks, labels, keyboard focus, and responsive navigation

## Development

```bash
npm install
npm run dev
```

For development, open `dev.html` through Vite. To create a standalone `index.html`
that can be opened by double-clicking it, run:

```bash
npm run build
```

Rebuild after changing the app to refresh the standalone page. The standalone app
uses hash-based routes when opened as a local file; its fashion photography still
requires an internet connection.

Run the linter with:

```bash
npm run lint
```

## Folder structure

```text
src/
  components/  Reusable UI components
  data/        Product and category catalog
  pages/       Homepage, studio, and results pages
  services/    Production and mock try-on API modules
  index.css    Design tokens and responsive styles
```

## API contract

The live frontend sends both selected images directly to the configured endpoint as
`multipart/form-data`:

- `person`: the uploaded person photograph
- `garment`: the selected catalog garment image

Configure `VITE_TRYON_API_URL` as the full backend endpoint URL (including `/tryon`).
For local development, copy `.env.example` to `.env.local` and set the active backend
URL. In Vercel, add the same variable to the project's Production and Preview
environments, then redeploy.

The backend must return the generated JPEG bytes with an image content type such as
`image/jpeg`. Non-2xx responses are surfaced as errors; JSON error bodies may contain
an `error` or `message` field. The frontend does not assume an asynchronous job/polling
API and does not generate mock images.

### CORS

The backend must allow browser requests from the deployed frontend origin
`https://lafacon-three.vercel.app` (and any Vercel preview origins you intend to use).
For a FastAPI backend, configure `CORSMiddleware` with the required origins and allow
`POST` and `OPTIONS`; allow the `Content-Type` request header. Do not use wildcard
origins if the backend uses credentials. CORS must be configured on the backend; a
Vercel frontend environment variable cannot bypass browser CORS enforcement.

## Product coverage

The current catalog is wider than dresses, but the implementation is frontend-first:

- Dresses and other clothing: sample catalog and a mock try-on flow are implemented; all clothing currently uses the proposed backend contract. Live clothing generation is not verified.
- Shirts, tops, sweaters, jeans, trousers, jackets, and coats: represented by sample products and UI filters; backend try-on support is not verified.
- Traditional clothing: represented by one sample kurta; backend support is not verified.
- Shoes, bags, sunglasses, headwear, jewelry, watches, and other accessories: represented by sample products, but disabled for try-on and unsupported by the current backend contract.

There is no database, inventory backend, product-detail API, authentication, checkout, or category-specific real try-on backend.

## Market comparison

The comparison below distinguishes official, verified capabilities from implementation assumptions.

| Platform | Verified public capability | Relevance to La Façon |
|---|---|---|
| Google Shopping | Google publicly describes AI-powered apparel try-on in Shopping, including trying looks on models representing a range of body types. Source: [Google Shopping](https://blog.google/products-and-platforms/products/shopping/) | Strong precedent for inclusive model selection and editorial product presentation; La Façon should not claim equivalent coverage until the backend exists. |
| Perfect Corp | The company's public virtual try-on platform offers fashion and beauty try-on products and web/mobile integrations for retailers. Source: [Perfect Corp. virtual try-on](https://www.perfectcorp.com/business/products/virtual-try-on) | Demonstrates a productized SDK approach. La Façon's direct photo-upload flow is more transparent to the end user, but needs backend and privacy controls. |
| Zalando | Zalando is a broad fashion marketplace with country-specific catalog discovery and mobile/e-commerce checkout. A general country landing page does not verify a clothing virtual try-on feature. Source: [Zalando](https://www.zalando.com/) | Useful benchmark for discovery, filters, product presentation, and mobile commerce. Assumption: virtual try-on is not claimed here without a feature-specific official source. |

Practical improvements identified:

1. Add a clear, persistent mock-versus-live status badge and backend job progress.
2. Preserve photo-upload privacy guidance while adding file previews, removal, retry, and camera capture.
3. Keep result actions disabled until a real result exists.
4. Improve category-specific backend contracts rather than presenting all clothing as a verified try-on capability.
5. Add keyboard, screen-reader, contrast, and reduced-motion testing to the existing accessible structure.
6. Use consistent mobile sticky selection behavior and larger touch targets for catalog cards.

## Verification

Run the build and lint commands above. These commands verify compilation and static linting. Browser interactions, uploads, responsive layouts, and backend integration require manual or automated browser testing with the matching environment.
