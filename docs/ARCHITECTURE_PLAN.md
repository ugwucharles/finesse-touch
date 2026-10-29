# Technical Architecture Plan: Finesse Touch Catering Website

## 1. Overview & Architectural Principles

This document outlines the technical design for the Finesse Touch Catering website across upcoming project phases. The website delivers a premium digital presence for an authentic Nigerian restaurant based in Dallas, Texas.

### Key Principles:
- **No Custom Admin Dashboard**: The owner manages menu items, variations, prices, item availability, and order fulfillment directly through their existing Square account and POS terminal.
- **Secure Server-Side Integration**: All interactions with Square APIs (retrieving catalog items, creating orders, generating checkout sessions or processing payments) occur exclusively in server-side Next.js route handlers or server actions. Private credentials (access tokens) are never exposed to the client.
- **Pickup Fulfillment**: The initial ordering workflow focuses exclusively on pickup orders.
- **Separation of Concerns**: Clean modular architecture separating routing, presentation components, data access services, and type definitions.

---

## 2. Feature Architecture Details

### A. Website Pages
1. **Home (`/`)**:
   - Hero section showcasing Nigerian culinary excellence, brand personality, and Dallas roots.
   - Quick access to "Order Online" and "Catering".
   - Highlights of signature dishes and cultural dining experience.
2. **Order Online (`/order`)**:
   - Dynamic menu display fetched server-side from Square Catalog.
   - Categorized layout (Entrees, Rice Dishes, Soups & Swallows, Sides, Beverages).
   - Modal / drawer for item details, variations (e.g., protein choice), and modifiers.
   - Integrated slide-over or drawer shopping cart.
3. **Catering (`/catering`)**:
   - Showcase of catering packages and banquet offerings for events, weddings, and parties.
   - Customized catering enquiry submission form.
4. **About Us (`/about`)**:
   - Brand story of Finesse Touch Catering, culinary philosophy, cultural heritage, and commitment to hospitality in the Dallas-Fort Worth area.
5. **Contact (`/contact`)**:
   - Location details (Dallas, TX), contact information, operating hours, and general contact form.

---

### B. Square Integration Architecture

1. **Menu & Price Retrieval**:
   - Use the **Square Catalog API** (`/v2/catalog/list` or `SearchCatalogObjects`) to fetch items, categories, variations, and modifier lists.
   - Server-side caching (e.g., Next.js `revalidate` / ISR) to avoid rate limits and optimize page speed.
   - Cache revalidation via manual trigger or Square Catalog Webhooks (`catalog.version.updated`).
2. **Item Variations & Modifiers**:
   - Support Square `ITEM_VARIATION` objects (e.g., regular vs. large portions, meat choices).
   - Support Square `MODIFIER_LIST` objects (e.g., spice levels, extra sides).
   - Client-side validation ensuring required modifier selections are met before adding to the cart.
3. **Shopping Cart**:
   - Client-side state managed via React Context / lightweight state store persisted in `localStorage`.
   - Stores selected item IDs, variation IDs, modifier IDs, quantities, and item notes.
4. **Order Creation & Square Checkout**:
   - When the customer checks out, the client sends cart data to a Next.js Server Route (`/api/checkout`).
   - Server validates items and recalculates prices directly against Square catalog data to prevent price tampering.
   - Server creates an order via **Square Orders API** (`/v2/orders`) with fulfillment details (`PICKUP`).
   - Payment processed via **Square Web Payments SDK** (tokenized client-side card/digital wallet element) verified server-side via `/v2/payments`, or via Square Hosted Checkout / Payment Links.
5. **Pickup Fulfillment**:
   - Order fulfillment type set explicitly to `PICKUP`.
   - Pickup customer details (Name, Phone number, Email, Estimated pickup time window) passed into the Square Order fulfillment object.
6. **Payment Status Verification & Idempotency**:
   - Every order and payment API call utilizes UUID `idempotency_key` headers to prevent accidental duplicate charges or order creation.
   - Webhook endpoint (`/api/webhooks/square`) verifies signature headers using `SQUARE_WEBHOOK_SIGNATURE_KEY` to confirm `payment.updated` and `order.fulfillment.updated` events.

---

### C. Catering Module

1. **Package Display**:
   - Structured visual presentation of catering tiers and buffet options.
2. **Customized Catering Enquiry Form**:
   - Form fields: Full Name, Email, Phone Number, Event Date, Event Time, Guest Count, Event Type (Wedding, Birthday, Corporate, Private Dinner), Preferred Package, and Special Requests.
   - Client-side schema validation (using Zod or standard TS validation).
3. **Data Storage & Notification**:
   - Submissions sent to server API route (`/api/catering/enquire`).
   - Stored in a lightweight database (e.g., Supabase / Neon PostgreSQL) for record retention and lead tracking.
   - Automated notification email dispatched immediately to the restaurant owner (`EMAIL_TO_NOTIFY`) and confirmation receipt sent to the customer via transactional email service (Resend / SendGrid).

---

### D. Deployment & Infrastructure

1. **Hosting Platform**:
   - **Vercel** for production hosting, edge caching, and serverless route handlers.
2. **Environment Variable Configuration**:
   - Production secrets managed securely via Vercel Project Environment Settings.
   - Staging/Preview deployments configured with Square Sandbox credentials.
3. **Domain & HTTPS**:
   - Custom production domain connected to Vercel with automatic TLS/SSL certificates, HTTP to HTTPS redirection, and strict security headers (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`).

---

### E. Administration & Operational Workflow

- **No Custom Admin Dashboard**:
  - The business owner operates entirely within Square POS / Square Dashboard.
  - Adding or updating menu items, updating prices, or marking items as "out of stock" in Square POS automatically reflects on the website via catalog sync.
  - Online pickup orders appear directly in the restaurant's Square POS order queue and kitchen printing system alongside in-person orders.

---

## 3. Items Requiring Verification Against Owner's Square Account

Before implementing Phase 3 and Phase 4, the following items must be inspected and confirmed against the owner's active Square account:

1. **Catalog Setup**:
   - Are items organized under distinct Square Categories (e.g., Entrees, Soups, Sides)?
   - Are item variations (sizes/portions) and modifier lists (protein choices, spice levels) configured as native Square objects or written into text descriptions?
   - Do items have high-resolution images uploaded directly in Square Catalog?
2. **Location Configuration**:
   - Confirm the active Square Location ID for Finesse Touch Catering in Dallas, TX.
   - Verify that the location's operating hours and pickup settings are enabled in Square.
3. **Tax & Fee Configuration**:
   - Verify Texas and local Dallas sales tax rates configured in Square (whether items are tax-inclusive or tax-exclusive).
4. **Order Fulfillment Workflow**:
   - Verify whether the owner uses a physical Square Register / Square Terminal / Square POS iPad with automated kitchen ticket printing for incoming online pickup orders.
5. **Developer Account Credentials**:
   - Confirm access to developer.squareup.com to generate Square Application ID, Access Token, and configure Webhook subscriptions for sandbox testing and production cutover.
