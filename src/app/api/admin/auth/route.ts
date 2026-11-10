import { NextRequest, NextResponse } from "next/server";
import { getAdminPin } from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  try {
    const { pin } = await req.json();
    const expected = getAdminPin();

    if (!pin || String(pin).trim() !== expected) {
      return NextResponse.json({ success: false, error: "Incorrect PIN" }, { status: 401 });
    }

    const response = NextResponse.json({ success: true, message: "Authorized" });
    response.cookies.set("finesse_admin_pin", expected, {
      httpOnly: false, // Accessible in client JS for easy state
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });
    return response;
  } catch (err) {
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }
}
