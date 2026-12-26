// node --experimental-strip-types scripts/test-gallery.mjs
import assert from "node:assert/strict";
import { accessSync } from "node:fs";
import { approach, settle, ease } from "../components/galleryMath.ts";
import { damp, scrollMotion } from "../components/motion.ts";
import { exhibits } from "../lib/exhibits.ts";

assert.equal(ease(.3, .7, .2), 0);
assert.ok(Math.abs(ease(.3, .7, .5) - .5) < 1e-8);
assert.equal(ease(.3, .7, .9), 1);
assert.equal(settle(0, .4, 0), 0);
assert.equal(settle(0, .6, 0), 1);
assert.equal(settle(2, 2.2, .004), 3);
assert.equal(settle(0, -.92, -.01), -1);

for (const [w, h, mid, width, height] of [[720, 436, 398, 1440, 900], [308, 358, 370, 390, 844]]) {
  let prior = 1;
  for (let i = 0; i <= 100; i++) {
    const { scale, shift, top, side, bottom } = approach(i / 100, w, h, mid, width, height);
    assert.ok(scale >= prior);
    assert.equal(side, Math.max(0, (width - w * scale) / 2));
    assert.equal(top, Math.max(0, mid + shift - h * scale / 2));
    if (i >= 84) assert.equal(top + side + bottom, 0);
    prior = scale;
  }
}

const english = exhibits(false);
assert.equal(new Set(english.map(work => work.href)).size, 3);
exhibits(true).forEach((work, i) => {
  assert.equal(work.href, english[i].href);
  assert.notEqual(work.description, english[i].description);
  assert.ok(work.studies.length >= 2);
  for (const src of [work.cover, ...work.studies.map(([src]) => src)]) {
    accessSync(new URL("../public" + src, import.meta.url));
  }
});

for (const hz of [60, 90, 120]) {
  let value = 0;
  for (let i = 0; i < hz; i++) value = damp(value, 1, 13, 1 / hz);
  assert.ok(Math.abs(value - (1 - Math.exp(-13))) < 1e-10);
  const progress = scrollMotion();
  assert.equal(progress(.45, 0, false).rendered, .45);
  const tick = target => progress(target, 1 / hz, false).rendered;
  const first = tick(.455);
  assert.ok(first > .45 && first < .455);
  assert.ok(tick(.455) > first);
  assert.ok(tick(.4) < first);
  for (let i = 0; i < hz; i++) tick(.4);
  assert.equal(tick(.4), .4);
  assert.equal(tick(1.3), 1);
  assert.equal(tick(0), 0);
  assert.equal(progress(.5, 1 / hz, true).rendered, .5);
}
