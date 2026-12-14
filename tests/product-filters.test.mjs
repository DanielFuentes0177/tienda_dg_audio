import test from "node:test";
import assert from "node:assert/strict";
import { EMPTY_FILTERS, NONE, facet, filterProducts, filtersFromParams, filtersToQuery } from "../src/lib/products/filters.ts";
import { parseBulkVisibility, parseTextFields } from "../src/lib/products/input.ts";

const p = (id, o = {}) => ({ id, name: id, description: "", brand: null, model: null, category: null, subcategory: null, imageUrl: null, images: null, isActive: true, ...o });
const all = [
  p("Micrófono SM7B", { brand: "Shure", category: "Micrófonos", imageUrl: "/a.webp" }),
  p("Bocina", { brand: "JBL", category: "Audio", isActive: false }),
  p("Cable"),
];
const ids = (f, keep) => filterProducts(all, { ...EMPTY_FILTERS, ...f }, keep).map((x) => x.id);

test("busca sin acentos y con palabras en cualquier orden", () => {
  assert.deepEqual(ids({ q: "shure MICROFONO" }), ["Micrófono SM7B"]);
});

test("filtros combinados y sin valor", () => {
  assert.deepEqual(ids({ status: "ocultos" }), ["Bocina"]);
  assert.deepEqual(ids({ photo: "sin", status: "visibles" }), ["Cable"]);
  assert.deepEqual(ids({ brand: NONE }), ["Cable"]);
});

test("un producto recién fotografiado no desaparece de la lista", () => {
  assert.deepEqual(ids({ photo: "sin" }, new Set(["Micrófono SM7B"])).length, 3);
});

test("ordenar no altera la lista original", () => {
  ids({ sort: "nombre" });
  assert.equal(all[0].id, "Micrófono SM7B");
});

test("los conteos respetan los demás filtros", () => {
  assert.deepEqual(facet(all, { ...EMPTY_FILTERS, status: "visibles" }, "brand"), [
    { value: "Shure", label: "Shure", count: 1 }, { value: NONE, label: "Sin marca", count: 1 },
  ]);
});

test("ida y vuelta por la URL; valores inválidos se ignoran", () => {
  const f = { ...EMPTY_FILTERS, photo: "sin", category: "Conferencia / Salas de Juntas" };
  assert.deepEqual(filtersFromParams(Object.fromEntries(new URLSearchParams(filtersToQuery(f)))), f);
  assert.deepEqual(filtersFromParams({ foto: "x", estado: ["a"] }), EMPTY_FILTERS);
});

test("validación de la API", () => {
  assert.deepEqual(parseTextFields({ brand: "  Shure ", model: "", otro: 1 }), { brand: "Shure", model: null });
  assert.throws(() => parseTextFields({ brand: {} }), RangeError);
  assert.throws(() => parseTextFields({ brand: "x".repeat(200) }), RangeError);
  assert.equal(parseBulkVisibility({ ids: [], isActive: true }), null);
  assert.equal(parseBulkVisibility({ ids: [{ contains: "" }], isActive: true }), null);
  assert.equal(parseBulkVisibility({ ids: ["a"], isActive: "false" }), null);
  assert.equal(parseBulkVisibility(null), null);
  assert.deepEqual(parseBulkVisibility({ ids: ["a"], isActive: false }), { ids: ["a"], isActive: false });
});
