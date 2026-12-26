"use client";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { useRef, type RefObject } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import { useJourneyStore } from "@/stores/journeyStore";
import VehicleUpgradeEffect from "./VehicleUpgradeEffect";
function TailLights() {
  const trails = useRef<THREE.Group>(null);
  const previous = useRef(new THREE.Vector3());
  const length = useRef(0);
  useFrame(({ invalidate }, dt) => {
    const node = trails.current;
    if (!node?.parent) return;
    const pos = node.parent.position;
    const distance = previous.current.distanceTo(pos);
    previous.current.copy(pos);
    const speed = distance > 1.2 ? 0 : distance / Math.max(0.001, dt);
    length.current = THREE.MathUtils.damp(
      length.current,
      THREE.MathUtils.smoothstep(speed, 3, 12),
      10,
      dt,
    );
    node.visible = length.current > 0.02;
    node.scale.z = length.current;
    if (node.visible && speed < 3) invalidate();
  });
  return (
    <group ref={trails} position={[0, 0.69, -1.27]} visible={false}>
      {[-0.47, 0.47].map((x) => (
        <mesh key={x} position={[x, 0, -0.77]} rotation={[-Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.005, 0.088, 1.54, 6]} />
          <meshBasicMaterial
            color="#ff533a"
            transparent
            opacity={0.42}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}
function Wheel({ x, z, upgraded }: { x: number; z: number; upgraded: boolean }) {
  const wheel = useRef<THREE.Group>(null);
  const previous = useRef(new THREE.Vector3());
  const position = useRef(new THREE.Vector3());
  const radius = upgraded ? 0.34 : 0.27;
  useFrame(() => {
    const node = wheel.current;
    if (!node) return;
    node.getWorldPosition(position.current);
    const distance = position.current.distanceTo(previous.current);
    if (distance < 2)
      node.rotateX((Math.sign(previous.current.z - position.current.z) * distance) / radius);
    previous.current.copy(position.current);
  });
  return (
    <group ref={wheel} position={[x, radius + 0.025, z]}>
      <group rotation={[0, 0, (-Math.sign(x) * Math.PI) / 2]}>
        <mesh position={[0, 0.14, 0]}>
          <boxGeometry args={[radius, 0.02, 0.04]} />
          <meshStandardMaterial color="#50536a" />
        </mesh>
        <mesh castShadow>
          <cylinderGeometry args={[radius, radius, 0.24, 16]} />
          <meshStandardMaterial color="#0a0d0f" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.125, 0]}>
          <cylinderGeometry args={[upgraded ? 0.2 : 0.15, upgraded ? 0.2 : 0.15, 0.018, 12]} />
          <meshStandardMaterial
            color={upgraded ? "#c8d2d1" : "#596367"}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0, 0.14, 0]}>
          <cylinderGeometry args={[0.065, 0.065, 0.025, 10]} />
          <meshStandardMaterial color="#F46300" emissive="#F46300" emissiveIntensity={0.35} />
        </mesh>
      </group>
    </group>
  );
}

