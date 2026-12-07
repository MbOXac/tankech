import { NextRequest, NextResponse } from "next/server";
import { getAdminDb, verifyAdminRequest } from "@/lib/firebaseAdmin";
import {
  normalizeProjectGallery,
  normalizeProjectMaterials,
  sanitizeProjectImageUrl,
  sanitizeSlug,
} from "@/lib/projectSanitizers";
import { revalidatePath } from "next/cache";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authResult = await verifyAdminRequest(request);
  if ("error" in authResult) {
    return NextResponse.json(
      { error: authResult.error },
      { status: authResult.status }
    );
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json(
      { error: "Firestore n'est pas configuré." },
      { status: 503 }
    );
  }

  const { id } = await params;

  try {
    const body = (await request.json()) as {
      title?: string;
      category?: string;
      categorySlug?: string;
      location?: string;
      description?: string;
      afterImage?: string;
      beforeImage?: string;
      featured?: boolean;
      surface?: string;
      duration?: string;
      year?: string;
      materials?: unknown;
      gallery?: unknown;
    };

    const updates: Record<string, unknown> = {};

    if (typeof body.title === "string") {
      const clean = body.title.trim().slice(0, 150);
      if (!clean) {
        return NextResponse.json(
          { error: "Le titre ne peut pas être vide." },
          { status: 400 }
        );
      }
      updates.title = clean;
    }

    if (typeof body.category === "string") {
      const clean = body.category.trim().slice(0, 100);
      if (clean) updates.category = clean;
    }

    if (typeof body.categorySlug === "string") {
      updates.categorySlug = sanitizeSlug(body.categorySlug, "renovation");
    }

    if (typeof body.location === "string") {
      const clean = body.location.trim().slice(0, 150);
      if (!clean) {
        return NextResponse.json(
          { error: "La localisation ne peut pas être vide." },
          { status: 400 }
        );
      }
      updates.location = clean;
    }

    if (typeof body.description === "string") {
      updates.description = body.description.trim().slice(0, 2000);
    }

    if (typeof body.afterImage === "string") {
      updates.afterImage = sanitizeProjectImageUrl(
        body.afterImage,
        "/og-image.jpg"
      );
    }

    if (typeof body.beforeImage === "string") {
      updates.beforeImage = sanitizeProjectImageUrl(body.beforeImage, "");
    }

    if (typeof body.featured === "boolean") {
      updates.featured = body.featured;
    }

    if (typeof body.surface === "string") {
      updates.surface = body.surface.trim().slice(0, 60);
    }

    if (typeof body.duration === "string") {
      updates.duration = body.duration.trim().slice(0, 60);
    }

    if (typeof body.year === "string") {
      updates.year = body.year.trim().slice(0, 20);
    }

    if (body.materials !== undefined) {
      updates.materials = normalizeProjectMaterials(body.materials);
    }

    if (body.gallery !== undefined) {
      updates.gallery = normalizeProjectGallery(body.gallery);
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ ok: true });
    }

    await db.collection("projects").doc(id).update(updates);

    revalidatePath("/");
    revalidatePath(`/projets/${id}`);
    revalidatePath("/services");
    if (typeof updates.categorySlug === "string") {
      revalidatePath(`/services/${updates.categorySlug}`);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[PATCH /api/admin/projects/[id]]", err);
    return NextResponse.json(
      { error: "Impossible de mettre à jour le projet." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authResult = await verifyAdminRequest(request);
  if ("error" in authResult) {
    return NextResponse.json(
      { error: authResult.error },
      { status: authResult.status }
    );
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json(
      { error: "Firestore n'est pas configuré." },
      { status: 503 }
    );
  }

  const { id } = await params;

  try {
    await db.collection("projects").doc(id).delete();
    revalidatePath("/");
    revalidatePath(`/projets/${id}`);
    revalidatePath("/services");
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[DELETE /api/admin/projects/[id]]", err);
    return NextResponse.json(
      { error: "Impossible de supprimer le projet." },
      { status: 500 }
    );
  }
}
