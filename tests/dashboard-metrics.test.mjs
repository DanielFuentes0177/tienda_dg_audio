import test from "node:test";
import assert from "node:assert/strict";
import { buildHours, buildSeries, buildSpans, daysBetween, mxParts, parseRange } from "../src/lib/dashboard/metrics.ts";

const ev = (iso, label = "x") => ({ at: new Date(iso), ...mxParts(new Date(iso)), label });

test("el día se calcula en hora de México", () => {
  assert.deepEqual(mxParts(new Date("2026-12-14T03:00:00Z")), { day: "2026-12-13", hour: 21 });
});

test("los periodos son contiguos, sin huecos ni traslapes", () => {
  for (const r of ["7d", "30d", "13s", "12m"]) {
    const { current, previous } = buildSpans(r, "2026-12-13");
    assert.equal(current.length, previous.length);
    assert.equal(current.at(-1).end, "2026-12-13");
    for (let i = 1; i < current.length; i++) assert.equal(daysBetween(current[i - 1].end, current[i].start), 1);
    if (r !== "12m") assert.equal(daysBetween(previous.at(-1).end, current[0].start), 1);
  }
});

test("12 meses no mezcla el mismo mes de años distintos", () => {
  const s = buildSeries([ev("2025-12-05T18:00:00Z"), ev("2026-12-05T18:00:00Z")], "12m", "2026-12-13", new Date("2024-01-01"), new Date("2026-12-05"));
  assert.equal(s.buckets.at(-1).count, 1);
  assert.equal(s.buckets.at(-1).prev, 1);
  assert.equal(buildSpans("12m", "2026-12-13").previous.at(-1).end, "2025-12-13");
});

test("sin historial suficiente no inventa comparación", () => {
  const first = new Date("2026-11-22T18:00:00Z");
  const s = buildSeries([ev("2026-11-22T18:00:00Z")], "30d", "2026-12-13", first, first);
  assert.equal(s.prevTotal, null);
  assert.equal(s.total, 1);
  assert.equal(s.pace, "1 cada 22 días");
  assert.equal(s.buckets[0].measured, false);
  assert.equal(s.buckets.at(-1).measured, true);
});

test("mapa de horas ubica día y bloque", () => {
  const h = buildHours([ev("2026-12-08T18:30:00Z"), ev("2026-12-08T19:30:00Z")]); // martes 12:30 y 13:30
  assert.deepEqual(h.best, { day: "Martes", block: "12–15 h", count: 2 });
});

test("rango inválido cae al valor por defecto", () => {
  assert.equal(parseRange("toString"), "30d");
  assert.equal(parseRange(["7d"]), "30d");
  assert.equal(parseRange("7d"), "7d");
});
