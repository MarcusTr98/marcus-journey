"use client";

import { Html, Line } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import type { Milestone as MilestoneType } from "@/types";
import { landmarkMeta, type LandmarkKind } from "@/data/landmarks";
import { milestoneCurveProgress, routeCurve } from "./Road";

type LandmarkOffset = [number, number];
const beamPositions = [-1.15, 0, 1.15];
const MAP_COLORS = ["#ff4fa3", "#ffd43b", "#64e7ff", "#8b5cf6", "#00c98d", "#ff6b35"];
const vietnamStar = new THREE.Shape();
Array.from({ length: 10 }, (_, index) => {
  const radius = index % 2 === 0 ? 0.26 : 0.105;
  const angle = Math.PI / 2 + (index * Math.PI) / 5;
  return new THREE.Vector2(Math.cos(angle) * radius, Math.sin(angle) * radius);
}).forEach((point, index) => {
  if (index === 0) vietnamStar.moveTo(point.x, point.y);
  else vietnamStar.lineTo(point.x, point.y);
});
vietnamStar.closePath();

function Block({
  position,
  size,
  color,
  glow = false,
}: {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  glow?: boolean;
}) {
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        roughness={0.48}
        metalness={glow ? 0.45 : 0.12}
        emissive={glow ? color : "#000"}
        emissiveIntensity={glow ? 0.55 : 0}
      />
    </mesh>
  );
}

function RotatingRoofSign({ kind }: { kind: "phone" | "laptop" }) {
  const sign = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (sign.current) sign.current.rotation.y += delta * 0.85;
  });
  return (
    <group ref={sign} rotation={[0, 0, -0.32]}>
      {kind === "phone" ? (
        <group>
          <Block position={[0, 0, 0]} size={[0.78, 1.2, 0.2]} color="#ffffff" glow />
          <Block position={[0, 0.02, 0.12]} size={[0.52, 0.78, 0.06]} color="#ff3340" glow />
          <Block position={[0, 0.02, -0.12]} size={[0.52, 0.78, 0.06]} color="#ff3340" glow />
          <Block position={[0, 0.48, 0.13]} size={[0.2, 0.035, 0.02]} color="#ffccd0" />
          <mesh position={[0, -0.48, 0.17]}>
            <circleGeometry args={[0.065, 16]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
          </mesh>
        </group>
      ) : (
        <group>
          <Block position={[0, 0.2, 0]} size={[1.2, 0.78, 0.16]} color="#ffffff" glow />
          <Block position={[0, 0.22, 0.1]} size={[0.9, 0.52, 0.055]} color="#ff7a18" glow />
          <Block position={[0, -0.35, 0.28]} size={[1.38, 0.12, 0.72]} color="#fff2dc" />
          <Block position={[0, -0.27, 0.52]} size={[0.62, 0.025, 0.24]} color="#ffb067" />
        </group>
      )}
    </group>
  );
}

