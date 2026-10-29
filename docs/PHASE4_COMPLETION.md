## Phase 4 — Square Catalog API Integration

**Status**: Complete  
**Commit**: Pending (see below)

### What was built

- **`src/services/square.ts`** — Full Square Catalog API service using `fetch` (no SDK dependency required at runtime). Handles:
  - Cursor-based pagination (all pages retrieved)
  - `bigint` Money → `number` cents normalization
  - Image resolution via `related_objects`
  - Category association and ordinal sorting
  - Location-aware sold-out variation filtering
  - Security: token never logged or exposed to client

- **`src/lib/square-catalog.ts`** — Server-side data access layer with `unstable_cache` (1-hour revalidation, tagged `square-menu`). Returns typed `CatalogState` discriminated union; never throws to callers.

- **`src/app/api/menu/route.ts`** — Public GET endpoint returning normalized catalog JSON. Returns safe error/not-configured messages only.

- **`src/app/order-online/page.tsx`** — Upgraded to `async` Server Component. Branches on all four catalog states: `not_configured` → dev setup guide; `error` → graceful fallback; `empty` → coming-soon CTA; `ok` → full `MenuGrid`.

- **`src/components/menu/`** — Six new components:
  - `MenuGrid.tsx` — categorized item layout
  - `MenuCategory.tsx` — category section header + item grid
  - `MenuItemCard.tsx` — full item card with image, name, description, prices, variations
  - `VariationBadge.tsx` — variation name/price pills
  - `MenuSkeleton.tsx` — loading skeleton
  - `MenuEmptyState.tsx` + `MenuErrorState.tsx` + `MenuNotConfigured.tsx` — state-specific UI

- **`src/types/index.ts`** — Expanded with `NormalizedMenuItem`, `NormalizedCategory`, `NormalizedVariation`, `MenuCatalogData`, `CatalogState` (discriminated union)

- **Test suite** — 13 tests covering normalization, pagination, error handling, security

### Build output

| Route | Type | Revalidate |
|---|---|---|
| `/` | Static | — |
| `/about` | Static | — |
| `/catering` | Static | — |
| `/contact` | Static | — |
| `/order-online` | Static (ISR) | **1h** |
| `/api/menu` | Dynamic | — |

### Security

- `SQUARE_ACCESS_TOKEN` is server-side only — never in `NEXT_PUBLIC_*`, never logged, never in API response
- API route returns only normalized public data

### Owner activation checklist

To activate the live menu from Square:

1. Log into [Square Developer Dashboard](https://developer.squareup.com)
2. Navigate to **Your App → Credentials → Production Access Token**
3. Copy your **Location ID** from Square Seller Dashboard → Locations
4. Add to Vercel Environment Variables:
   - `SQUARE_APPLICATION_ID`
   - `SQUARE_ACCESS_TOKEN` 
   - `SQUARE_LOCATION_ID`
   - `SQUARE_ENVIRONMENT=production`
5. Trigger a Vercel redeployment

### What Phase 4 does NOT include (by design)

- Shopping cart
- Checkout / payment processing
- Order creation
- Webhooks
- Admin dashboard
