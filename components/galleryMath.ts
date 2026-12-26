// Dimensions in units of one artwork width, shared with the SVG projection.
export const cameraDistance = 2.2;
export const rimWidth = .003;
export const bevel = .001;
export const front = .011;

export function ease(start: number, end: number, progress: number) {
  const t = Math.max(0, Math.min(1, (progress - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

export function settle(origin: number, position: number, speed: number) {
  const drift = Math.max(-.65, Math.min(.65, speed * 145));
  const start = Math.round(origin);
  return Math.max(start - 1, Math.min(start + 1, Math.round(position + drift)));
}


// The photograph and its aperture share the same projection through the entire push.
export function approach(p: number, w: number, h: number, mid: number, width: number, height: number) {
  const travel = ease(.15, .84, p);
  const scale = 1 + travel * (1.1 * Math.max(width / w, height / h) - 1);
  const shift = (height / 2 - mid) * travel;
  const y = mid + shift;
  return { scale, shift, top: Math.max(0, y - h * scale / 2),
    side: Math.max(0, (width - w * scale) / 2), bottom: Math.max(0, height - y - h * scale / 2) };
}