function AutomatedFactory() {
  const robot = useRef<THREE.Group>(null);
  const gripper = useRef<THREE.Group>(null);
  const products = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (robot.current) robot.current.rotation.z = -0.35 + Math.sin(clock.elapsedTime * 1.4) * 0.38;
    if (gripper.current) gripper.current.position.y = Math.sin(clock.elapsedTime * 1.8) * 0.22;
    if (products.current) products.current.position.x = ((clock.elapsedTime * 0.55) % 1.8) - 0.9;
  });
  return (
    <group>
      <Block position={[0, 0.18, 0]} size={[4.8, 0.3, 3.5]} color="#355f69" />
      <Block position={[0, 0.62, 0.45]} size={[3.9, 0.42, 1.25]} color="#708e91" />
      {[-1.55, -0.52, 0.52, 1.55].map((x) => (
        <mesh key={x} position={[x, 0.38, 0.45]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 1.08, 12]} />
          <meshStandardMaterial color="#b9c9ca" metalness={0.45} />
        </mesh>
      ))}
      <group ref={products}>
        {[-0.75, 0, 0.75].map((x, index) => (
          <Block
            key={x}
            position={[x, 1.02, 0.25]}
            size={[0.42, 0.3, 0.46]}
            color={MAP_COLORS[index]}
            glow
          />
        ))}
      </group>
      <group position={[-1.25, 1.05, -0.55]}>
        <Block position={[0, 0, 0]} size={[0.48, 1.25, 0.48]} color="#F46300" />
        <group ref={robot} position={[0, 0.62, 0]}>
          <Block position={[0.55, 0, 0]} size={[1.15, 0.24, 0.28]} color="#ffd43b" />
          <Block position={[1.08, -0.32, 0]} size={[0.24, 0.75, 0.28]} color="#ff4fa3" />
        </group>
      </group>
      <group position={[0.2, 2.35, 0.55]}>
        <Block position={[0, 0, 0]} size={[2.9, 0.18, 0.18]} color="#e8eef0" />
        <Block position={[-1.35, -0.75, 0]} size={[0.18, 1.55, 0.18]} color="#e8eef0" />
        <Block position={[1.35, -0.75, 0]} size={[0.18, 1.55, 0.18]} color="#e8eef0" />
        <group ref={gripper} position={[0.45, -0.48, 0]}>
          <Block position={[0, 0, 0]} size={[0.15, 0.82, 0.15]} color="#ffd43b" />
          <Block position={[-0.16, -0.43, 0]} size={[0.12, 0.36, 0.12]} color="#ff4fa3" />
          <Block position={[0.16, -0.43, 0]} size={[0.12, 0.36, 0.12]} color="#ff4fa3" />
        </group>
      </group>
      <group position={[1.35, 2.05, -0.82]}>
        <Block position={[0, 0, 0]} size={[2.75, 2.15, 0.22]} color="#242b3d" />
        <Block position={[0, 0.84, 0.13]} size={[2.35, 0.18, 0.05]} color="#566071" />
        {[-1.02, -0.82, -0.62].map((x, index) => (
          <mesh key={x} position={[x, 0.84, 0.18]}>
            <sphereGeometry args={[0.07, 12, 8]} />
            <meshBasicMaterial
              color={["#ff6b35", "#62d493", "#4ea5ff"][index]}
              toneMapped={false}
            />
          </mesh>
        ))}
        <Block position={[-0.68, 0.2, 0.13]} size={[1.05, 0.9, 0.05]} color="#30384c" />
        {[0.27, 0.48, 0.72, 0.38, 0.58].map((height, index) => (
          <Block
            key={index}
            position={[-1.02 + index * 0.18, -0.2 + height / 2, 0.19]}
            size={[0.12, height, 0.06]}
            color={["#4ea5ff", "#64e7ff", "#62d493", "#ffd16a", "#ff6b35"][index]}
            glow
          />
        ))}
        <Block position={[0.63, 0.2, 0.13]} size={[1.22, 0.9, 0.05]} color="#30384c" />
        {[-0.42, -0.12, 0.18, 0.48].map((y) => (
          <Block key={y} position={[0.63, y, 0.19]} size={[1.02, 0.025, 0.02]} color="#4f6b8f" />
        ))}
        <Line
          points={[
            [0.08, -0.26, 0.22],
            [0.3, -0.08, 0.22],
            [0.52, 0.06, 0.22],
            [0.72, 0, 0.22],
            [0.94, 0.28, 0.22],
            [1.14, 0.5, 0.22],
          ]}
          color="#4ea5ff"
          lineWidth={6}
          toneMapped={false}
        />
        <mesh position={[1.18, 0.55, 0.24]} rotation={[0, 0, -0.72]}>
          <coneGeometry args={[0.12, 0.36, 3]} />
          <meshBasicMaterial color="#64c7ff" toneMapped={false} />
        </mesh>
        <Block position={[-0.68, -0.63, 0.13]} size={[1.05, 0.35, 0.05]} color="#30384c" />
        {[0.56, 0.38, 0.72].map((width, index) => (
          <Block
            key={index}
            position={[-0.98 + width / 2, -0.53 - index * 0.1, 0.19]}
            size={[width, 0.045, 0.04]}
            color={["#62d493", "#ffd16a", "#4ea5ff"][index]}
            glow
          />
        ))}
        <Block position={[0.63, -0.63, 0.13]} size={[1.22, 0.35, 0.05]} color="#30384c" />
        {[0.2, 0.38, 0.28, 0.52, 0.34].map((height, index) => (
          <Block
            key={index}
            position={[0.2 + index * 0.2, -0.78 + height / 2, 0.19]}
            size={[0.12, height, 0.05]}
            color={["#ff6b35", "#ffd16a", "#62d493", "#4ea5ff", "#64e7ff"][index]}
            glow
          />
        ))}
      </group>
      <mesh position={[1.85, 2.45, -0.72]} rotation={[0, 0, -0.65]}>
        <coneGeometry args={[0.16, 0.55, 3]} />
        <meshStandardMaterial color="#00c98d" emissive="#00c98d" emissiveIntensity={1.4} />
      </mesh>
      <pointLight position={[0, 2.3, 0.5]} color="#68e8ff" intensity={3.2} distance={7} />
    </group>
  );
}

