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
// Legacy types — kept for backward compatibility
// ---------------------------------------------------------------------------

/**
 * Menu Item interface representation (aligned with Square Catalog)
 */
export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  priceAmount: number; // in cents
  currency: string;
  imageUrl?: string;
  categoryId?: string;
  isAvailable: boolean;
  variations?: MenuItemVariation[];
  modifierListInfo?: MenuModifierList[];
}

export interface MenuItemVariation {
  id: string;
  name: string;
  priceAmount: number;
}

export interface MenuModifierList {
  id: string;
  name: string;
  modifiers: {
    id: string;
    name: string;
    priceAmount?: number;
  }[];
}

/**
 * Catering Enquiry domain model
 */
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

/**
 * Order & Checkout types
 */
export type FulfillmentType = "PICKUP";

export interface CartItem {
  itemId: string;
  variationId?: string;
  name: string;
  quantity: number;
  unitPrice: number;
  selectedModifiers?: string[];
}
