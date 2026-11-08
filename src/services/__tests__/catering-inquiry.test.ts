/**
 * Tests for Catering Inquiry API Route & Validation
 */

import { POST } from "@/app/api/catering-inquiry/route";

describe("Catering Inquiry API", () => {
  it("rejects request when full name is missing", async () => {
    const request = new Request("http://localhost:3000/api/catering-inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "test@example.com",
        phone: "469-555-0199",
        eventDate: "2026-12-15",
        guestCount: "50-100",
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain("full name");
  });

  it("rejects request when email is invalid", async () => {
    const request = new Request("http://localhost:3000/api/catering-inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Jane Doe",
        email: "not-an-email",
        phone: "469-555-0199",
        eventDate: "2026-12-15",
        guestCount: "50-100",
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain("valid email");
  });

  it("rejects request when phone number is too short", async () => {
    const request = new Request("http://localhost:3000/api/catering-inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Jane Doe",
        email: "jane@example.com",
        phone: "123",
        eventDate: "2026-12-15",
        guestCount: "50-100",
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain("valid phone number");
  });

  it("rejects request when event date is missing", async () => {
    const request = new Request("http://localhost:3000/api/catering-inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Jane Doe",
        email: "jane@example.com",
        phone: "469-555-0199",
        guestCount: "50-100",
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain("event date");
  });

  it("rejects request when guest count is missing", async () => {
    const request = new Request("http://localhost:3000/api/catering-inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Jane Doe",
        email: "jane@example.com",
        phone: "469-555-0199",
        eventDate: "2026-12-15",
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain("guest count");
  });

  it("successfully processes valid catering inquiry", async () => {
    const request = new Request("http://localhost:3000/api/catering-inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Adebayo Olawale",
        email: "adebayo@example.com",
        phone: "(469) 733-7701",
        eventDate: "2026-12-25",
        guestCount: "100–200",
        occasion: "Wedding & Engagement",
        serviceStyle: "Full Buffet with Chafing Dishes",
        venueLocation: "Plano Event Center, TX",
        budgetRange: "$30 to $50 per guest",
        menuPreferences: ["Party Jollof Rice", "Traditional Egusi Soup", "Peppered Turkey Flats"],
        dietaryRestrictions: "No shellfish",
        notes: "We would like setup 1 hour prior to guest arrival.",
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.message).toContain("received successfully");
  });

  describe("Formspree Integration", () => {
    const originalEnv = process.env;

    beforeEach(() => {
      jest.resetModules();
      process.env = { ...originalEnv };
    });

    afterAll(() => {
      process.env = originalEnv;
    });

    it("returns null when no Formspree ID is set", async () => {
      delete process.env.FORMSPREE_FORM_ID;
      delete process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;
      delete process.env.FORMSPREE_URL;

      const { getFormspreeEndpoint } = await import("@/lib/formspree");
      expect(getFormspreeEndpoint()).toBeNull();
    });

    it("normalizes a raw Formspree ID to the full endpoint URL", async () => {
      process.env.FORMSPREE_FORM_ID = "xpwzbqra";

      const { getFormspreeEndpoint } = await import("@/lib/formspree");
      expect(getFormspreeEndpoint()).toBe("https://formspree.io/f/xpwzbqra");
    });

    it("accepts a full Formspree URL as-is", async () => {
      process.env.FORMSPREE_FORM_ID = "https://formspree.io/f/customform";

      const { getFormspreeEndpoint } = await import("@/lib/formspree");
      expect(getFormspreeEndpoint()).toBe("https://formspree.io/f/customform");
    });

    it("submits to Formspree and returns success when configured", async () => {
      process.env.FORMSPREE_FORM_ID = "xpwzbqra";

      const mockFetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ ok: true }),
      });
      global.fetch = mockFetch;

      const { submitToFormspree } = await import("@/lib/formspree");
      const result = await submitToFormspree({
        name: "Test Customer",
        email: "customer@example.com",
        phone: "469-555-0100",
        eventDate: "2026-12-30",
        guestCount: "50",
      });

      expect(result.success).toBe(true);
      expect(mockFetch).toHaveBeenCalledWith(
        "https://formspree.io/f/xpwzbqra",
        expect.objectContaining({
          method: "POST",
          headers: expect.objectContaining({
            "Content-Type": "application/json",
            Accept: "application/json",
          }),
        })
      );
    });
  });
});