function TeachingRobot() {
  const wavingArm = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (wavingArm.current)
      wavingArm.current.rotation.z = -0.75 + Math.sin(clock.elapsedTime * 3) * 0.38;
  });
  return (
    <group position={[0, 0.15, 0]}>
      <Block position={[0, 0.12, 0]} size={[3.2, 0.24, 2.5]} color="#557782" />
      <Block position={[0, 1.35, 0]} size={[1.25, 1.35, 0.85]} color="#ffd43b" />
      <mesh position={[0, 1.42, 0.47]}>
        <circleGeometry args={[0.26, 20]} />
        <meshStandardMaterial color="#ff934f" emissive="#F46300" emissiveIntensity={2.2} />
      </mesh>
      <Block position={[0, 2.35, 0]} size={[1.05, 0.72, 0.78]} color="#f6f8f7" />
      <Block position={[0, 2.35, 0.41]} size={[0.72, 0.34, 0.05]} color="#123849" glow />
      {[-0.22, 0.22].map((x) => (
        <mesh key={x} position={[x, 2.39, 0.46]}>
          <sphereGeometry args={[0.07, 10, 8]} />
          <meshStandardMaterial color="#58e7ff" emissive="#005EB8" emissiveIntensity={2.5} />
        </mesh>
      ))}
      <mesh position={[0, 3.03, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.7, 8]} />
        <meshStandardMaterial color="#d8e7ea" metalness={0.6} />
      </mesh>
      <mesh position={[0, 3.4, 0]}>
        <sphereGeometry args={[0.12, 12, 8]} />
        <meshStandardMaterial color="#59efff" emissive="#005EB8" emissiveIntensity={2.5} />
      </mesh>
      <group ref={wavingArm} position={[0.72, 1.85, 0]}>
        <Block position={[0.43, 0, 0]} size={[0.86, 0.32, 0.36]} color="#ff4fa3" />
        <mesh position={[0.9, 0, 0]}>
          <sphereGeometry args={[0.2, 12, 8]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </group>
      <Block position={[-1, 1.48, 0]} size={[0.34, 1.02, 0.36]} color="#F46300" />
      <Block position={[-0.38, 0.55, 0]} size={[0.4, 0.85, 0.5]} color="#005EB8" />
      <Block position={[0.38, 0.55, 0]} size={[0.4, 0.85, 0.5]} color="#005EB8" />
      <group position={[-1.15, 0.48, 1.38]} rotation={[-0.12, 0.35, 0]} scale={0.66}>
        <Block position={[0, 0.24, 0]} size={[1.25, 0.78, 0.12]} color="#ffffff" glow />
        <Block position={[0, 0.25, 0.08]} size={[0.92, 0.52, 0.04]} color="#45c8ff" glow />
        <Block position={[0, -0.28, 0.34]} size={[1.45, 0.1, 0.72]} color="#cfd8dc" />
      </group>
      <group position={[1.18, 0.42, 1.35]} rotation={[0, -0.48, 0]} scale={0.62}>
        <Block position={[0, 0.35, 0]} size={[1.8, 0.55, 1.15]} color="#ff6b35" />
        <Block position={[0, 0.75, -0.05]} size={[1.18, 0.48, 0.86]} color="#f8e6a8" />
        <Block position={[0, 0.72, 0.48]} size={[0.72, 0.2, 0.08]} color="#00c98d" glow />
        {[-0.72, 0.72].map((x) =>
          [-0.42, 0.42].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, 0.15, z]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.22, 0.22, 0.18, 12]} />
              <meshStandardMaterial color="#17242a" />
            </mesh>
          )),
        )}
      </group>
    </group>
  );
}

