import test from "node:test";
import assert from "node:assert/strict";
import {
  MAX_SEO_IMPORT_ROWS,
  validateSeoPreviewRows,
  validateSeoCommitRows,
} from "../src/lib/seo-import.ts";

const id = "123e4567-e89b-42d3-a456-426614174000";
const id2 = "123e4567-e89b-42d3-a456-426614174001";
const row = { id, name: "BIAMP Desono — altavoz", description: "Descripción comercial aprobada." };

test("solo valida UUID, nombre y descripción", () => {
  assert.deepEqual(validateSeoPreviewRows([row]), [row]);
  assert.equal(validateSeoPreviewRows([{ ...row, name: "X".repeat(191) }])[0].name.length, 191);
});

test("no acepta altas sin UUID ni registros inválidos", () => {
  assert.throws(() => validateSeoPreviewRows([{ name: "Producto", description: "texto" }]), /UUID/);
  assert.throws(() => validateSeoPreviewRows([{ ...row, id: "modelo" }]), /UUID/);
  assert.throws(() => validateSeoPreviewRows([{ ...row, name: "Sin Nombre" }]), /título/);
  assert.throws(() => validateSeoPreviewRows([{ ...row, description: "" }]), /descripción/);
  assert.throws(() => validateSeoPreviewRows([{ ...row, name: "X".repeat(192) }]), /191/);
});

test("rechaza stock, categoría, imágenes, modelo y publicación en el servidor", () => {
  for (const [key, value] of [
    ["stock", 0],
    ["category", null],
    ["model", "Q"],
    ["imageUrl", ""],
    ["images", []],
    ["isActive", false],
    ["brand", "BIAMP"],
  ]) {
    assert.throws(() => validateSeoPreviewRows([{ ...row, [key]: value }]), /campos no permitidos/);
  }
});

test("no permite UUID duplicados, aun cambiando mayúsculas", () => {
  assert.throws(() => validateSeoPreviewRows([row, { ...row, id: id.toUpperCase() }]), /duplicado/);
});

test("máximo 100 fichas por operación", () => {
  const makeRow = (number) => ({
    ...row,
    id: `123e4567-e89b-42d3-a456-${String(number).padStart(12, "0")}`,
  });
  assert.equal(validateSeoPreviewRows(Array.from({ length: MAX_SEO_IMPORT_ROWS }, (_, i) => makeRow(i))).length, MAX_SEO_IMPORT_ROWS);
  assert.throws(() => validateSeoPreviewRows(Array.from({ length: MAX_SEO_IMPORT_ROWS + 1 }, (_, i) => makeRow(i))), /entre 1 y 100/);
});

test("la confirmación exige los textos originales de la vista previa", () => {
  assert.throws(() => validateSeoCommitRows([row]), /versión anterior/);
  const recovered = {
    ...row,
    expectedName: "Sin Nombre",
    expectedDescription: "",
  };
  assert.deepEqual(validateSeoCommitRows([recovered]), [recovered]);
  assert.throws(() => validateSeoCommitRows([{ ...recovered, stock: 0 }]), /campos no permitidos/);
});

test("confirma múltiples UUID únicos existentes en el mismo lote", () => {
  const rows = [
    { ...row, expectedName: "Antes", expectedDescription: "Antes desc" },
    { ...row, id: id2, name: "GENELEC monitor", expectedName: "Previo", expectedDescription: "Previo desc" },
  ];
  assert.equal(validateSeoCommitRows(rows).length, 2);
});
