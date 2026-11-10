import { NextRequest } from "next/server";

export const DEFAULT_ADMIN_PIN = "finesse2026";

export function getAdminPin(): string {
  return process.env.ADMIN_PIN?.trim() || DEFAULT_ADMIN_PIN;
}

export function verifyAdminAuth(req: NextRequest): boolean {
  const expectedPin = getAdminPin();
  const headerPin = req.headers.get("x-admin-pin");
  if (headerPin && headerPin === expectedPin) {
    return true;
  }

  const cookiePin = req.cookies.get("finesse_admin_pin")?.value;
  if (cookiePin && cookiePin === expectedPin) {
    return true;
  }

  const authHeader = req.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.replace("Bearer ", "").trim();
    if (token === expectedPin) {
      return true;
    }
  }

  return false;
}