function AssemblyLine() {
  const parts = useRef<THREE.Group>(null);
  const press = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!parts.current || !press.current) return;
    const cycle = clock.elapsedTime % 2;
    const travel = THREE.MathUtils.smoothstep(cycle, 0, 1.15);
    parts.current.children.forEach((part, i) => {
      part.position.x = (i - 2 + travel) * 0.72;
      part.scale.setScalar(1 - THREE.MathUtils.smoothstep(Math.abs(part.position.x), 1.18, 1.44));
    });
    press.current.position.y =
      1.18 -
      0.35 *
        (THREE.MathUtils.smoothstep(cycle, 1.2, 1.52) -
          THREE.MathUtils.smoothstep(cycle, 1.58, 1.95));
  });
  return (
    <group position={[0, 0, 1.66]}>
      <Block position={[0, 0.42, 0]} size={[3.1, 0.25, 0.55]} color="#222936" />
      <Block position={[0, 0.35, 0.28]} size={[3.1, 0.055, 0.05]} color="#ff9a34" glow />
      <group ref={parts}>
        {[-2, -1, 0, 1].map((i) => (
          <Block
            key={i}
            position={[i * 0.72, 0.655, 0]}
            size={[0.46, 0.22, 0.38]}
            color="#d5e0e9"
          />
        ))}
      </group>
      <Block position={[0, 1.47, 0]} size={[0.86, 0.24, 0.58]} color="#ec6318" />
      <group ref={press}>
        <Block position={[0, 0.28, 0]} size={[0.13, 0.66, 0.13]} color="#91a6b4" />
        <Block position={[0, 0, 0]} size={[0.57, 0.12, 0.5]} color="#ffb34e" />
      </group>
    </group>
  );
}

