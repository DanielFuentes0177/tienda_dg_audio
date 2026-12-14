/** Validación de los datos de producto que llegan a la API. */
const TEXT_FIELDS = ["category", "subcategory", "brand", "model"] as const;
const MAX_TEXT = 191; // VARCHAR por defecto de Prisma en MySQL

type TextFields = Partial<Record<(typeof TEXT_FIELDS)[number], string | null>>;

/** Solo devuelve los campos presentes; vacío se guarda como null. Lanza si el tipo o el largo no son válidos. */
export const parseTextFields = (body: Record<string, unknown>): TextFields => {
  const out: TextFields = {};
  for (const key of TEXT_FIELDS) {
    const value = body[key];
    if (value === undefined) continue;
    if (value !== null && typeof value !== "string") throw new RangeError(`Campo inválido: ${key}`);
    const text = value?.trim() ?? "";
    if (text.length > MAX_TEXT) throw new RangeError(`El campo ${key} es demasiado largo`);
    out[key] = text || null;
  }
  return out;
};

const MAX_IDS = 5000;

export const parseBulkVisibility = (body: unknown): { ids: string[]; isActive: boolean } | null => {
  const { ids, isActive } = (body ?? {}) as { ids?: unknown; isActive?: unknown };
  if (typeof isActive !== "boolean" || !Array.isArray(ids) || ids.length === 0 || ids.length > MAX_IDS) return null;
  return ids.every((id) => typeof id === "string" && id.length > 0 && id.length <= MAX_TEXT) ? { ids, isActive } : null;
};
