"use client";
import * as THREE from "three";
import { useLayoutEffect, useMemo, useRef } from "react";
import { MINOR_LEARNING_POSITION, PATH_POINTS, VIDEO_LEARNING_POSITION } from "@/data/journeyPath";
import { milestones } from "@/data/milestones";
export const routePoints = PATH_POINTS.map((point) => new THREE.Vector3(...point));
export const routeCurve = new THREE.CatmullRomCurve3(routePoints, false, "catmullrom", 0.14);

function sampleStops(positions: [number, number, number][]) {
  const targets = positions.map((point) => new THREE.Vector3(...point));
  const distances = targets.map(() => Infinity);
  const stops = targets.map(() => 0);
  const point = new THREE.Vector3();
  for (let sample = 0; sample <= 1600; sample++) {
    const progress = sample / 1600;
    routeCurve.getPointAt(progress, point);
    for (let i = 0; i < targets.length; i++) {
      const distance = point.distanceToSquared(targets[i]);
      if (distance < distances[i]) {
        distances[i] = distance;
        stops[i] = progress;
      }
    }
  }
  return stops;
}

export const [minorLearningCurveProgress, videoLearningCurveProgress, ...milestoneCurveProgress] =
  sampleStops([
    MINOR_LEARNING_POSITION,
    VIDEO_LEARNING_POSITION,
    ...milestones.map((m) => m.position),
  ]);
export const graduationCurveProgress =
  milestoneCurveProgress[milestones.findIndex(({ id }) => id === "graduation")];

function createRoad() {
  const segments = 240,
    width = 2.6,
    vertices: number[] = [],
    indices: number[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments,
      p = routeCurve.getPointAt(t),
      tangent = routeCurve.getTangentAt(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize().multiplyScalar(width / 2);
    const left = p.clone().add(side),
      right = p.clone().sub(side);
    vertices.push(left.x, 0.02, left.z, right.x, 0.02, right.z);
    if (i < segments) {
      const a = i * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export default function Road() {
  const geometry = useMemo(createRoad, []);
  const markings = useMemo(
    () =>
      Array.from({ length: 55 }, (_, i) => {
        const t = (i + 0.5) / 56,
          p = routeCurve.getPointAt(t),
          tan = routeCurve.getTangentAt(t);
        return { p, rotation: Math.atan2(tan.x, tan.z) };
      }),
    [],
  );
  const stripes = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = stripes.current;
    if (!mesh) return;
    const matrix = new THREE.Matrix4();
    markings.forEach(({ rotation, p }, i) =>
      mesh.setMatrixAt(i, matrix.makeRotationY(rotation).setPosition(p.x, 0.055, p.z)),
    );
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [markings]);
  const checkpointMarkers = useMemo(
    () =>
      milestoneCurveProgress.map((progress, index) => {
        const point = routeCurve.getPointAt(progress);
        const tangent = routeCurve.getTangentAt(progress);
        return {
          point,
          rotation: Math.atan2(tangent.x, tangent.z),
          color: milestones[index].id === "graduation" ? "#00A859" : milestones[index].accent,
        };
      }),
    [],
  );
  return (
    <group>
      <mesh geometry={geometry} receiveShadow>
        <meshStandardMaterial color="#302c46" roughness={0.88} side={THREE.DoubleSide} />
      </mesh>
      <instancedMesh ref={stripes} args={[undefined, undefined, markings.length]}>
        <boxGeometry args={[0.07, 0.025, 0.75]} />
        <meshStandardMaterial color="#fff3c4" emissive="#F46300" emissiveIntensity={0.18} />
      </instancedMesh>
      {checkpointMarkers.map((marker, index) => (
        <group
          key={milestones[index].id}
          position={[marker.point.x, 0.075, marker.point.z]}
          rotation={[0, marker.rotation, 0]}
        >
          {[-0.22, 0, 0.22].map((z) => (
            <mesh key={z} position={[0, 0, z]}>
              <boxGeometry args={[2.25, 0.025, 0.075]} />
              <meshStandardMaterial
                color={marker.color}
                emissive={marker.color}
                emissiveIntensity={1.4}
              />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0, -0.12, -108]} receiveShadow>
        <boxGeometry args={[36, 0.24, 255]} />
        <meshStandardMaterial color="#695573" roughness={0.98} />
      </mesh>
    </group>
  );
}
