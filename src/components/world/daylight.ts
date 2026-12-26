import { Color, MathUtils } from "three";

const sunrise = new Color("#ffb58a");
const day = new Color("#86cfee");
const sunset = new Color("#f49782");
const evening = new Color("#34456f");
const clearSky = new Color("#66c7ff");

// All lighting depends on distance, so reversing and jumping to a stop also rewind time.
export function nightWeight(progress: number) {
  return (
    MathUtils.smoothstep(progress, 0.58, 0.76) * (1 - MathUtils.smoothstep(progress, 0.81, 0.91))
  );
}

export function skyAt(progress: number, target: Color) {
  return target
    .lerpColors(sunrise, day, MathUtils.smoothstep(progress, 0.06, 0.31))
    .lerp(sunset, MathUtils.smoothstep(progress, 0.34, 0.59))
    .lerp(evening, MathUtils.smoothstep(progress, 0.58, 0.76))
    .lerp(clearSky, MathUtils.smoothstep(progress, 0.81, 0.91));
}