function ToyotaFoundationKit() {
  return (
    <group>
      <group position={[0, 1.31, -0.55]}>
        <RoundedBox args={[1.05, 0.38, 0.62]} radius={0.07} smoothness={2} castShadow>
          <meshStandardMaterial color="#f1a51f" roughness={0.48} metalness={0.28} />
        </RoundedBox>
        <mesh position={[0, 0.04, -0.32]}>
          <boxGeometry args={[0.72, 0.07, 0.025]} />
          <meshStandardMaterial color="#fff1b8" emissive="#F46300" emissiveIntensity={0.55} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <torusGeometry args={[0.18, 0.035, 8, 20, Math.PI]} />
          <meshStandardMaterial color="#222e33" metalness={0.8} />
        </mesh>
      </group>
      <group position={[0, 0.67, 1.38]}>
        <mesh>
          <boxGeometry args={[1.48, 0.08, 0.08]} />
          <meshStandardMaterial color="#c7d1d1" metalness={0.9} roughness={0.18} />
        </mesh>
        {[-0.62, 0.62].map((x) => (
          <mesh key={x} position={[x, 0.17, -0.03]}>
            <boxGeometry args={[0.06, 0.4, 0.07]} />
            <meshStandardMaterial color="#c7d1d1" metalness={0.9} />
          </mesh>
        ))}
      </group>
      {[-0.82, 0.82].map((x) => (
        <mesh key={x} position={[x, 0.49, 0]}>
          <boxGeometry args={[0.055, 0.08, 1.72]} />
          <meshStandardMaterial color="#e3b34b" metalness={0.65} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function RoofLoad() {
  return (
    <group position={[0, 1.35, -0.18]}>
      <mesh>
        <boxGeometry args={[1.18, 0.055, 1.35]} />
        <meshStandardMaterial color="#111a1e" metalness={0.75} />
      </mesh>
      {[-0.48, 0.48].map((x) => (
        <mesh key={x} position={[x, 0.13, 0]}>
          <boxGeometry args={[0.045, 0.28, 1.2]} />
          <meshStandardMaterial color="#28343a" metalness={0.7} />
        </mesh>
      ))}
      <RoundedBox
        args={[0.58, 0.34, 0.75]}
        radius={0.08}
        smoothness={2}
        position={[-0.28, 0.23, 0.08]}
      >
        <meshStandardMaterial color="#9c5d29" roughness={0.72} />
      </RoundedBox>
      <RoundedBox
        args={[0.42, 0.27, 0.55]}
        radius={0.06}
        smoothness={2}
        position={[0.35, 0.19, -0.05]}
      >
        <meshStandardMaterial color="#005EB8" roughness={0.5} />
      </RoundedBox>
    </group>
  );
}
function Drone() {
  return (
    <group position={[-1.5, 2.35, 0.25]}>
      <mesh>
        <sphereGeometry args={[0.16, 14, 10]} />
        <meshStandardMaterial color="#00A859" emissive="#00A859" emissiveIntensity={2} />
      </mesh>
      {[-1, 1].map((x) => (
        <group key={x}>
          <mesh position={[x * 0.33, 0, 0]}>
            <boxGeometry args={[0.5, 0.035, 0.035]} />
            <meshStandardMaterial color="#bcd0d2" metalness={0.8} />
          </mesh>
          <mesh position={[x * 0.57, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.16, 0.018, 6, 16]} />
            <meshStandardMaterial color="#82ffd0" emissive="#00A859" emissiveIntensity={1.2} />
          </mesh>
        </group>
      ))}
      <pointLight color="#00A859" intensity={1.3} distance={2.5} />
    </group>
  );
}
export default function Car({
  groupRef,
  ...props
}: ThreeElements["group"] & { groupRef: RefObject<THREE.Group | null> }) {
  const currentMilestone = useJourneyStore((state) => state.currentMilestone),
    stage = currentMilestone + 2,
    body = stage < 2 ? "#ff6738" : stage < 7 ? "#ff7a3d" : "#ff5c4d";
  return (
    <group ref={groupRef} {...props}>
      <mesh position={[0, 0.033, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 1.54, 1]}>
        <circleGeometry args={[1, 24]} />
        <meshBasicMaterial color="#101528" transparent opacity={0.45} depthWrite={false} />
      </mesh>
      <TailLights />
      <VehicleUpgradeEffect>
        <RoundedBox
          args={[1.55, 0.38, 2.48]}
          radius={0.13}
          smoothness={3}
          position={[0, 0.61, 0]}
          castShadow
        >
          <meshStandardMaterial
            color={body}
            roughness={stage > 6 ? 0.22 : 0.38}
            metalness={stage > 6 ? 0.38 : 0.18}
          />
        </RoundedBox>
        <RoundedBox
          args={[1.22, 0.58, 1.25]}
          radius={0.16}
          smoothness={3}
          position={[0, 1.02, -0.2]}
          castShadow
        >
          <meshStandardMaterial
            color={stage < 2 ? "#f68a53" : "#d9f1f4"}
            roughness={0.15}
            metalness={0.5}
          />
        </RoundedBox>
        <mesh position={[0, 1.08, 0.41]} rotation={[Math.PI / 2.8, 0, 0]}>
          <boxGeometry args={[1.04, 0.035, 0.53]} />
          <meshStandardMaterial color="#25556a" metalness={0.45} roughness={0.08} />
        </mesh>
        {[-0.615, 0.615].map((x) => (
          <mesh key={`sideglass-${x}`} position={[x, 1.06, -0.25]} rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[0.74, 0.32, 0.026]} />
            <meshStandardMaterial color="#357087" metalness={0.45} roughness={0.16} />
          </mesh>
        ))}
        <RoundedBox
          args={[1.42, 0.18, 0.72]}
          radius={0.08}
          smoothness={2}
          position={[0, 0.76, 0.91]}
        >
          <meshStandardMaterial color={body} roughness={0.3} metalness={0.3} />
        </RoundedBox>
        <mesh position={[0, 0.57, 1.27]}>
          <boxGeometry args={[1.3, 0.16, 0.08]} />
          <meshStandardMaterial color="#10171a" metalness={0.78} />
        </mesh>
        <mesh position={[0, 0.72, 1.29]}>
          <boxGeometry args={[0.48, 0.15, 0.035]} />
          <meshStandardMaterial color="#1c262a" metalness={0.8} />
        </mesh>
        {[-0.43, 0.43].map((x) => (
          <group key={`head-${x}`} position={[x, 0.78, 1.305]}>
            <mesh>
              <boxGeometry args={[0.3, 0.14, 0.035]} />
              <meshStandardMaterial
                color="#fff4bd"
                emissive="#ffd55e"
                emissiveIntensity={stage > 4 ? 4 : 1.5}
              />
            </mesh>
            {stage > 4 && <pointLight color="#ffd77a" intensity={0.7} distance={3} />}
          </group>
        ))}
        {[-0.47, 0.47].map((x) => (
          <mesh key={`tail-${x}`} position={[x, 0.69, -1.255]}>
            <boxGeometry args={[0.24, 0.13, 0.035]} />
            <meshStandardMaterial color="#ff2418" emissive="#ff1608" emissiveIntensity={2.5} />
          </mesh>
        ))}
        {[-0.78, 0.78].flatMap((x) =>
          [-0.77, 0.77].map((z) => <Wheel key={`${x}-${z}`} x={x} z={z} upgraded={stage > 1} />),
        )}
        {stage > 1 && <ToyotaFoundationKit />}
        {stage > 2 && (
          <mesh position={[0, 1.29, 0.04]}>
            <boxGeometry args={[0.78, 0.055, 0.55]} />
            <meshStandardMaterial color="#244b5e" emissive="#005EB8" emissiveIntensity={1.5} />
          </mesh>
        )}
        {stage > 3 && <RoofLoad />}
        {stage > 5 && (
          <group position={[0, 0.58, -1.28]}>
            <mesh>
              <boxGeometry args={[1.42, 0.12, 0.22]} />
              <meshStandardMaterial color="#182328" metalness={0.85} />
            </mesh>
            {[-0.58, 0.58].map((x) => (
              <mesh key={x} position={[x, 0.16, 0]}>
                <cylinderGeometry args={[0.055, 0.055, 0.32, 10]} />
                <meshStandardMaterial color="#cbd3d3" metalness={0.9} />
              </mesh>
            ))}
          </group>
        )}
        {stage > 6 && (
          <mesh position={[0, 1.15, 0]}>
            <sphereGeometry args={[1.18, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial
              color="#005EB8"
              transparent
              opacity={0.16}
              roughness={0.05}
              emissive="#005EB8"
              emissiveIntensity={0.75}
            />
          </mesh>
        )}
        {stage > 7 && (
          <>
            {[-0.82, 0.82].map((x) => (
              <mesh key={`skirt-${x}`} position={[x, 0.55, 0]}>
                <boxGeometry args={[0.09, 0.15, 2.05]} />
                <meshStandardMaterial color="#172227" metalness={0.82} />
              </mesh>
            ))}
          </>
        )}
        {stage > 8 && (
          <group position={[0, 0.97, -1.23]}>
            <mesh>
              <boxGeometry args={[1.28, 0.08, 0.42]} />
              <meshStandardMaterial color="#10191d" metalness={0.88} />
            </mesh>
            {[-0.52, 0.52].map((x) => (
              <mesh key={x} position={[x, -0.18, 0]}>
                <boxGeometry args={[0.06, 0.4, 0.08]} />
                <meshStandardMaterial color="#10191d" />
              </mesh>
            ))}
          </group>
        )}
        {stage > 9 && <Drone />}
      </VehicleUpgradeEffect>
    </group>
  );
}
