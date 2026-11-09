/**
 * src/services/square.ts
 *
 * Server-side Square API integration:
 * - Square Catalog API (Menu retrieval)
 * - Square Orders API & Checkout API (Payment Links & Pickup Orders)
 * - Square Payments API (Authoritative payment verification)
 * - Webhook HMAC-SHA256 signature verification
 *
 * SECURITY: This module runs ONLY on the server.
 * Square access tokens are NEVER logged or exposed to the client.
 */

import crypto from "node:crypto";
import type {
  SquareConfig,
  MenuCatalogData,
  NormalizedMenuItem,
  NormalizedCategory,
  NormalizedVariation,
  NormalizedModifier,
  NormalizedModifierList,
  CartItemModifier,
  CustomerDetails,
  VerifiedOrderDetails,
  VerifiedOrderItem,
} from "@/types";
import { siteConfig } from "@/config/site";
import { DEMO_MENU_ITEMS, FALLBACK_SIGNATURE_MEALS } from "@/data/demoMeals";
import { CATERING_MENU_ITEMS } from "@/data/cateringMeals";
import { resolveCatalogItemImage } from "@/lib/meal-images";

// ---------------------------------------------------------------------------
// Config loader
// ---------------------------------------------------------------------------

export function getSquareConfig(): SquareConfig {
  if (typeof window !== "undefined") {
    throw new Error("Square service credentials can only be accessed server-side.");
  }

  const applicationId = process.env.SQUARE_APPLICATION_ID;
  const accessToken = process.env.SQUARE_ACCESS_TOKEN;
  const locationId = process.env.SQUARE_LOCATION_ID;
  const environment =
    process.env.SQUARE_ENVIRONMENT === "production" ? "production" : "sandbox";

  if (!applicationId || !accessToken || !locationId) {
    throw new Error(
      "Square configuration is incomplete. Ensure SQUARE_APPLICATION_ID, " +
        "SQUARE_ACCESS_TOKEN, and SQUARE_LOCATION_ID are set in environment variables."
    );
  }

  return { applicationId, accessToken, locationId, environment };
}

export function isSquareConfigured(): boolean {
  return Boolean(
    process.env.SQUARE_APPLICATION_ID &&
      process.env.SQUARE_ACCESS_TOKEN &&
      process.env.SQUARE_LOCATION_ID
  );
}

// ---------------------------------------------------------------------------
// Internal Square API Types
// ---------------------------------------------------------------------------

interface SquareMoney {
  amount?: bigint | number | string | null;
  currency?: string | null;
}

interface SquareItemVariationData {
  name?: string | null;
  price_money?: SquareMoney | null;
  location_overrides?: Array<{
    location_id?: string | null;
    sold_out?: boolean | null;
  }> | null;
}

interface SquareItemVariation {
  id?: string | null;
  type?: string | null;
  item_variation_data?: SquareItemVariationData | null;
}

interface SquareModifierData {
  name?: string | null;
  price_money?: SquareMoney | null;
  on_by_default?: boolean | null;
  ordinal?: number | null;
  modifier_list_id?: string | null;
  hidden_online?: boolean | null;
}

interface SquareModifierObject {
  id?: string | null;
  type?: string | null;
  is_deleted?: boolean | null;
  modifier_data?: SquareModifierData | null;
}

interface SquareModifierListData {
  name?: string | null;
  ordinal?: number | null;
  selection_type?: "SINGLE" | "MULTIPLE" | null;
  min_selected_modifiers?: number | null;
  max_selected_modifiers?: number | null;
  modifiers?: SquareModifierObject[] | null;
}

interface SquareItemModifierListInfo {
  modifier_list_id?: string | null;
  min_selected_modifiers?: number | null;
  max_selected_modifiers?: number | null;
  enabled?: boolean | null;
}

interface SquareItemData {
  name?: string | null;
  description?: string | null;
  category_id?: string | null;
  categories?: Array<{ id: string; ordinal?: number }> | null;
  image_ids?: string[] | null;
  variations?: SquareItemVariation[] | null;
  modifier_list_info?: SquareItemModifierListInfo[] | null;
}

interface SquareCategoryData {
  name?: string | null;
  ordinal?: number | null;
}

interface SquareImageData {
  url?: string | null;
}

interface SquareCatalogObject {
  id?: string | null;
  type?: string | null;
  is_deleted?: boolean | null;
  item_data?: SquareItemData | null;
  category_data?: SquareCategoryData | null;
  image_data?: SquareImageData | null;
  modifier_list_data?: SquareModifierListData | null;
  modifier_data?: SquareModifierData | null;
}

