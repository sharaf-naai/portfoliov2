const mobile = "(max-width: 800px), (pointer: coarse)";

export const motion = {
  mobile,
  compact: "(max-width: 800px), (max-width: 1024px) and (pointer: coarse)",
  skipTransitions: `${mobile}, (prefers-reduced-motion: reduce)`,
  reduced: "(prefers-reduced-motion: reduce)",
  damping: 13,
  velocityFilter: 10,
  entrance: 560,
  exit: 360,
  parallax: 14,
  easing: "cubic-bezier(.22,1,.36,1)",
};

export function damp(value: number, target: number, rate: number, seconds: number) {
  return value + (target - value) * (1 - Math.exp(-rate * seconds));
}

// Velocity is measured in hero heights per second, independent of viewport and input device.
export function scrollMotion() {
  let previous = 0, rendered = 0, velocity = 0, initialized = false;
  return (position: number, dt: number, reduced: boolean) => {
    const target = Math.min(1, Math.max(0, position));
    const speed = (target - previous) / Math.max(.001, dt);
    previous = target;
    if (!initialized || reduced || position > 1.08 || Math.abs(target - rendered) >= .94) {
      initialized = true;
      velocity = 0;
      rendered = target;
    } else {
      velocity = damp(velocity, speed, motion.velocityFilter, dt);
      const fast = 1 - Math.exp(-.15 * velocity * velocity);
      const delta = target - rendered;
      const step = damp(0, delta, motion.damping + 7 * fast, dt);
      // Give a normal flick a short cinematic follow-through. Never queue past input.
      const limit = (1.12 + 6 * fast) * dt;
      rendered += Math.max(-limit, Math.min(limit, step));
      if (Math.abs(target - rendered) < .00004) rendered = target;
    }
    return { target, rendered, moving: rendered !== target };
  };
}

// Separate thresholds keep a resting wheel or a touch rebound from replaying the seal.
export function sealMotion() {
  let leaving = false, progress = 0;
  return (remaining: number, seconds: number, reduced: boolean) => {
    const next = !reduced && remaining < (leaving ? .90 : .82);
    if (next !== leaving) seconds = 0;
    leaving = next;
    // Bound the timed movement to the space left on screen, including fractional anchor positions.
    if (reduced) progress = 0;
    else if (leaving) progress = Math.min(1,Math.max(progress+seconds/1.45,(.64-remaining)/.26));
    else progress = Math.max(0,Math.min(progress-seconds/.85,(.99-remaining)/.09));
    return { progress, moving: progress !== Number(leaving) };
  };
}
