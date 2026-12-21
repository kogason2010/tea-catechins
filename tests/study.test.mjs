import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
function study(expression) {
  // Read the same data and functions as the page without running DOM setup.
  const context = { document: { addEventListener() {} } };
  return runInNewContext(read("../study.js") + "\n" + expression, context);
}

test("L583A keeps censored results out of the comparison and separates leaf and standard units", () => {
  const { targets, difference } = study("({ targets, difference })");
  assert.equal(targets.length, 11);
  assert.equal(new Set(targets.map(t => t.id)).size, 11);
  for (const t of targets) {
    const [lo, hi] = t.range.split("–").map(Number);
    assert.ok(lo > 0 && hi > lo);
    assert.equal(t.leaf.length, 2);
    t.leaf.forEach((v, i) => assert.equal(v === null, t.rsd[i] === null));
  }
  const egcg = targets.find(t => t.id === "EGCG");
  assert.deepEqual([...egcg.leaf], [7.70, 8.83]);
  assert.match(difference(egcg.leaf), /Benifuuki.*1\.13/);
  assert.match(difference([3.69, 3.21]), /Yabukita.*0\.48/);
  assert.match(difference([null, 1.39]), /unavailable/);
  assert.match(difference([null, null]), /below/);
});

test("Table 3 records EGCG separately and the blend preserves units, endpoints and missing values", () => {
  const { targets, blendMass } = study("({ targets, blendMass })");
  const egcg = targets.find(t => t.id === "EGCG");
  assert.equal(egcg.r2, "0.9993");
  assert.equal(targets.find(t => t.id === "EGCG3″Me").r2, "0.9998");
  assert.equal(blendMass(egcg, 0).total, 7.70);
  assert.equal(blendMass(egcg, 100).total, 8.83);
  assert.equal(blendMass(egcg, 50).total.toFixed(3), "8.265");
  assert.equal(blendMass(targets.find(t => t.id === "CG"), 50), null);
  assert.equal(blendMass(egcg, 101), null);
  assert.equal(blendMass(egcg, NaN), null);
});

test("The animated method uses the published setpoints and linearly interpolates the ramp", () => {
  const programAt = runInNewContext(read("../program.js") + "\nprogramAt");
  let program;
  // Capture the exact options passed by the study before its UI is mounted.
  const finish = new Error("captured program");
  const env = {
    document: { addEventListener(name, callback) { if (name === "DOMContentLoaded") callback(); } },
    programChart(config) { program = config; throw finish; }
  };
  assert.throws(() => runInNewContext(read("../study.js"), env), e => e === finish);
  const at = t => programAt(program.times, program.levels, t);
  assert.equal(at(0), 20);
  assert.equal(at(11.25), 27.5);
  assert.equal(at(20), 35);
  assert.equal(at(20.01), 70);
  assert.equal(at(25), 70);
  assert.equal(at(25.01), 20);
  assert.equal(at(30), 20);
  assert.match(program.readout(30, at(30)), /24\.00 mL/);
});

test("The study has five chapters and every runtime asset lives in this repository", () => {
  const html = read("../index.html");
  assert.equal((html.match(/<section data-label=/g) || []).length, 5);
  const assets = [...html.matchAll(/<(?:script|img|link (?!rel="canonical"))[^>]*?(?:src|href)="([^"]+)"/g)];
  assert.ok(assets.length >= 6);
  for (const [, src] of assets) {
    assert.doesNotMatch(src, /^(?:https?:|\/|\.\.)/);
    assert.ok(read("../" + src).length);
  }
});