interface SquareSearchResponse {
  objects?: SquareCatalogObject[] | null;
  related_objects?: SquareCatalogObject[] | null;
  cursor?: string | null;
}

export interface SquareOrderResponse {
  order?: {
    id: string;
    location_id: string;
    reference_id?: string;
    state: "OPEN" | "COMPLETED" | "CANCELED" | "DRAFT";
    total_money?: SquareMoney;
    line_items?: Array<{
      uid?: string;
      name?: string;
      variation_name?: string;
      quantity: string;
      base_price_money?: SquareMoney;
      total_money?: SquareMoney;
      note?: string;
      modifiers?: Array<{
        uid?: string;
        name?: string;
        catalog_object_id?: string;
        base_price_money?: SquareMoney;
        total_price_money?: SquareMoney;
      }>;
    }>;
    fulfillments?: Array<{
      type: string;
      state?: string;
      pickup_details?: {
        recipient?: {
          display_name?: string;
          email_address?: string;
          phone_number?: string;
        };
        note?: string;
      };
    }>;
    tenders?: Array<{
      id: string;
      type: string;
      payment_id?: string;
      amount_money?: SquareMoney;
    }>;
    created_at?: string;
  };
}

export interface SquarePaymentResponse {
  payment?: {
    id: string;
    order_id?: string;
    status: "COMPLETED" | "APPROVED" | "FAILED" | "CANCELED" | "PENDING";
    amount_money?: SquareMoney;
    receipt_number?: string;
    receipt_url?: string;
  };
}

