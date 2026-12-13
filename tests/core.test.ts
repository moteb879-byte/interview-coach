import test from "node:test";
import assert from "node:assert/strict";
import { bank, select } from "../lib/questions";
import { score, total, remaining } from "../lib/core";
import { parse, initial } from "../lib/storage";
import { translate } from "../lib/i18n";
test("unique bilingual bank and all pools", () => {
  for (const k of [0, 1]) {
    assert.equal(new Set(bank.map((q) => q.q[k])).size, 60);
    assert.ok(bank.every((v) => v.hint[k] && v.q[k]));
  }
  assert.equal(new Set(bank.map((q) => q.id)).size, 60);
  for (let t = 0; t < 5; t++)
    for (const l of [-1, 0, 1])
      for (const n of [5, 10]) {
        const s = select(t, l, n, () => 0.25);
        assert.equal(
          new Set(s.map((v) => v.id)).size,
          Math.min(n, l < 0 ? 12 : 6),
        );
        assert.ok(s.every((v) => v.track === t && (l < 0 || l === v.level)));
      }
  assert.deepEqual(select(9, 9, 5), []);
});
test("self rating", () => {
  const a = { ratings: [4, 3, 2, 3], left: 0, text: "Synthetic", audio: "" };
  assert.equal(score([total(a), null]), 75);
  assert.equal(score([null]), null);
  assert.equal(total({ ...a, text: " " }), null);
  assert.equal(total({ ...a, text: "", audio: "blob:test" }), 12);
  assert.equal(total({ ...a, ratings: [0, 0, 0, 0] }), 0);
  assert.equal(score([0, 16, null]), 50);
  assert.equal(total({ ...a, ratings: [-1, 3, 4, 2] }), null);
});
test("timer", () => {
  assert.equal(remaining(2000, 100, 600), 1500);
  assert.equal(remaining(2000, 100, 6000), 0);
});
test("storage", () => {
  for (const raw of [
    "{",
    "null",
    "{}",
    JSON.stringify({ ...initial, history: [{}] }),
  ])
    assert.equal(parse(raw), initial);
  const data = {
    ...initial,
    history: [{ date: 1, ids: ["G01"], totals: [0], skipped: 0 }],
  };
  assert.deepEqual(parse(JSON.stringify(data)), data);
});
test("switch", () => {
  assert.equal(translate(true)("أ", "A"), "A");
  assert.equal(translate(false)("أ", "A"), "أ");
});
test("ignore unexpected private fields and reject inconsistent session records", () => {
  const good = { date: 42, ids: ["G02"], totals: [12], skipped: 0 };
  const record = { ...good, text: "synthetic", audio: "blob:fake" };
  assert.deepEqual(
    parse(JSON.stringify({ ...initial, token: "fake", history: [record] })),
    { ...initial, history: [good] },
  );
  for (const bad of [
    { ...good, skipped: 1 },
    { ...good, totals: [17] },
    { ...good, ids: ["G02", "G02"], totals: [0, 1] },
    { ...good, ids: ["missing"] },
  ])
    assert.equal(
      parse(JSON.stringify({ ...initial, history: [bad] })),
      initial,
    );
});
