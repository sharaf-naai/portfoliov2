import assert from "node:assert/strict";
import { sealMotion } from "../components/motion.ts";

for (const hz of [30, 60, 120]) {
  const seal = sealMotion();
  const frame = remaining => seal(remaining, 1/hz, false).progress;
  assert.equal(seal(.8, 10, false).progress, 0);
  for (let i = 0; i < hz; i++) frame(.83);
  const partial = frame(.81);
  assert.ok(partial > .68 && partial < .74);
  frame(.91);
  assert.ok(frame(.92) < partial);
  assert.equal(frame(.9998), 0);
  assert.equal(frame(.36), 1);
  assert.equal(seal(.36, 0, true).progress, 0);
}
