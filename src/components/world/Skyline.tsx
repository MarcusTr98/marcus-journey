import { nightWeight } from "./daylight";
import { useFrame } from "@react-three/fiber";
import { useJourneyStore } from "@/stores/journeyStore";
import { LANDMARK_CENTERS } from "./Road";
import { useLayoutEffect, useRef } from "react";
import { Color, InstancedMesh, Object3D } from "three";

// Each district sits beyond the roadside trees. Batch all facades and light strips.
export default function Skyline() {
  const ref = useRef<InstancedMesh>(null);
  const windows = useRef(new Map<number, Color>());
  const last = useRef(-1);
  const glass = useRef(new Color("#56819d"));
  const tint = useRef(new Color());
  useFrame(() => {
    const mesh = ref.current;
    const level = Math.round(24 * nightWeight(useJourneyStore.getState().vehicleProgress));
    if (!mesh || last.current === level) return;
    last.current = level;
    windows.current.forEach((color, i) =>
      mesh.setColorAt(
        i,
        tint.current.lerpColors(
          glass.current,
          color,
          Math.min(1, Math.max(0, (level - (i % 9)) / 16)),
        ),
      ),
    );
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  });
  useLayoutEffect(() => {
    windows.current.clear();
    last.current = -1;
    const mesh = ref.current!;
    const block = new Object3D();
    let count = 0;
    function box(
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      color: string,
      isWindow = false,
    ) {
      block.position.set(x, y, z);
      block.scale.set(w, h, d);
      block.updateMatrix();
      mesh.setMatrixAt(count, block.matrix);
      const paint = new Color(color);
      if (isWindow) windows.current.set(count, paint.clone().multiplyScalar(3));
      mesh.setColorAt(count++, paint);
    }
    // Terraced plots beside the opening straight, clear of the factory.
    for (let row = 0; row < 6; row++) {
      const z = 12 - row * 4.1;
      for (const side of [-1, 1]) {
        const x = side * (side < 0 ? 11 : 9);
        box(x, 0.01, z, 10, 0.04, 3.95, ["#a7b052", "#ddad50", "#77a772"][row % 3]);
        for (let line = 0; line < 5; line++)
          box(x, 0.055, z - 1.55 + line * 0.74, 9.8, 0.055, 0.085, "#f4d480");
      }
    }
    // Low tiled roofs and a narrow irrigation channel.
    box(-5.35, 0.018, 6, 1.04, 0.04, 16, "#71c2cd");
    // A timber footbridge and rails span the irrigation channel.
    for (let i = 0; i < 9; i++) box(-6.55 + i * 0.3, 0.13, 6.7, 0.275, 0.15, 1.36, "#b27b4b");
    for (const z of [6.04, 7.36]) {
      for (const x of [-6.45, -5.35, -4.25]) box(x, 0.39, z, 0.1, 0.69, 0.1, "#754739");
      box(-5.35, 0.74, z, 2.54, 0.095, 0.11, "#f4c991");
    }
    for (const [x, z] of [
      [-8, 10],
      [-11, 5],
      [-9, 1],
      [9, -10],
    ]) {
      const warm = z > 3;
      box(x, 0.07, z, 3.58, 0.1, 3.7, "#91ae68");
      box(x, 0.75, z, 2.6, 1.45, 2.1, warm ? "#ffe2ab" : "#e0efe5");
      for (const offset of [-1.48, -0.57, 0.34, 1.25])
        box(x + 1.74, 0.33, z + offset, 0.09, 0.52, 0.09, "#fff4d7");
      box(x + 1.74, 0.43, z - 0.12, 0.08, 0.09, 3.11, "#fff4d7");
      box(x + 0.42, 0.56, z + 1.07, 0.57, 1.1, 0.08, "#774644");
      box(x - 0.56, 0.88, z + 1.08, 0.74, 0.57, 0.07, "#89d6e4");
      box(x + 1.31, 0.85, z, 0.07, 0.58, 1.14, "#754a43");
      for (const side of [-1, 1]) {
        block.rotation.x = side * 0.53;
        box(x, 1.77, z + side * 0.61, 3.04, 0.16, 1.52, warm ? "#d55332" : "#397895");
      }
      block.rotation.x = 0;
      box(x - 0.87, 2.02, z - 0.55, 0.32, 1.12, 0.34, "#944839");
      box(x - 0.87, 2.6, z - 0.55, 0.43, 0.13, 0.44, "#ffce96");
      box(x + 0.42, 1.26, z + 1.32, 1.06, 0.1, 0.58, "#4a9796");
      for (const dx of [-0.44, 0.44])
        box(x + 0.42 + dx, 0.61, z + 1.55, 0.07, 1.25, 0.07, "#f8f0de");
      box(x, 2.16, z, 3.15, 0.17, 0.19, warm ? "#9c3e32" : "#285169");
    }
    for (let i = 0; i < 38; i++) {
      const z = 4 - i * 6;
      if (z > -14 || z < -213) continue;
      const x = -13 - (i % 3) * 1.4;
      // Leave a clear sightline behind each stop from the elevated chase camera.
      if (
        LANDMARK_CENTERS.some(
          (c) => Math.abs(z - c.z) < 6 || (c.x < 0 && Math.abs(z - c.z + 6) < 5),
        )
      )
        continue;
      const factory = z > -22,
        campus = z <= -22 && z > -75,
        future = z < -168;
      const floors = factory ? 2 : campus ? 3 : 2 + ((i * 7) % 5) + (future ? 3 : 0);
      const height = floors * 1.15;
      const accent = factory ? "#ffab51" : campus ? "#ffe1b1" : future ? "#77f9ed" : "#76baff";
      box(x, height / 2, z, 4, height, 5, factory ? "#58475c" : campus ? "#b66753" : "#323754");
      for (let j = 0; j < floors; j++)
        box(x + 2.02, 0.7 + j * 1.15, z, 0.06, 0.32, 4.45, accent, true);
      box(x, height + 0.06, z, 4.2, 0.12, 5.2, "#8e99ad");
      for (const dz of [-1.1, 1.1])
        box(x + 2.08, height / 2, z + dz, 0.13, height, 0.15, "#46516c");
      if (factory) box(x, height + 1.6, z, 0.7, 3.2, 0.7, "#644d61");
      if (!factory && !campus) {
        box(x, height + 0.24, z, 2.1, 0.5, 2.2, "#536781");
        for (let floor = 0; floor < floors; floor++)
          box(
            x,
            0.7 + floor * 1.15,
            z + 2.51,
            3.5,
            0.32,
            0.05,
            floor % 3 === 0 ? "#ffd399" : accent,
            true,
          );
      }
      if (future) box(x, height + 0.8, z, 0.12, 1.6, 0.12, accent);
    }
    mesh.count = count;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, 840]}>
      <boxGeometry />
      <meshStandardMaterial roughness={0.78} />
    </instancedMesh>
  );
}
