import { LANDMARK_CENTERS } from "./Scenery";
import { useLayoutEffect, useRef } from "react";
import { Color, InstancedMesh, Object3D } from "three";

// Each district sits beyond the roadside trees. Batch all facades and light strips.
export default function Skyline() {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current!;
    const block = new Object3D();
    let count = 0;
    function box(x: number, y: number, z: number, w: number, h: number, d: number, color: string) {
      block.position.set(x, y, z);
      block.scale.set(w, h, d);
      block.updateMatrix();
      mesh.setMatrixAt(count, block.matrix);
      mesh.setColorAt(count++, new Color(color));
    }
    for (let i = 0; i < 38; i++) {
      const z = 4 - i * 6;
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
      for (let j = 0; j < floors; j++) box(x + 2.02, 0.7 + j * 1.15, z, 0.06, 0.32, 4.45, accent);
      if (factory) box(x, height + 1.6, z, 0.7, 3.2, 0.7, "#644d61");
      if (future) box(x, height + 0.8, z, 0.12, 1.6, 0.12, accent);
    }
    mesh.count = count;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, 418]}>
      <boxGeometry />
      <meshStandardMaterial roughness={0.78} />
    </instancedMesh>
  );
}
