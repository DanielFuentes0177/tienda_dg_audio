/**
 * Importación SEO de fichas existentes.
 * Por diseño NO admite altas ni columnas distintas de id, name y description.
 * La escritura exige los valores anteriores para detectar cambios posteriores a la vista previa.
 */
export const MAX_SEO_IMPORT_ROWS = 100;

export type SeoRow = {
  id: string;
  name: string;
  description: string;
};

export type SeoCommitRow = SeoRow & {
  expectedName: string;
  expectedDescription: string;
};

export class SeoImportError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SeoImportError";
  }
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validateBaseRows(input: unknown, commit: boolean): Array<Record<string, unknown>> {
  if (!Array.isArray(input) || input.length < 1 || input.length > MAX_SEO_IMPORT_ROWS) {
    throw new SeoImportError(`Debes enviar entre 1 y ${MAX_SEO_IMPORT_ROWS} fichas SEO por operación.`);
  }

  const allowed = commit
    ? new Set(["id", "name", "description", "expectedName", "expectedDescription"])
    : new Set(["id", "name", "description"]);
  const seen = new Set<string>();

  return input.map((item, index) => {
    const line = index + 1;
    if (!isObject(item) || Object.keys(item).some((key) => !allowed.has(key))) {
      throw new SeoImportError(`Fila ${line}: contiene campos no permitidos. Solo se acepta SEO de fichas existentes.`);
    }

    const id = typeof item.id === "string" ? item.id.trim().toLowerCase() : "";
    const name = typeof item.name === "string" ? item.name.trim() : "";
    const description = typeof item.description === "string" ? item.description.trim() : "";

    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(id)) {
      throw new SeoImportError(`Fila ${line}: UUID de producto inválido o ausente.`);
    }
    if (seen.has(id)) {
      throw new SeoImportError(`Fila ${line}: UUID duplicado (${id}).`);
    }
    seen.add(id);

    if (!name || name.toLowerCase() === "sin nombre" || name.length > 191) {
      throw new SeoImportError(`Fila ${line}: título vacío, genérico o mayor a 191 caracteres.`);
    }
    if (!description || new TextEncoder().encode(description).length > 50000) {
      throw new SeoImportError(`Fila ${line}: descripción vacía o demasiado extensa.`);
    }

    if (commit && (typeof item.expectedName !== "string" || typeof item.expectedDescription !== "string")) {
      throw new SeoImportError(`Fila ${line}: falta la versión anterior; debes volver a generar la vista previa.`);
    }

    return commit
      ? { id, name, description, expectedName: item.expectedName, expectedDescription: item.expectedDescription }
      : { id, name, description };
  });
}

export function validateSeoPreviewRows(input: unknown): SeoRow[] {
  return validateBaseRows(input, false) as SeoRow[];
}

export function validateSeoCommitRows(input: unknown): SeoCommitRow[] {
  return validateBaseRows(input, true) as SeoCommitRow[];
}