function LandmarkStructure({ kind }: { kind: LandmarkKind }) {
  switch (kind) {
    case "factory":
      return (
        <group>
          <AssemblyLine />
          <Block position={[0, 0.8, 0]} size={[3.6, 1.5, 2.5]} color="#58646a" />
          {beamPositions.map((x) => (
            <mesh key={x} position={[x, 1.72, 0]} rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[1.45, 0.12, 2.65]} />
              <meshStandardMaterial color="#F46300" />
            </mesh>
          ))}
          <Block position={[0, 0.38, 1.38]} size={[2.7, 0.45, 0.12]} color="#ffc064" glow />
          {[-1.25, 1.25].map((x) => (
            <group key={x} position={[x, 2.65, -0.9]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.26, 0.38, 2.2, 10]} />
                <meshStandardMaterial color="#d5dadd" roughness={0.55} />
              </mesh>
              <mesh position={[0, 1.18, 0]}>
                <cylinderGeometry args={[0.3, 0.24, 0.2, 10]} />
                <meshStandardMaterial color="#F46300" />
              </mesh>
            </group>
          ))}
        </group>
      );
    case "campus":
      return (
        <group>
          <Block position={[0, 0.13, 0.25]} size={[4.7, 0.24, 3.2]} color="#5e7f86" />
          <Block position={[0, 1.15, -0.35]} size={[1.65, 2.25, 1.65]} color="#f4efe5" />
          <Block position={[-1.55, 0.82, 0.05]} size={[1.55, 1.55, 2.2]} color="#fff8ec" />
          <Block position={[1.55, 0.82, 0.05]} size={[1.55, 1.55, 2.2]} color="#fff8ec" />
          <Block position={[0, 2.4, -0.35]} size={[1.95, 0.25, 1.9]} color="#F37021" />
          {[-1.82, -1.28, -0.28, 0.28, 1.28, 1.82].map((x, index) => (
            <Block
              key={x}
              position={[x, index === 2 || index === 3 ? 1.2 : 0.85, 1.18]}
              size={[0.34, index === 2 || index === 3 ? 1.25 : 0.62, 0.08]}
              color={index < 2 ? "#F37021" : index < 4 ? "#00A859" : "#005EB8"}
              glow
            />
          ))}
          <Block position={[0, 0.24, 1.35]} size={[1.7, 0.15, 0.6]} color="#d9dee0" />
          <Block position={[0, 0.42, 1.26]} size={[1.4, 0.12, 0.42]} color="#eef2f2" />
          <group position={[0, 2.85, 0.15]}>
            <Block position={[0, 0, -0.08]} size={[2.75, 1.12, 0.22]} color="#ffffff" />
            <Html
              position={[0, 0, 0.18]}
              center
              transform
              distanceFactor={4.5}
              zIndexRange={[8, 1]}
            >
              <div style={{ width: 132, textAlign: "center", pointerEvents: "none" }}>
                <div
                  role="img"
                  aria-label="FPT"
                  style={{
                    width: 132,
                    height: 55,
                    background: "url('/landmarks/fpt-logo.svg') center/contain no-repeat",
                  }}
                />
                <strong
                  style={{
                    display: "block",
                    marginTop: 2,
                    color: "#173c52",
                    font: "900 11px Arial",
                    letterSpacing: "0.18em",
                  }}
                >
                  EDUCATION
                </strong>
              </div>
            </Html>
          </group>
        </group>
      );
    case "stage":
      return (
        <group>
          <Block position={[0, 0.22, 0]} size={[4.5, 0.42, 3.2]} color="#477a68" />
          {[-1.95, 1.95].map((x) => (
            <group key={x}>
              <Block position={[x, 1.55, 0]} size={[0.14, 3.1, 0.14]} color="#b9cbc5" />
              <pointLight position={[x, 2.65, 1]} color="#4dff9c" intensity={3} distance={6} />
            </group>
          ))}
          <Block position={[0, 3.05, 0]} size={[4.05, 0.18, 0.18]} color="#00A859" glow />
          <Block position={[0, 1.45, -1.3]} size={[3.45, 2.1, 0.12]} color="#075b3d" glow />
          {[-2.15, 2.15].map((x) => (
            <group key={`speaker-${x}`} position={[x, 0.95, 0.9]}>
              <Block position={[0, 0, 0]} size={[0.62, 1.55, 0.62]} color="#101820" />
              {[0.35, -0.35].map((y) => (
                <mesh key={y} position={[0, y, 0.33]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.21, 0.27, 0.08, 16]} />
                  <meshStandardMaterial color="#252b30" emissive="#000000" emissiveIntensity={0} />
                </mesh>
              ))}
            </group>
          ))}
          {[-1.15, 0, 1.15].map((x, index) => (
            <mesh key={x} position={[x, 2.65, 0.65]} rotation={[Math.PI / 4, 0, 0]}>
              <coneGeometry args={[0.35, 1.4, 12, 1, true]} />
              <meshBasicMaterial
                color={["#ff58a8", "#fff16a", "#64e7ff"][index]}
                transparent
                opacity={0.38}
              />
            </mesh>
          ))}
        </group>
      );
    case "lab":
      return (
        <group>
          <Block position={[0, 0.55, 0]} size={[3.3, 1.05, 2.3]} color="#527889" />
          {[-1, 0, 1].map((x, i) => (
            <group key={x} position={[x, 1.35, 0]}>
              <mesh>
                <sphereGeometry args={[0.35, 12, 8]} />
                <meshStandardMaterial
                  color={["#00A859", "#005EB8", "#F46300"][i]}
                  emissiveIntensity={1.2}
                  emissive={["#00A859", "#005EB8", "#F46300"][i]}
                />
              </mesh>
              <Block position={[0, -0.55, 0]} size={[0.09, 0.65, 0.09]} color="#ccd8d8" />
            </group>
          ))}
        </group>
      );
    case "cinema":
      return (
        <group>
          <Block position={[0, 0.18, 0]} size={[4.2, 0.35, 2.8]} color="#7138a8" />
          <Block position={[0, 1.25, -0.5]} size={[3.8, 2.25, 1.5]} color="#d92f61" />
          <Block position={[0, 1.35, 0.29]} size={[2.75, 1.25, 0.08]} color="#fff4dc" glow />
          <mesh position={[0, 1.35, 0.35]}>
            <circleGeometry args={[0.42, 3]} />
            <meshBasicMaterial color="#ff425f" toneMapped={false} />
          </mesh>
          <Block position={[0, 2.65, -0.15]} size={[3.15, 0.48, 0.3]} color="#ffd43b" glow />
          {[-1.45, -0.48, 0.48, 1.45].map((x) => (
            <mesh key={x} position={[x, 2.65, 0.03]}>
              <sphereGeometry args={[0.09, 10, 8]} />
              <meshBasicMaterial color="#ffffff" toneMapped={false} />
            </mesh>
          ))}
          <pointLight position={[0, 2.2, 1.2]} color="#ff7ad9" intensity={4} distance={7} />
        </group>
      );
    case "electronics":
      return (
        <group>
          <Block position={[0, 0.9, 0]} size={[3.8, 1.75, 2.45]} color="#fff5e9" />
          <Block position={[0, 2, 0]} size={[4.05, 0.35, 2.7]} color="#F46300" glow />
          {[-1.12, 0, 1.12].map((x) => (
            <group key={x} position={[x, 0.92, 1.28]}>
              <Block position={[0, -0.43, 0]} size={[0.9, 0.12, 0.55]} color="#F46300" />
              <Block position={[0, 0.1, 0]} size={[0.82, 0.75, 0.08]} color="#172b35" glow />
              <Block position={[0, -0.25, 0.18]} size={[0.95, 0.08, 0.45]} color="#d8dfe1" />
            </group>
          ))}
          <group position={[0, 2.75, 0.1]}>
            <RotatingRoofSign kind="laptop" />
          </group>
          <pointLight position={[0, 2.75, 0.8]} color="#ff9a3d" intensity={3.4} distance={7} />
          <pointLight position={[0, 1.4, 1.5]} color="#ffb36f" intensity={2.8} distance={6} />
        </group>
      );
    case "solutions":
      return (
        <group>
          <Block position={[0, 0.18, 0]} size={[4.1, 0.32, 2.8]} color="#425d4b" />
          <Block position={[-0.65, 0.95, -0.15]} size={[2.35, 1.55, 1.8]} color="#657d66" />
          <Block position={[-0.65, 1.15, 0.8]} size={[1.75, 0.82, 0.08]} color="#e8f0e7" />
          {[-0.52, 0, 0.52].map((x, i) => (
            <Block
              key={x}
              position={[x - 0.65, 1.1, 0.86]}
              size={[0.3, 0.22 + i * 0.2, 0.04]}
              color={["#ffd43b", "#00c98d", "#4ea5ff"][i]}
              glow
            />
          ))}
          <group position={[1.08, 1.02, 0.15]}>
            <mesh rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[1.35, 1.35, 0.25]} />
              <meshStandardMaterial color="#173c52" metalness={0.4} />
            </mesh>
          </group>
          <mesh position={[1.08, 1.02, 0.32]}>
            <torusGeometry args={[0.42, 0.09, 10, 28]} />
            <meshStandardMaterial color="#60f0b0" emissive="#00a859" emissiveIntensity={1.4} />
          </mesh>
          <Block position={[1.08, 0.98, 0.33]} size={[0.14, 0.5, 0.08]} color="#ffffff" glow />
          <Block position={[1.22, 1.17, 0.33]} size={[0.36, 0.14, 0.08]} color="#ffffff" glow />
          <mesh position={[-1.5, 2.2, -0.45]}>
            <cylinderGeometry args={[0.035, 0.045, 2.8, 8]} />
            <meshStandardMaterial color="#d9e0d7" metalness={0.65} />
          </mesh>
          <Block position={[-0.95, 2.75, -0.43]} size={[1.2, 0.78, 0.08]} color="#DA251D" glow />
          <mesh position={[-0.95, 2.75, -0.375]}>
            <shapeGeometry args={[vietnamStar]} />
            <meshBasicMaterial color="#FFFF00" toneMapped={false} side={2} />
          </mesh>
          <pointLight position={[0, 2.2, 1.3]} color="#8affcb" intensity={2.8} distance={6} />
        </group>
      );
    case "commerce":
      return (
        <group>
          <Block position={[0, 1, 0]} size={[3.9, 1.9, 2.5]} color="#f3f1eb" />
          <Block position={[0, 2.12, 0]} size={[4.15, 0.35, 2.72]} color="#d71920" />
          <Block position={[0, 1.75, 1.29]} size={[3.4, 0.35, 0.08]} color="#d71920" glow />
          <group position={[0, 3.35, 0.2]}>
            <RotatingRoofSign kind="phone" />
          </group>
          <pointLight position={[0, 3.2, 1]} color="#ff3040" intensity={3.8} distance={8} />
          {[-1.15, 0, 1.15].map((x) => (
            <group key={x} position={[x, 0.92, 1.31]}>
              <Block position={[0, 0, 0]} size={[0.72, 1.1, 0.08]} color="#ffffff" />
              <Block position={[0, 0.08, 0.06]} size={[0.42, 0.68, 0.05]} color="#162a34" glow />
              <mesh position={[0, -0.4, 0.1]}>
                <circleGeometry args={[0.055, 12]} />
                <meshStandardMaterial color="#d71920" />
              </mesh>
            </group>
          ))}
        </group>
      );
    case "robot":
      return <TeachingRobot />;
    case "smart-factory":
      return <AutomatedFactory />;
    default:
      return null;
  }
}

