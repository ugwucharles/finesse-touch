/**
 * Square integration configuration types (Server-side)
 */
export interface SquareConfig {
  applicationId: string;
  accessToken: string;
  locationId: string;
  environment: "sandbox" | "production";
}

// ---------------------------------------------------------------------------
// Normalized catalog types — safe for serialization (no bigint)
// ---------------------------------------------------------------------------

export interface NormalizedCategory {
  id: string;
  name: string;
  ordinal: number;
}

export interface NormalizedVariation {
  id: string;
  name: string;
  /** Price in cents (USD), already converted from Square bigint */
  priceAmount: number;
  currency: string;
}

export interface NormalizedModifier {
  id: string;
  name: string;
  priceAmount: number; // in cents
  currency: string;
  onByDefault?: boolean;
}

export interface NormalizedModifierList {
  id: string;
  name: string;
  selectionType: "SINGLE" | "MULTIPLE";
  minSelected?: number;
  maxSelected?: number;
  modifiers: NormalizedModifier[];
}

export interface NormalizedMenuItem {
  id: string;
  name: string;
  description?: string;
  categoryId?: string;
  categoryName?: string;
  imageUrl?: string;
  /** Primary price in cents (first variation or 0) */
  priceAmount: number;
  currency: string;
  variations: NormalizedVariation[];
  modifierLists?: NormalizedModifierList[];
  isAvailable: boolean;
}

export interface MenuCatalogData {
  categories: NormalizedCategory[];
  items: NormalizedMenuItem[];
  currency: string;
  fetchedAt: string;
}

export type CatalogState =
  | { status: "not_configured" }
  | { status: "error"; message: string }
  | { status: "empty" }
  | { status: "ok"; data: MenuCatalogData };

// ---------------------------------------------------------------------------
// Shopping Cart Domain Types
// ---------------------------------------------------------------------------

export interface CartItemModifier {
  id: string;
  name: string;
  priceAmount: number; // in cents
}

export interface CartItem {
  id: string; // Unique composite key: `${itemId}:${variationId || 'default'}:${modifierIds}`
  itemId: string;
  variationId: string;
  name: string;
  variationName: string;
  unitPriceAmount: number; // in cents (variation price + sum of modifiers)
  basePriceAmount?: number; // base variation price
  currency: string;
  imageUrl?: string;
  description?: string;
  categoryName?: string;
  modifiers?: CartItemModifier[];
  optionsSummary?: string;
  quantity: number;
}

export interface FoodDetailItem {
  id?: string;
  name: string;
  description?: string;
  imageUrl?: string;
  priceAmount?: number; // in cents
  currency?: string;
  categoryName?: string;
  variationName?: string;
  variations?: NormalizedVariation[];
  modifierLists?: NormalizedModifierList[];
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

// ---------------------------------------------------------------------------
// Checkout & Order Management Types
// ---------------------------------------------------------------------------

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  notes?: string;
}

export interface CheckoutClientPayload {
  items: {
    itemId: string;
    variationId: string;
    quantity: number;
    modifierIds?: string[];
  }[];
  customer: CustomerDetails;
  checkoutAttemptId?: string;
  idempotencyKey?: string;
  sourceId?: string; // Token from Square Web Payments SDK (card or wallet nonce)
}

export interface SquarePublicConfig {
  configured: boolean;
  applicationId?: string;
  locationId?: string;
  environment?: "sandbox" | "production";
}

export interface DirectPaymentResult {
  success: boolean;
  orderId: string;
  paymentId?: string;
  referenceId: string;
  status?: string;
  error?: string;
}

export interface VerifiedOrderItem {
  name: string;
  variationName?: string;
  quantity: number;
  unitPriceAmount: number;
  totalPriceAmount: number;
}

export interface VerifiedOrderDetails {
  orderId: string;
  referenceId: string;
  state: "OPEN" | "COMPLETED" | "CANCELED" | "DRAFT";
  paymentStatus: "COMPLETED" | "PENDING" | "FAILED" | "NOT_FOUND";
  paymentId?: string;
  customer: CustomerDetails;
  items: VerifiedOrderItem[];
  subtotalAmount: number;
  totalAmount: number;
  currency: string;
  pickupLocation: string;
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Catering Enquiry domain model
// ---------------------------------------------------------------------------

export interface CateringEnquiry {
  id?: string;
  fullName: string;
  email: string;
  phone: string;
  eventDate: string;
  guestCount: number;
  eventType: string;
  packageInterest?: string;
  notes?: string;
  createdAt?: string;
}

export type FulfillmentType = "PICKUP";