export interface SquareCreatePaymentLinkResponse {
  payment_link?: {
    id: string;
    order_id: string;
    url?: string;
    checkout_page_url?: string;
  };
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function toAmountCents(amount: bigint | number | string | null | undefined): number {
  if (amount == null) return 0;
  if (typeof amount === "bigint") return Number(amount);
  if (typeof amount === "number") return amount;
  const parsed = parseInt(amount, 10);
  return isNaN(parsed) ? 0 : parsed;
}

function normalizeVariations(
  variations: SquareItemVariation[] | null | undefined,
  locationId: string
): NormalizedVariation[] {
  if (!variations) return [];

  return variations
    .filter((v) => {
      if (!v?.item_variation_data) return false;
      const overrides = v.item_variation_data.location_overrides;
      if (overrides) {
        const locationOverride = overrides.find((o) => o.location_id === locationId);
        if (locationOverride?.sold_out === true) return false;
      }
      return true;
    })
    .map((v) => ({
      id: v.id ?? "",
      name: v.item_variation_data?.name?.trim() || "Regular",
      priceAmount: toAmountCents(v.item_variation_data?.price_money?.amount),
      currency: v.item_variation_data?.price_money?.currency ?? "USD",
    }));
}

function normalizeCatalogObjects(
  objects: SquareCatalogObject[],
  relatedObjects: SquareCatalogObject[],
  locationId: string
): { items: NormalizedMenuItem[]; categories: NormalizedCategory[] } {
  const imageMap = new Map<string, string>();
  const categoryMap = new Map<string, NormalizedCategory>();
  const modifierListMap = new Map<string, NormalizedModifierList>();

  const allObjects = [...relatedObjects, ...objects];

  for (const obj of allObjects) {
    if (!obj.id || obj.is_deleted) continue;
    if (obj.type === "IMAGE" && obj.image_data?.url) {
      imageMap.set(obj.id, obj.image_data.url);
    }
    if (obj.type === "CATEGORY" && obj.category_data?.name) {
      categoryMap.set(obj.id, {
        id: obj.id,
        name: obj.category_data.name,
        ordinal: obj.category_data.ordinal ?? 0,
      });
    }
    if (obj.type === "MODIFIER_LIST" && obj.modifier_list_data) {
      const data = obj.modifier_list_data;
      const rawMods = data.modifiers || [];
      const modifiers: NormalizedModifier[] = rawMods
        .filter(
          (m) =>
            !m.is_deleted &&
            m.modifier_data &&
            !m.modifier_data.hidden_online &&
            !/\b(ponmo|abacha|nkwobi|zobo)\b/i.test(m.modifier_data.name ?? "")
        )
        .map((m) => ({
          id: m.id ?? "",
          name: m.modifier_data?.name?.trim() || "Option",
          priceAmount: toAmountCents(m.modifier_data?.price_money?.amount),
          currency: m.modifier_data?.price_money?.currency ?? "USD",
          onByDefault: m.modifier_data?.on_by_default ?? false,
        }));

      modifierListMap.set(obj.id, {
        id: obj.id,
        name: data.name?.trim() || "Customization",
        selectionType: data.selection_type === "SINGLE" ? "SINGLE" : "MULTIPLE",
        minSelected: data.min_selected_modifiers != null && data.min_selected_modifiers > 0 ? data.min_selected_modifiers : undefined,
        maxSelected: data.max_selected_modifiers != null && data.max_selected_modifiers > 0 ? data.max_selected_modifiers : undefined,
        modifiers,
      });
    }
  }

  const items: NormalizedMenuItem[] = [];

  for (const obj of objects) {
    if (obj.type !== "ITEM" || !obj.id || !obj.item_data) continue;

    const data = obj.item_data;
    if (/\b(ponmo|abacha|nkwobi|zobo)\b/i.test(data.name ?? "")) {
      continue;
    }
    const variations = normalizeVariations(data.variations, locationId);

    if (data.variations && data.variations.length > 0 && variations.length === 0) {
      continue;
    }

    const primaryVariation = variations[0];
    const imageId = data.image_ids?.[0];
    const rawImageUrl = imageId ? imageMap.get(imageId) : undefined;
    const resolvedImageUrl = resolveCatalogItemImage(obj.id, rawImageUrl, data.name);
    const categoryId = data.category_id || data.categories?.[0]?.id;
    const category = categoryId ? categoryMap.get(categoryId) : undefined;

    const itemModifierLists: NormalizedModifierList[] = [];
    if (data.modifier_list_info) {
      for (const info of data.modifier_list_info) {
        if (!info.modifier_list_id || info.enabled === false) continue;
        const foundList = modifierListMap.get(info.modifier_list_id);
        if (foundList && foundList.modifiers.length > 0) {
          // Rule: All meals contain spice level EXCEPT Ayamase and Ofada sauce
          const isAyamaseOrOfada = /\b(ayamase|ofada)\b/i.test(data.name ?? "");
          if (isAyamaseOrOfada && /spice\s*level/i.test(foundList.name)) {
            continue;
          }

          const overrideMin = info.min_selected_modifiers != null && info.min_selected_modifiers > 0 ? info.min_selected_modifiers : undefined;
          const overrideMax = info.max_selected_modifiers != null && info.max_selected_modifiers > 0 ? info.max_selected_modifiers : undefined;
          itemModifierLists.push({
            ...foundList,
            minSelected: overrideMin ?? foundList.minSelected,
            maxSelected: overrideMax ?? foundList.maxSelected,
          });
        }
      }
    }

    items.push({
      id: obj.id,
      name: data.name ?? "Unnamed Item",
      description: data.description ?? undefined,
      categoryId: categoryId ?? undefined,
      categoryName: category?.name || "Traditional Favorites",
      imageUrl: resolvedImageUrl,
      priceAmount: primaryVariation?.priceAmount ?? 0,
      currency: primaryVariation?.currency ?? "USD",
      variations,
      modifierLists: itemModifierLists.length > 0
        ? itemModifierLists.sort((a, b) => {
            const aReq = a.selectionType === "SINGLE" || (a.minSelected != null && a.minSelected > 0) ? 0 : 1;
            const bReq = b.selectionType === "SINGLE" || (b.minSelected != null && b.minSelected > 0) ? 0 : 1;
            return aReq - bReq;
          })
        : undefined,
      isAvailable: true,
    });
  }

  const categories = Array.from(categoryMap.values()).sort(
    (a, b) => a.ordinal - b.ordinal
  );

  return { items, categories };
}

// ---------------------------------------------------------------------------
// Base REST fetcher
// ---------------------------------------------------------------------------

const SQUARE_API_BASE = "https://connect.squareup.com";
const SQUARE_SANDBOX_BASE = "https://connect.squareupsandbox.com";

export class SquareApiError extends Error {
  status: number;
  errors?: Array<{ code: string; detail?: string; category?: string; field?: string }>;

