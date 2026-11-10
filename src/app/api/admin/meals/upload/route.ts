import { NextRequest, NextResponse } from "next/server";
import { verifyAdminAuth } from "@/lib/admin-auth";
import { put } from "@vercel/blob";
import { saveMealImageOverride, removeMealImageOverride } from "@/lib/meal-image-overrides";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!verifyAdminAuth(req)) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const token = process.env.BLOB_READ_WRITE_TOKEN;
    if (!token) {
      return NextResponse.json(
        { success: false, error: "Vercel Blob storage is not configured." },
        { status: 500 }
      );
    }

    const formData = await req.formData();
    const mealId = formData.get("mealId") as string;
    const file = formData.get("file") as File | null;
    const directUrl = formData.get("imageUrl") as string | null;

    if (!mealId) {
      return NextResponse.json({ success: false, error: "Missing mealId" }, { status: 400 });
    }

    // Direct URL support
    if (directUrl && directUrl.trim().startsWith("http")) {
      const trimmedUrl = directUrl.trim();
      await saveMealImageOverride(mealId, trimmedUrl);
      return NextResponse.json({ success: true, imageUrl: trimmedUrl });
    }

    if (!file) {
      return NextResponse.json({ success: false, error: "Missing file or imageUrl" }, { status: 400 });
    }

    // Validate image mime type
    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];
    if (!validTypes.includes(file.type)) {
      return NextResponse.json(
        { success: false, error: "Please upload a valid image file (JPG, PNG, WebP)" },
        { status: 400 }
      );
    }

    // Sanitize filename
    const cleanId = mealId.toLowerCase().replace(/[^a-z0-9_-]/g, "-");
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const filename = `meals/${cleanId}-${Date.now()}.${ext}`;

    const blob = await put(filename, file, {
      access: "public",
      token,
      contentType: file.type,
    });

    // Save override mapping
    await saveMealImageOverride(mealId, blob.url);

    return NextResponse.json({
      success: true,
      imageUrl: blob.url,
      mealId,
    });
  } catch (err: unknown) {
    console.error("[admin/meals/upload] Upload error:", err);
    const msg = err instanceof Error ? err.message : "Failed to upload image";
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!verifyAdminAuth(req)) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { mealId } = await req.json();
    if (!mealId) {
      return NextResponse.json({ success: false, error: "Missing mealId" }, { status: 400 });
    }

    await removeMealImageOverride(mealId);
    return NextResponse.json({ success: true, mealId });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to remove override";
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
