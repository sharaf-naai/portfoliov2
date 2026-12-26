// Run with node scripts/formation.mjs when either registered head crop changes.
import sharp from "sharp";
import assert from "node:assert/strict";

const width = 640, height = 704;
const raw = { width, height, channels: 3 };
const steel = await sharp("public/editorial/honor-armored.webp")
  .extract({ left: 880, top: 144, width, height }).removeAlpha().raw().toBuffer();
const map = Buffer.alloc(steel.length);
let seed = 73;
const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const clamp = x => Math.max(0, Math.min(1, x));

// Trace the inner edge of the laurel against the dome and the temple plates.
const rim = [[128,437],[134,364],[148,303],[175,277],[193,267],[198,248],
  [211,246],[230,217],[238,197],[260,184],[266,160],[319,144],[359,155],
  [366,165],[342,168],[325,181],[339,192],[343,211],[377,220],[390,213],
  [421,226],[445,249],[478,284],[496,310],[487,386],[464,443]];
const underRim = (x,y) => {
  let inside = false;
  for (let i=1; i<rim.length; i++) {
    const [a,b] = rim[i-1], [c,d] = rim[i];
    if ((x<a) !== (x<c) && y>=b+(d-b)*(x-a)/(c-a)) inside = !inside;
  }
  return inside;
};
const cells = Array.from({length: 190}, () => {
  const x = 60+520*random(), y = 80+570*random();
  const edge = Math.hypot((x-320)/207,(y-329)/310);
  const start = 350+1050*(1-clamp(edge*1.06)) + 400*random();
  return {x,y,start, duration: 145+110*random(), jitter: random()};
});
const leaves = Array.from({length: 320}, () => ({
  x:60+520*random(), y:50+400*random(), jitter:random()
}));
function nearest(points,x,y) {
  let best, distance = Infinity;
  for (const p of points) {
    const d = (p.x-x)**2+(p.y-y)**2;
    if (d < distance) { best=p; distance=d; }
  }
  return best;
}
// Anchor the tips and stems of the two upper sprays to their photographed positions.
const tips = [[168,134],[191,132],[215,144],[220,94],[236,119],[251,108],
  [264,85],[294,70],[290,105],[278,127],[246,148],[357,102],[372,96],
  [381,119],[355,124],[395,144],[423,111],[434,118],[415,149],[460,143],
  [437,159]].map(([x,y]) => ({x,y,jitter:random()}));
for (let y=0; y<height; y++) for (let x=0; x<width; x++) {
  const i = 3*(y*width+x);
  const dx = Math.abs(x-320);
  const u = x+4*Math.sin(y*.084)+1.5*Math.cos((x+y)*.2);
  const v = y+5*Math.sin(x*.057)+1.3*Math.sin((y-x)*.24);
  const p = nearest(cells,u,v);
  const visor = dx < 161 && .68*y+.32*p.y > 288+dx*.06 && .68*y+.32*p.y < 385-dx*.23;
  const start = visor ? 1600+218*(1-Math.min(1,Math.abs(p.x-320)/165))+122*p.jitter : p.start;
  map[i] = Math.round(Math.min(start, (visor ? 2100 : 1820)-p.duration)/10);
  map[i+1] = Math.round(p.duration);

  // Blue packs the backing material and the leaf onset in 3 ms increments.
  const exterior = Math.hypot(dx/185,(y-367)/224)>1;
  if (y>448 || underRim(x,y)) continue;
  const leaf = nearest(y<159 && dx<175 ? tips : leaves,u,v);
  const travel = clamp((422-leaf.y)/352);
  const detail = steel[i+1]/255;
  const tick = Math.round(99*travel+16*leaf.jitter+5*detail);
  map[i+2] = 1+tick+(exterior ? 128 : 0);
}
const at = (x,y) => map.subarray((y*width+x)*3,(y*width+x)*3+3);
assert(at(320,315)[0]>=160 && !at(320,315)[2]);
assert(at(290,80)[2]%128 > at(110,344)[2]%128);
assert(!at(320,450)[2]);
await sharp(map,{raw}).webp({lossless:true}).toFile("public/editorial/honor-formation.webp");
