import type { SquareConfig } from "@/types";

/**
 * Server-side Square Configuration Loader
 * 
 * Verifies that required Square credentials are set in server environment variables.
 * Enforces that Square private credentials are never accessed on the client.
 * Note: Square SDK and real API integrations will be implemented in subsequent phases.
 */
export function getSquareConfig(): SquareConfig {
  if (typeof window !== "undefined") {
    throw new Error("Square service credentials can only be accessed server-side.");
  }

  const applicationId = process.env.SQUARE_APPLICATION_ID;
  const accessToken = process.env.SQUARE_ACCESS_TOKEN;
  const locationId = process.env.SQUARE_LOCATION_ID;
  const environment = process.env.SQUARE_ENVIRONMENT === "production" ? "production" : "sandbox";

  if (!applicationId || !accessToken || !locationId) {
    throw new Error(
      "Square configuration is incomplete. Please ensure SQUARE_APPLICATION_ID, SQUARE_ACCESS_TOKEN, and SQUARE_LOCATION_ID are defined."
    );
  }

  return {
    applicationId,
    accessToken,
    locationId,
    environment,
  };
}

/**
 * Server-side Square Service Stubs
 * (To be implemented in future phases)
 */
export const SquareService = {
  /**
   * Retrieves catalog items from Square Catalog API
   * Implementation deferred to Phase 3
   */
  async getCatalog(): Promise<never> {
    throw new Error("SquareService.getCatalog is not implemented in Phase 1.");
  },

  /**
   * Creates an order in Square Orders API
   * Implementation deferred to Phase 4
   */
  async createOrder(): Promise<never> {
    throw new Error("SquareService.createOrder is not implemented in Phase 1.");
  },
};