  constructor(
    status: number,
    message: string,
    errors?: Array<{ code: string; detail?: string; category?: string; field?: string }>
  ) {
    super(message);
    this.name = "SquareApiError";
    this.status = status;
    this.errors = errors;
  }
}

/**
 * Maps raw Square API decline/error codes to customer-friendly messages.
 */
export function mapSquarePaymentError(error: unknown): string {
  if (error instanceof SquareApiError && error.errors && error.errors.length > 0) {
    const code = error.errors[0].code;
    const detail = error.errors[0].detail;

    switch (code) {
      case "GENERIC_DECLINE":
      case "CARD_DECLINED":
        return "Your card was declined. Please verify your card details or try another payment method.";
      case "INSUFFICIENT_FUNDS":
        return "Payment was declined due to insufficient funds. Please check your account or use another card.";
      case "CVV_FAILURE":
      case "VERIFY_CVV_FAILURE":
        return "The card security code (CVV) is incorrect. Please check the 3 or 4-digit code on your card.";
      case "ADDRESS_VERIFICATION_FAILURE":
        return "Postal code verification failed. Please ensure your billing ZIP/postal code matches your card.";
      case "CARD_EXPIRED":
      case "EXPIRATION_FAILURE":
      case "INVALID_EXPIRATION":
        return "Your card has expired or the expiration date is invalid. Please check your card.";
      case "CARD_NOT_SUPPORTED":
        return "This card type is not supported. Please use Visa, Mastercard, American Express, or Discover.";
      case "PAYMENT_LIMIT_EXCEEDED":
        return "Payment amount exceeds the card transaction limit. Please contact your card issuer.";
      case "INVALID_CARD_DATA":
        return "Invalid card number or details. Please check your card information.";
      case "IDEMPOTENCY_KEY_REUSED":
        return "This payment was already submitted. If you were charged, please check your email receipt.";
      case "BAD_REQUEST":
        return detail || "The payment request was invalid. Please re-enter your payment details.";
      default:
        return detail || "Your payment could not be processed. Please check your card information and try again.";
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred while processing your payment. Please try again.";
}

async function squareRequest<T>(
  path: string,
  options: {
    method?: "GET" | "POST" | "PUT" | "DELETE";
    body?: Record<string, unknown>;
  },
  config: SquareConfig
): Promise<T> {
  const base = config.environment === "production" ? SQUARE_API_BASE : SQUARE_SANDBOX_BASE;
  const url = `${base}/v2${path}`;

  const response = await fetch(url, {
    method: options.method || "GET",
    headers: {
      Authorization: `Bearer ${config.accessToken}`,
      "Content-Type": "application/json",
      "Square-Version": "2024-10-17",
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`[Square] API error ${response.status} on ${path}: ${errorText}`);

    let parsedErrors: Array<{ code: string; detail?: string; category?: string }> | undefined;
    try {
      const json = JSON.parse(errorText);
      if (json.errors && Array.isArray(json.errors)) {
        parsedErrors = json.errors;
      }
    } catch {
      // not JSON
    }

    throw new SquareApiError(
      response.status,
      `Square API returned ${response.status}${parsedErrors?.[0]?.detail ? `: ${parsedErrors[0].detail}` : ""}`,
      parsedErrors
    );
  }

  return response.json() as Promise<T>;
}

// ---------------------------------------------------------------------------
// Public Square Service
// ---------------------------------------------------------------------------

export interface ValidatedCartItem {
  itemId: string;
  variationId: string;
  name: string;
  variationName: string;
  quantity: number;
  basePriceAmount?: number; // base variation price in cents before modifiers
  unitPriceAmount: number; // in cents (base + modifiers)
  totalPriceAmount: number; // in cents
  modifiers?: CartItemModifier[];
}

export interface ValidatedCart {
  items: ValidatedCartItem[];
  subtotalAmount: number;
  totalAmount: number;
  currency: string;
}

export const SquareService = {
  /**
   * Retrieves all catalog items, categories, images, and modifier lists.
   */
  async getCatalog(config: SquareConfig): Promise<MenuCatalogData> {
    const allObjects: SquareCatalogObject[] = [];
    const allRelated: SquareCatalogObject[] = [];
    let cursor: string | undefined;

    do {
      const body: Record<string, unknown> = {
        object_types: ["ITEM", "CATEGORY", "IMAGE", "MODIFIER_LIST"],
        include_related_objects: true,
        include_deleted_objects: false,
      };
      if (cursor) body.cursor = cursor;

      const response = await squareRequest<SquareSearchResponse>(
        "/catalog/search",
        { method: "POST", body },
        config
      );

      if (response.objects) allObjects.push(...response.objects);
      if (response.related_objects) allRelated.push(...response.related_objects);

      cursor = response.cursor ?? undefined;
    } while (cursor);

    const { items, categories } = normalizeCatalogObjects(
      allObjects,
      allRelated,
      config.locationId
    );

    return {
      categories,
      items,
      currency: "USD",
      fetchedAt: new Date().toISOString(),
    };
  },

  /**
   * Server-side cart revalidation:
   * Ignores any client-submitted prices and verifies current catalog existence,
   * variation existence, authoritative modifier prices, and total in integer cents.
   */
  async validateAndPriceCart(
    itemsToValidate: {
      itemId: string;
      variationId: string;
      quantity: number;
      modifierIds?: string[];
    }[],
    config: SquareConfig
  ): Promise<ValidatedCart> {
    if (!itemsToValidate || itemsToValidate.length === 0) {
      throw new Error("Your cart is empty.");
    }

    const catalog = await this.getCatalog(config);
    const catalogItemMap = new Map<string, NormalizedMenuItem>();
    for (const item of catalog.items) {
      catalogItemMap.set(item.id, item);
    }

    const validatedItems: ValidatedCartItem[] = [];
    let subtotalCents = 0;

    for (const entry of itemsToValidate) {
      if (
        !entry ||
        typeof entry.itemId !== "string" ||
        typeof entry.variationId !== "string" ||
        typeof entry.quantity !== "number" ||
        !Number.isInteger(entry.quantity) ||
        entry.quantity < 1 ||
        entry.quantity > 99
      ) {
        throw new Error("Invalid quantity specified.");
      }

      let item = catalogItemMap.get(entry.itemId);
      if (!item) {
        // Fallback to isolated demo or catering catalog while official Square catalog objects are being populated
        item = [...DEMO_MENU_ITEMS, ...FALLBACK_SIGNATURE_MEALS, ...CATERING_MENU_ITEMS].find((d) => d.id === entry.itemId);
      }
      if (!item) {
        throw new Error(`Item ${entry.itemId} is no longer available.`);
      }

      const variation = item.variations.find((v) => v.id === entry.variationId);
      if (!variation) {
        throw new Error(`Variation for ${item.name} is no longer available.`);
      }

      // Validate modifiers against the item's modifier lists
      const validatedModifiers: CartItemModifier[] = [];
      let modifiersPriceCents = 0;

      if (entry.modifierIds && Array.isArray(entry.modifierIds) && item.modifierLists) {
        const availableModifiersMap = new Map<string, NormalizedModifier>();
        for (const mList of item.modifierLists) {
          for (const mod of mList.modifiers) {
            availableModifiersMap.set(mod.id, mod);
          }
        }

        for (const modId of entry.modifierIds) {
          const modObj = availableModifiersMap.get(modId);
          if (modObj) {
            validatedModifiers.push({
              id: modObj.id,
              name: modObj.name,
              priceAmount: modObj.priceAmount,
            });
            modifiersPriceCents += modObj.priceAmount;
          }
        }
      }

      const unitPriceCents = variation.priceAmount + modifiersPriceCents;
      const lineTotalCents = unitPriceCents * entry.quantity;

      const modSignature = validatedModifiers.map((m) => m.id).sort().join(",");

      const existing = validatedItems.find(
        (vi) =>
          vi.itemId === item.id &&
          vi.variationId === variation.id &&
          (vi.modifiers?.map((m) => m.id).sort().join(",") || "") === modSignature
      );

      if (existing) {
        const mergedQty = existing.quantity + entry.quantity;
        if (mergedQty > 99) {
          throw new Error("Invalid quantity specified.");
        }
        existing.quantity = mergedQty;
        existing.totalPriceAmount = existing.unitPriceAmount * mergedQty;
      } else {
        validatedItems.push({
          itemId: item.id,
          variationId: variation.id,
          name: item.name,
          variationName: variation.name,
          quantity: entry.quantity,
          basePriceAmount: variation.priceAmount,
          unitPriceAmount: unitPriceCents,
          totalPriceAmount: lineTotalCents,
          modifiers: validatedModifiers.length > 0 ? validatedModifiers : undefined,
        });
      }

      subtotalCents += lineTotalCents;
    }

    return {
      items: validatedItems,
      subtotalAmount: subtotalCents,
      totalAmount: subtotalCents, // Tax calculated by Square if configured, or included in item price
      currency: "USD",
    };
  },

  /**
   * Creates a Square Order and associated hosted Payment Link.
   * Includes customer pickup fulfillment details and modifiers directly in the Square order.
   */
  async createPaymentLink(
    payload: {
      cart: ValidatedCart;
      customer: CustomerDetails;
      idempotencyKey: string;
      redirectUrl: string;
    },
    config: SquareConfig
  ): Promise<{ checkoutUrl: string; orderId: string; referenceId: string }> {
    const referenceId = `FT-${Date.now().toString(36).toUpperCase()}`;

    const lineItems = payload.cart.items.map((item) => {
      const hasMods = Boolean(item.modifiers && item.modifiers.length > 0);
      const baseAmount = hasMods && item.basePriceAmount !== undefined ? item.basePriceAmount : item.unitPriceAmount;

      const lineItem: Record<string, unknown> = {
        name: item.name,
        variation_name: item.variationName !== "Regular" ? item.variationName : undefined,
        catalog_object_id: item.variationId.startsWith("var-") || item.variationId === "default" ? undefined : item.variationId,
        quantity: item.quantity.toString(),
        base_price_money: {
          amount: baseAmount,
          currency: "USD",
        },
      };

      if (hasMods && item.modifiers) {
        lineItem.modifiers = item.modifiers.map((m) => {
          const isCatalogId = Boolean(
            m.id &&
            !m.id.startsWith("spice-") &&
            !m.id.startsWith("mod-") &&
            !m.id.startsWith("demo-")
          );
          return {
            catalog_object_id: isCatalogId ? m.id : undefined,
            name: m.name,
            base_price_money: {
              amount: m.priceAmount || 0,
              currency: "USD",
            },
          };
        });
        lineItem.note = "Customizations: " + item.modifiers.map((m) => m.name).join(", ");
      }

      return lineItem;
    });

    const orderBody = {
      location_id: config.locationId,
      reference_id: referenceId,
      line_items: lineItems,
      fulfillments: [
        {
          type: "PICKUP",
          state: "PROPOSED",
          pickup_details: {
            recipient: {
              display_name: payload.customer.fullName,
              email_address: payload.customer.email,
              phone_number: payload.customer.phone,
            },
            note: payload.customer.notes || undefined,
          },
        },
      ],
    };

    const checkoutBody = {
      idempotency_key: payload.idempotencyKey,
      order: orderBody,
      checkout_options: {
        redirect_url: payload.redirectUrl,
        ask_for_shipping_address: false,
        merchant_support_email: siteConfig.email,
      },
      pre_populated_data: {
        buyer_email: payload.customer.email,
        buyer_phone_number: payload.customer.phone,
      },
      payment_note: `Finesse Touch Catering Order ${referenceId}`,
    };

    const response = await squareRequest<SquareCreatePaymentLinkResponse>(
      "/online-checkout/payment-links",
      { method: "POST", body: checkoutBody },
      config
    );

    const link = response.payment_link;
    if (!link) {
      throw new Error("Square failed to return a payment link.");
    }

    const checkoutUrl = link.url || link.checkout_page_url;
    if (!checkoutUrl) {
      throw new Error("Payment link URL missing from Square response.");
    }

    return {
      checkoutUrl,
      orderId: link.order_id,
      referenceId,
    };
  },

  /**
   * Creates a native Square Order with line items, server-calculated totals, and pickup details.
   */
  async createOrder(
    payload: {
      cart: ValidatedCart;
      customer: CustomerDetails;
      idempotencyKey: string;
      referenceId?: string;
    },
    config: SquareConfig
  ): Promise<SquareOrderResponse> {
    const referenceId = payload.referenceId || `FT-${Date.now().toString(36).toUpperCase()}`;

    const lineItems = payload.cart.items.map((item) => {
      const hasMods = Boolean(item.modifiers && item.modifiers.length > 0);
      const baseAmount = hasMods && item.basePriceAmount !== undefined ? item.basePriceAmount : item.unitPriceAmount;

      const lineItem: Record<string, unknown> = {
        name: item.name,
        variation_name: item.variationName !== "Regular" ? item.variationName : undefined,
        catalog_object_id: item.variationId.startsWith("var-") || item.variationId === "default" ? undefined : item.variationId,
        quantity: item.quantity.toString(),
        base_price_money: {
          amount: baseAmount,
          currency: "USD",
        },
      };

      if (hasMods && item.modifiers) {
        lineItem.modifiers = item.modifiers.map((m) => {
          const isCatalogId = Boolean(
            m.id &&
            !m.id.startsWith("spice-") &&
            !m.id.startsWith("mod-") &&
            !m.id.startsWith("demo-")
          );
          return {
            catalog_object_id: isCatalogId ? m.id : undefined,
            name: m.name,
            base_price_money: {
              amount: m.priceAmount || 0,
              currency: "USD",
            },
          };
        });
        lineItem.note = "Customizations: " + item.modifiers.map((m) => m.name).join(", ");
      }

      return lineItem;
    });

    const orderBody = {
      location_id: config.locationId,
      reference_id: referenceId,
      line_items: lineItems,
      fulfillments: [
        {
          type: "PICKUP",
          state: "PROPOSED",
          pickup_details: {
            recipient: {
              display_name: payload.customer.fullName,
              email_address: payload.customer.email,
              phone_number: payload.customer.phone,
            },
            note: [
              payload.customer.notes?.trim(),
              ...payload.cart.items
                .filter((i) => i.modifiers && i.modifiers.length > 0)
                .map((i) => `${i.quantity}x ${i.name}: ${i.modifiers!.map((m) => m.name).join(", ")}`),
            ]
              .filter(Boolean)
              .join(" | ") || undefined,
            schedule_type: "ASAP",
          },
        },
      ],
    };

    return squareRequest<SquareOrderResponse>(
      "/orders",
      {
        method: "POST",
        body: {
          idempotency_key: payload.idempotencyKey,
          order: orderBody,
        },
      },
      config
    );
  },

  /**
   * Processes a payment token directly using the Square Payments API.
   * Associates the payment with the specified Square Order.
   */
  async createPayment(
    payload: {
      sourceId: string;
      orderId: string;
      amount: number; // in cents
      currency?: string;
      customer: CustomerDetails;
      idempotencyKey: string;
      referenceId?: string;
    },
    config: SquareConfig
  ): Promise<SquarePaymentResponse> {
    const paymentBody = {
      idempotency_key: payload.idempotencyKey,
      source_id: payload.sourceId,
      amount_money: {
        amount: payload.amount,
        currency: payload.currency || "USD",
      },
      order_id: payload.orderId,
      location_id: config.locationId,
      buyer_email_address: payload.customer.email,
      note: `Finesse Touch Catering Order ${payload.referenceId || payload.orderId}`,
    };

    return squareRequest<SquarePaymentResponse>(
      "/payments",
      {
        method: "POST",
        body: paymentBody,
      },
      config
    );
  },

  /**
   * Retrieves an Order directly from Square Orders API.
   */
  async retrieveOrder(orderId: string, config: SquareConfig): Promise<SquareOrderResponse> {
    return squareRequest<SquareOrderResponse>(`/orders/${orderId}`, { method: "GET" }, config);
  },

  /**
   * Retrieves a Payment directly from Square Payments API.
   */
  async retrievePayment(paymentId: string, config: SquareConfig): Promise<SquarePaymentResponse> {
    return squareRequest<SquarePaymentResponse>(`/payments/${paymentId}`, { method: "GET" }, config);
  },

  /**
   * Authoritative Payment & Order Verification:
   * Validates that the Square order exists, matches store location, has tenders,
   * and that the payment is verified COMPLETED by Square Payments API.
   */
  async verifyOrderPayment(
    orderId: string,
    config: SquareConfig
  ): Promise<VerifiedOrderDetails> {
    const orderRes = await this.retrieveOrder(orderId, config);
    const order = orderRes.order;

    if (!order) {
      throw new Error("Order not found in Square.");
    }

    if (order.location_id !== config.locationId) {
      throw new Error("Order location does not match restaurant storefront.");
    }

    let paymentStatus: VerifiedOrderDetails["paymentStatus"] = "PENDING";
    let completedPaymentId: string | undefined;

    if (order.state === "CANCELED") {
      paymentStatus = "FAILED";
    } else if (order.tenders && order.tenders.length > 0) {
      for (const tender of order.tenders) {
        if (tender.payment_id) {
          try {
            const payRes = await this.retrievePayment(tender.payment_id, config);
            const pay = payRes.payment;
            if (pay) {
              const matchesOrder = !pay.order_id || pay.order_id === order.id;
              const matchesCurrency =
                pay.amount_money?.currency &&
                order.total_money?.currency &&
                pay.amount_money.currency === order.total_money.currency;
              const matchesExactAmount =
                pay.amount_money &&
                order.total_money &&
                toAmountCents(pay.amount_money.amount) === toAmountCents(order.total_money.amount);

              const isValidPayment = matchesOrder && matchesCurrency && matchesExactAmount;

              if (pay.status === "COMPLETED" && isValidPayment) {
                paymentStatus = "COMPLETED";
                completedPaymentId = tender.payment_id;
                break;
              } else if (pay.status === "APPROVED") {
                // Square: APPROVED represents authorized but not yet captured.
                // Must NOT be treated as COMPLETED before capture.
                paymentStatus = "PENDING";
              } else if (pay.status === "FAILED" || pay.status === "CANCELED" || !isValidPayment) {
                paymentStatus = "FAILED";
              }
            }
          } catch {
            // Keep inspecting remaining tenders if any
          }
        }
      }
    }

    // In Square, orders marked state "COMPLETED" without separate individual tenders
    // represent captured transactions. If tenders are present with uncaptured payment,
    // paymentStatus remains PENDING until captured.
    const hasIndividualTenders = Boolean(order.tenders && order.tenders.length > 0);
    if (order.state === "COMPLETED" && paymentStatus === "PENDING" && !hasIndividualTenders) {
      paymentStatus = "COMPLETED";
    }

    const recipient = order.fulfillments?.[0]?.pickup_details?.recipient;
    const notes = order.fulfillments?.[0]?.pickup_details?.note;

    const items: VerifiedOrderItem[] = (order.line_items || []).map((li) => {
      const qty = parseInt(li.quantity, 10) || 1;
      const baseUnit = toAmountCents(li.base_price_money?.amount);
      const total = toAmountCents(li.total_money?.amount) || baseUnit * qty;
      const effectiveUnit = Math.round(total / qty) || baseUnit;
      const modNames = (li.modifiers || []).map((m) => m.name).filter(Boolean).join(", ");
      const varParts = [
        li.variation_name && li.variation_name !== "Regular" ? li.variation_name : undefined,
        modNames || undefined,
      ].filter(Boolean);

      return {
        name: li.name || "Item",
        variationName: varParts.length > 0 ? varParts.join(" · ") : undefined,
        quantity: qty,
        unitPriceAmount: effectiveUnit,
        totalPriceAmount: total,
      };
    });

    const totalCents = toAmountCents(order.total_money?.amount);

    return {
      orderId: order.id,
      referenceId: order.reference_id || order.id,
      state: order.state,
      paymentStatus,
      paymentId: completedPaymentId,
      customer: {
        fullName: recipient?.display_name || "Guest Customer",
        email: recipient?.email_address || "",
        phone: recipient?.phone_number || "",
        notes: notes || undefined,
      },
      items,
      subtotalAmount: totalCents,
      totalAmount: totalCents,
      currency: order.total_money?.currency || "USD",
      pickupLocation: siteConfig.location,
      createdAt: order.created_at || new Date().toISOString(),
    };
  },
};

// ---------------------------------------------------------------------------
// Square Webhook Signature Verification & Deduplication
// ---------------------------------------------------------------------------

const MAX_PROCESSED_WEBHOOK_EVENTS = 1000;
const processedWebhookEventIds = new Set<string>();

export function isDuplicateWebhookEvent(eventId: string | undefined | null): boolean {
  if (!eventId || typeof eventId !== "string") return false;
  if (processedWebhookEventIds.has(eventId)) {
    return true;
  }
  if (processedWebhookEventIds.size >= MAX_PROCESSED_WEBHOOK_EVENTS) {
    const oldest = processedWebhookEventIds.values().next().value;
    if (oldest) processedWebhookEventIds.delete(oldest);
  }
  processedWebhookEventIds.add(eventId);
  return false;
}

export function resetProcessedWebhookEvents(): void {
  processedWebhookEventIds.clear();
}

export function verifySquareWebhookSignature({
  rawBody,
  signatureHeader,
  signatureKey,
  notificationUrl,
}: {
  rawBody: string;
  signatureHeader: string;
  signatureKey: string;
  notificationUrl: string;
}): boolean {
  if (!rawBody || !signatureHeader || !signatureKey || !notificationUrl) {
    return false;
  }

  try {
    const payload = notificationUrl + rawBody;
    const hmac = crypto.createHmac("sha256", signatureKey);
    hmac.update(payload, "utf8");
    const computedSignature = hmac.digest("base64");

    return crypto.timingSafeEqual(
      Buffer.from(signatureHeader),
      Buffer.from(computedSignature)
    );
  } catch {
    return false;
  }
}
