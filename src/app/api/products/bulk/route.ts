import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";
import { SeoImportError, validateSeoCommitRows } from "@/lib/seo-import";

export const maxDuration = 60;

class SeoVersionConflict extends Error {
  constructor() {
    super("La ficha cambió desde la vista previa, o su UUID ya no existe. No se aplicó ningún cambio. Vuelve a importar el CSV para revisar el estado actual.");
  }
}

/**
 * Actualización SEO única y atómica: NUNCA upsert, create, ni datos fuera de
 * nombre/descripcion. Si algún UUID cambió después de la previsualización,
 * se revierte la transacción completa.
 */
export async function POST(req: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const body: unknown = await req.json();
    if (!body || typeof body !== "object" || Array.isArray(body) ||
        Object.keys(body).some((key) => key !== "products") ||
        !Object.prototype.hasOwnProperty.call(body, "products")) {
      throw new SeoImportError("Formato no permitido. Usa la vista previa SEO del panel para actualizar productos existentes.");
    }

    const rows = validateSeoCommitRows((body as { products: unknown }).products);

    await prisma.$transaction(async (tx) => {
      for (const row of rows) {
        const result = await tx.product.updateMany({
          where: {
            id: row.id,
            name: row.expectedName,
            description: row.expectedDescription,
          },
          data: {
            name: row.name,
            description: row.description,
          },
        });
        if (result.count !== 1) throw new SeoVersionConflict();
      }
    }, { maxWait: 10000, timeout: 55000 });

    revalidatePath("/tienda");
    for (const row of rows) revalidatePath(`/tienda/producto/${row.id}`);

    return NextResponse.json({
      success: true,
      count: rows.length,
      updatedFields: ["name", "description"],
    });
  } catch (error: unknown) {
    if (error instanceof SeoImportError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    if (error instanceof SeoVersionConflict) {
      return NextResponse.json({ error: error.message }, { status: 409 });
    }
    console.error("Error al actualizar SEO:", error);
    return NextResponse.json({
      error: "La actualización SEO no pudo completarse; comprueba el catálogo antes de reintentar.",
    }, { status: 500 });
  }
}
