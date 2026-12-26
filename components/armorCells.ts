// Geometry uses portrait pixels. Speed and travel use CSS pixels and milliseconds.
export const hover = {
  size: 13, density: 1.28,
  radius: 92, radiusBoost: .15,
  slowSpeed: .1, fastSpeed: 1.1, filterTime: 42,
  displacement: { slow: [1, 3], normal: [3, 5], fast: [5, 9] },
  rotation: 8, reflection: .28,
  delay: 65, dissolve: 140, persistence: 380, reconstruction: 625,
};

function smooth(t: number) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t*t*(3-2*t);
}

function progress(cell: { start: number; from: number; duration: number; release: number; restore: number }, now: number) {
  if (now >= cell.release) return 1 - smooth((now-cell.release)/cell.restore);
  return cell.from + (1-cell.from)*smooth((now-cell.start)/cell.duration);
}

export function createCells(width: number, height: number, matte: Uint8ClampedArray, compact = false) {
  let seed = 2311;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const spacing = hover.size * (compact ? 1.2 : 1);
  const ids = new Uint16Array(width*height);
  const nearest = new Float32Array(ids.length).fill(Infinity);
  const cells = [];

  // A jittered site per tile bounds the search. Extra sites split some plates.
  for (let top=0; top<height; top+=spacing) {
    for (let left=0; left<width; left+=spacing) {
      const count = Math.max(1, Math.floor(hover.density + random()));
      for (let n=0; n<count; n++) {
        const x = left + random()*spacing, y = top + random()*spacing;
        const angle = random()*Math.PI*2;
        const variation = random();
        const { slow, normal, fast } = hover.displacement;
        const id: number = cells.length;
        cells.push({
          x, y, id, area: 0, extent: 0, reach: .4 + .6*random()**1.3,
          dx: Math.cos(angle), dy: Math.sin(angle),
          slow: slow[0] + variation*(slow[1]-slow[0]),
          normal: normal[0] + variation*(normal[1]-normal[0]),
          fast: fast[0] + variation*(fast[1]-fast[0]),
          force: 0, target: 0, travel: 0,
          rotation: (random()<.5 ? -1 : 1)*(.25 + .75*random())*hover.rotation*Math.PI/180,
          shrink: .05+.1*random(), glint: random()**8 * hover.reflection,
          delay: random()*hover.delay, duration: hover.dissolve*(.72+.56*random()),
          restore: hover.reconstruction*(.8+.4*random()),
          start: 0, release: -Infinity, from: 0, amount: 0,
        });
        const radius = Math.ceil(spacing*Math.SQRT2);
        const right = Math.min(width, Math.ceil(x)+radius);
        const bottom = Math.min(height, Math.ceil(y)+radius);
        for (let row=Math.max(0, Math.floor(y)-radius); row<bottom; row++) {
          for (let col=Math.max(0, Math.floor(x)-radius); col<right; col++) {
            const i = row*width+col;
            const d = (col+.5-x)**2 + (row+.5-y)**2;
            if (d < nearest[i]) {
              nearest[i] = d;
              ids[i] = id;
            }
          }
        }
      }
    }
  }

  let area = 0;
  for (let i=0; i<ids.length; i++) {
    const weight = matte[i*4];
    const cell = cells[ids[i]];
    cell.area += weight;
    cell.extent = Math.max(cell.extent, nearest[i]);
    area += weight;
  }
  const visible = cells.filter(cell => cell.area);
  for (const cell of visible) cell.extent = Math.sqrt(cell.extent)+1;
  let lastX = 0, lastY = 0, lastTime = -Infinity;
  let speed = 0, scale = 1, lastFrame = -Infinity;
  return {
    ids, visible, count: cells.length,
    end() { lastTime = -Infinity; },
    clear() {
      lastTime = -Infinity;
      for (const cell of visible) cell.release = -Infinity;
    },
    paint(u: number, v: number, now: number, displayScale = 1) {
      const x = u*width, y = v*height;
      const dt = now-lastTime;
      const continuous = dt <= hover.persistence + hover.dissolve;
      const dx = continuous ? x-lastX : 0, dy = continuous ? y-lastY : 0;
      const length2 = dx*dx+dy*dy;
      if (continuous && length2 < 4) return;
      scale = displayScale;
      // Filter speed, not direction, so a reversal keeps its momentum.
      const velocity = Math.sqrt(length2)*scale/Math.max(1,dt);
      speed = continuous ? velocity + (speed-velocity)*Math.exp(-dt/hover.filterTime) : 0;
      const force = smooth((speed-hover.slowSpeed)/(hover.fastSpeed-hover.slowSpeed));
      const radius = hover.radius*(1 + hover.radiusBoost*smooth(2*force-1));
      // Continuous distance to the swept segment avoids holes between pointer events.
      for (const cell of visible) {
        const cx = x-cell.x, cy = y-cell.y;
        const t = length2 ? Math.min(1,Math.max(0,(cx*dx+cy*dy)/length2)) : 0;
        if ((cx-t*dx)**2+(cy-t*dy)**2 > (radius*cell.reach)**2) continue;
        cell.target = force;
        if (now >= cell.release+cell.restore) cell.force = force;
        if (now >= cell.release) {
          cell.from = progress(cell, now);
          cell.start = now + (cell.from ? 0 : cell.delay);
        }
        cell.release = Math.max(now, cell.start+cell.duration) + hover.persistence;
      }
      lastX = x;
      lastY = y;
      lastTime = now;
    },
    sample(now: number) {
      // Ease re-contact locally without changing the pose of earlier trail cells.
      const blend = 1-Math.exp(-(now-lastFrame)/hover.filterTime);
      lastFrame = now;
      let total = 0, active = false;
      for (const cell of visible) {
        cell.amount = progress(cell, now);
        if (cell.amount) {
          cell.force += (cell.target-cell.force)*blend;
          const f = cell.force;
          const distance = f < .5
            ? cell.slow + (cell.normal-cell.slow)*smooth(2*f)
            : cell.normal + (cell.fast-cell.normal)*smooth(2*f-1);
          cell.travel = distance/scale;
        }
        total += cell.area*cell.amount;
        if (now < cell.release+cell.restore) active = true;
      }
      return active ? total/area : null;
    },
  };
}

export type ArmorCells = ReturnType<typeof createCells>;
