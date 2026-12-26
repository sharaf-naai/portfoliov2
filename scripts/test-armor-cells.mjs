// node --experimental-strip-types scripts/test-armor-cells.mjs
import assert from "node:assert/strict";
import { createCells } from "../components/armorCells.ts";

const width = 640, height = 704;
const matte = new Uint8ClampedArray(width*height*4).fill(255);
for (const compact of [false, true]) {
  const field = createCells(width, height, matte, compact);
  const center = field.visible.find(c => c.id === field.ids[352*width+320]);
  assert.equal(field.sample(0), null);
  field.paint(.2, .5, 0);
  field.paint(.8, .5, 16);
  assert(field.sample(300) > 0);
  assert.equal(center.amount, 1, "fast sweeps cross the midpoint");
  const time = center.release + center.restore/2;
  field.sample(time);
  assert(Math.abs(center.amount-.5) < 1e-6);
  const before = center.amount;
  field.paint(.5, .5, time);
  field.sample(time);
  assert.equal(center.amount, before, "reversal starts at the current pose");
  field.sample(time+220);
  assert.equal(center.amount, 1);
  assert.equal(field.sample(time+1400), null);
  assert(field.visible.every(c => c.amount === 0));
  field.paint(.2,.5,time+1500);
  field.end();
  field.paint(.8,.5,time+1510);
  field.sample(time+1800);
  assert.equal(center.amount, 0, "leaving the portrait ends interpolation");
}

// Same screen-space speeds on differently sized portraits and input devices.
for (const [scale, step] of [[.6, 8], [1, 16]]) {
  const field = createCells(width, height, matte);
  for (const [speed, min, max] of [[.09, 1, 3], [.6, 3, 5], [1.4, 5, 9]]) {
    field.clear();
    for (let t=0; t<=192; t+=step) {
      field.paint(.5+(t-192)*speed/(scale*width), .5, t, scale);
      field.sample(t);
    }
    field.sample(460);
    const core = field.visible.filter(c => Math.hypot(c.x-width/2,c.y-height/2)<25);
    assert(core.every(c => c.travel*scale >= min-.02 && c.travel*scale <= max+.02));
    assert(field.visible.every(c => !c.amount || Math.abs(c.y-height/2) <= 92*1.15));
    const hit = core[0];
    const travel = hit.travel;
    field.paint(.44, .5, 461, scale);
    field.sample(461);
    assert(Math.abs(hit.travel-travel)*scale < .2, "no jump on reversal");
    assert.equal(field.sample(1861), null);
  }
}
