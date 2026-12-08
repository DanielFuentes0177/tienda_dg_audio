import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";
import { SeoImportError, validateSeoPreviewRows } from "@/lib/seo-import";

/**
 * Previsualización SEO: solo compara nombre y descripción de productos existentes.
 * Nunca crea productos ni interpreta stock, marca, categoría, imágenes o publicación.
 */
export async function POST(req: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const items = validateSeoPreviewRows(await req.json());
    const existing = await prisma.product.findMany({
      where: { id: { in: items.map((item) => item.id) } },
      select: { id: true, name: true, description: true },
    });
    const byId = new Map(existing.map((product) => [product.id, product]));

    const missing = items.filter((item) => !byId.has(item.id));
    if (missing.length > 0) {
      return NextResponse.json({
        error: `Importación cancelada: ${missing.length} UUID no existen en la tienda. No está permitido crear productos desde este CSV.`,
        missingIds: missing.map((item) => item.id),
      }, { status: 409 });
    }

    const modifiedProducts = items.flatMap((item) => {
      const current = byId.get(item.id)!;
      if (item.name === current.name && item.description === current.description) return [];
      return [{
        ...item,
        expectedName: current.name,
        expectedDescription: current.description,
      }];
    });

    return NextResponse.json({
      success: true,
      newProducts: [],
      modifiedProducts,
      unmodifiedCount: items.length - modifiedProducts.length,
      imageConflictsCount: 0,
      allowedFields: ["Nombre_Producto", "Descripcion_Comercial"],
    });
  } catch (error: unknown) {
    if (error instanceof SeoImportError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    console.error("Error al previsualizar SEO:", error);
    return NextResponse.json({ error: "No fue posible validar el CSV SEO." }, { status: 500 });
  }
}