export default function Milestone({ data, index }: { data: MilestoneType; index: number }) {
  if (data.id === "graduation") return null;
  const curveProgress = milestoneCurveProgress[index];
  const roadPoint = routeCurve.getPointAt(curveProgress);
  const tangent = routeCurve.getTangentAt(curveProgress);
  const side = index % 2 === 0 ? -1 : 1;
  const clearance = data.id === "graduation" ? 5.6 : data.id === "store" ? 4.8 : 4.2;
  const offset: LandmarkOffset = [-tangent.z * clearance * side, tangent.x * clearance * side];
  const meta = landmarkMeta[data.id];
  return (
    <group position={[roadPoint.x, data.position[1], roadPoint.z]}>
      {meta.kind === "campus" && (
        <group rotation={[0, -Math.atan2(offset[1], offset[0]), 0]}>
          <Block position={[2.1, 0.01, 0]} size={[2.45, 0.012, 1.8]} color="#433c52" />
          {[-0.54, -0.18, 0.18, 0.54].map((z) => (
            <Block key={z} position={[1.51, 0.023, z]} size={[0.4, 0.012, 0.17]} color="#fff2bf" />
          ))}
          <Block position={[2.1, 0.44, 0.96]} size={[0.06, 0.88, 0.06]} color="#d8e6ef" />
          <Block position={[2.1, 0.94, 0.96]} size={[0.88, 0.35, 0.06]} color="#f37021" />
          {[-1, 1].map((i) => (
            <group key={i} position={[2.2, 0.94 + i * 0.05, 1]} rotation={[0, 0, -i * 0.52]}>
              <Block position={[0, 0, 0]} size={[0.24, 0.05, 0.025]} color="#fff" glow />
            </group>
          ))}
        </group>
      )}
      <group position={[offset[0], 0, offset[1]]}>
        <mesh position={[0, 0.1, 0]} receiveShadow>
          <cylinderGeometry args={[2.25, 2.55, 0.2, 8]} />
          <meshStandardMaterial color="#496d73" roughness={0.88} />
        </mesh>
        {data.id !== "graduation" && <LandmarkStructure kind={meta.kind} />}
      </group>
    </group>
  );
}
