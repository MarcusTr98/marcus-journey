"use client";

import { Html, Line } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { Milestone as MilestoneType } from "@/types";
import { isSmallStation } from "@/data/journeyPath";
import { landmarkMeta, type LandmarkKind } from "@/data/landmarks";
import { LevelCheckpoint } from "./JourneyLandmarks";
import { stationFrames } from "./Road";

const beamPositions = [-1.15, 0, 1.15];
const MAP_COLORS = ["#ff4fa3", "#ffd43b", "#64e7ff", "#8b5cf6", "#00c98d", "#ff6b35"];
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

function Campus() {
  return (
    <group>
      <Block position={[0, 0.16, 0]} size={[5, 0.29, 4.5]} color="#74af79" />
      <Block position={[0, 0.31, 0.93]} size={[1.42, 0.06, 2.62]} color="#f2d9b5" />
      <Block position={[0, 0.32, 0.5]} size={[4.9, 0.06, 0.64]} color="#efd9b9" />
      <Block position={[0, 1.58, -1.1]} size={[4.62, 2.56, 1.75]} color="#fff1d9" />
      {[-1, 1].map((side) => (
        <group key={side}>
          {[1, 2.12].map((y) => (
            <group key={y}>
              <Block position={[side * 1.48, y, -0.19]} size={[1.4, 0.69, 0.1]} color="#184962" />
              <Block position={[side * 1.48, y, -0.12]} size={[0.07, 0.72, 0.07]} color="#b9e8e4" />
              <Block
                position={[side * 1.48, y - 0.41, -0.12]}
                size={[1.61, 0.1, 0.38]}
                color={side < 0 ? "#009d65" : "#1372cb"}
              />
            </group>
          ))}
          <Block position={[side * 1.51, 2.88, -1.1]} size={[1.74, 0.15, 1.93]} color="#ed6924" />
          <Block position={[side * 0.91, 0.97, 1.98]} size={[0.22, 1.4, 0.27]} color="#fff0cf" />
          <Block position={[side * 1.64, 0.52, 2]} size={[1.32, 0.45, 0.14]} color="#ffd5a3" />
          <Block position={[side * 1.64, 0.77, 2]} size={[1.34, 0.07, 0.18]} color="#ef7023" />
          <group position={[side * 1.8, 0.35, 1.25]}>
            <mesh position={[0, 0.42, 0]}>
              <cylinderGeometry args={[0.07, 0.1, 0.88, 7]} />
              <meshStandardMaterial color="#865237" />
            </mesh>
            <mesh position={[0, 1.05, 0]}>
              <dodecahedronGeometry args={[0.52, 0]} />
              <meshStandardMaterial color="#228866" />
            </mesh>
            <mesh position={[0.09, 1.42, 0]}>
              <dodecahedronGeometry args={[0.37, 0]} />
              <meshStandardMaterial color="#8ec956" />
            </mesh>
          </group>
          <Block position={[side * 1.09, 0.56, 1.2]} size={[0.32, 0.14, 0.83]} color="#b76836" />
          {[-0.27, 0.27].map((dz) => (
            <Block
              key={dz}
              position={[side * 1.09, 0.42, 1.2 + dz]}
              size={[0.22, 0.19, 0.08]}
              color="#2c4250"
            />
          ))}
        </group>
      ))}
      <Block position={[0, 1.77, -0.23]} size={[1.44, 2.98, 0.66]} color="#f37524" />
      <Block position={[0, 1.02, 0.13]} size={[1.12, 1.42, 0.09]} color="#165973" />
      <Block position={[0, 1.03, 0.19]} size={[0.065, 1.4, 0.06]} color="#def3ee" />
      <Block position={[0, 1.77, 0.25]} size={[1.67, 0.13, 0.68]} color="#fff5e8" />
      <Block position={[0, 2.69, 0.14]} size={[1.78, 1.02, 0.12]} color="#ffffff" glow />
      <Html center transform position={[0, 2.69, 0.23]} distanceFactor={4.5} zIndexRange={[8, 1]}>
        <div
          role="img"
          aria-label="FPT Polytechnic"
          style={{
            width: 130,
            height: 65,
            background: "url('/landmarks/fpt-logo.svg') center/contain no-repeat",
            pointerEvents: "none",
          }}
        />
      </Html>
      <Block position={[0, 1.67, 1.98]} size={[2.35, 0.23, 0.44]} color="#f26c20" />
      {["#196eca", "#ff7823", "#00ac71"].map((color, i) => (
        <Block
          key={color}
          position={[(i - 1) * 0.32, 1.7, 2.22]}
          size={[0.28, 0.14, 0.04]}
          color={color}
          glow
        />
      ))}
    </group>
  );
}

function StoreSign() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 224;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "white";
    ctx.font = "900 100px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("MARCUS STORE", 512, 117, 945);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    return map;
  }, []);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <mesh position={[0, 2.42, 1.505]}>
      <planeGeometry args={[2.94, 0.64]} />
      <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
    </mesh>
  );
}
function MiniMall() {
  return (
    <group>
      <Block position={[0, 0.18, 0]} size={[5.15, 0.32, 3.96]} color="#586577" />
      <Block position={[0, 0.35, 0]} size={[5.02, 0.09, 3.8]} color="#e4c8aa" />
      <Block position={[0, 1.59, -0.26]} size={[4.6, 2.44, 2.65]} color="#273a50" />
      {[0, 1].map((floor) => (
        <group key={floor} position={[0, 0.4 + 1.2 * floor, 0]}>
          <Block position={[0, 1.14, -0.19]} size={[4.86, 0.16, 2.98]} color="#fff1d5" />
          <Block position={[0, 1.04, 1.25]} size={[4.83, 0.07, 0.1]} color="#ff9954" glow />
          {[-1, 1].map((side) => (
            <group key={side}>
              <Block
                position={[side * 1.52, 0.53, 1.1]}
                size={[1.4, 0.92, 0.08]}
                color={floor ? "#308dab" : "#773744"}
              />
              <Block
                position={[side * 1.52, 0.16, 1.21]}
                size={[1.36, 0.11, 0.24]}
                color="#ffe6b6"
                glow
              />
              {[-0.36, 0, 0.36].map((x, i) => (
                <group key={x} position={[side * 1.52 + x, 0.41, 1.22]}>
                  <Block position={[0, 0, 0]} size={[0.24, 0.38, 0.07]} color="#121c2c" />
                  <Block
                    position={[0, 0.02, 0.05]}
                    size={[0.19, 0.29, 0.03]}
                    color={["#5dcfff", "#ff9e4a", "#64efc7"][(floor + i) % 3]}
                    glow
                  />
                </group>
              ))}
              <Block
                position={[side * 2.34, 0.57, -0.25]}
                size={[0.08, 0.8, 2.35]}
                color="#32788c"
              />
              {[-0.88, -0.23, 0.42].map((z) => (
                <Block
                  key={z}
                  position={[side * 2.4, 0.55, z]}
                  size={[0.06, 1, 0.065]}
                  color="#ffdfad"
                />
              ))}
            </group>
          ))}
        </group>
      ))}
      <Block position={[0, 1.75, 1.19]} size={[1.5, 2.8, 0.36]} color="#a51e3c" />
      <Block position={[0, 1.01, 1.4]} size={[1.2, 1.27, 0.07]} color="#4baaba" glow />
      <Block position={[0, 1.01, 1.46]} size={[0.055, 1.28, 0.06]} color="#ffebd4" />
      <Block position={[0, 1.7, 1.55]} size={[1.97, 0.15, 0.84]} color="#f63b38" />
      <Block position={[0, 2.42, 1.42]} size={[2.98, 0.68, 0.16]} color="#df2531" glow />
      <StoreSign />
      <Block position={[0, 2.91, -0.29]} size={[4.94, 0.19, 2.88]} color="#d52b3e" />
      <Block position={[0, 3.07, -0.32]} size={[2.32, 0.16, 1.74]} color="#628ca4" />
      <group position={[0, 3.96, -0.22]}>
        <RotatingRoofSign kind="phone" />
      </group>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 2, 0.52, 1.61]}>
          <Block position={[0, 0, 0]} size={[0.7, 0.31, 0.42]} color="#ffffed" />
          <Block position={[0, 0.21, 0]} size={[0.65, 0.23, 0.36]} color="#3f9965" />
        </group>
      ))}
    </group>
  );
}

function LandmarkStructure({ kind }: { kind: LandmarkKind }) {
  switch (kind) {
    case "factory":
      return (
        <group>
          <AssemblyLine />
          <Block position={[0, 0.8, 0]} size={[3.6, 1.5, 2.5]} color="#415270" />
          <Block position={[0, 1.51, 0]} size={[3.8, 0.14, 2.64]} color="#e7eef5" />
          <Block position={[1.82, 0.97, 0]} size={[0.05, 0.68, 2.22]} color="#76dbed" glow />
          <Block position={[1.88, 1.33, 0]} size={[0.26, 0.08, 2.45]} color="#f67a30" />
          {[-0.75, 0, 0.75].map((z) => (
            <Block key={z} position={[1.86, 0.84, z]} size={[0.1, 1.23, 0.09]} color="#d2e2ec" />
          ))}
          {beamPositions.map((x) => (
            <group key={x} position={[x, 0, 0]}>
              <Block position={[0, 1.02, 1.26]} size={[0.97, 0.59, 0.07]} color="#80cfe6" glow />
              <Block position={[0, 1.77, 0]} size={[1.09, 0.43, 2.44]} color="#344462" />
              <Block position={[0, 1.77, 1.23]} size={[0.94, 0.3, 0.04]} color="#ffce85" glow />
            </group>
          ))}
          <Block position={[0, 0.24, 0]} size={[3.7, 0.18, 2.56]} color="#243650" />
          {beamPositions.map((x) => (
            <mesh key={x} position={[x, 2.08, 0]} rotation={[0, 0, 0.18]}>
              <boxGeometry args={[1.18, 0.12, 2.65]} />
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
              {[0.25, 0.76].map((y) => (
                <mesh key={y} position={[0, y, 0]}>
                  <cylinderGeometry args={[0.33 - y * 0.05, 0.34 - y * 0.05, 0.22, 10]} />
                  <meshStandardMaterial color="#e55233" />
                </mesh>
              ))}
              <mesh position={[0, 1.18, 0]}>
                <cylinderGeometry args={[0.3, 0.24, 0.2, 10]} />
                <meshStandardMaterial color="#F46300" />
              </mesh>
            </group>
          ))}
        </group>
      );
    case "campus":
      return <Campus />;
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
    case "solutions":
      return (
        <group>
          {/* Two glass wings flank the control room. */}
          <Block position={[0, 0.24, 0]} size={[4.5, 0.28, 2.75]} color="#19324b" />
          <Block position={[0, 0.44, 0]} size={[4.3, 0.13, 2.6]} color="#dae8ec" />
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 1.39, 0, -0.12]}>
              <Block position={[0, 1.23, 0]} size={[1.32, 1.55, 2.08]} color="#12637b" />
              <Block position={[0, 2.05, 0]} size={[1.51, 0.16, 2.3]} color="#e5f4fe" />
              <Block position={[0, 1.92, 1.07]} size={[1.42, 0.055, 0.09]} color="#58f6f1" glow />
              {[-0.58, 0, 0.58].map((x) => (
                <Block
                  key={x}
                  position={[x, 1.2, 1.06]}
                  size={[0.064, 1.42, 0.08]}
                  color="#132b45"
                />
              ))}
              {[-0.62, 0, 0.62].map((z) => (
                <Block
                  key={z}
                  position={[side * 0.675, 1.25, z]}
                  size={[0.08, 1.42, 0.055]}
                  color="#17395c"
                />
              ))}
              <Block position={[0, 0.66, 1.12]} size={[1.26, 0.09, 0.1]} color="#ffaf49" glow />
            </group>
          ))}
          <Block position={[0, 1.69, 0]} size={[1.6, 2.8, 2.28]} color="#15304c" />
          <Block position={[0, 3.12, 0]} size={[1.8, 0.18, 2.48]} color="#e4f0fc" />
          <Block position={[0, 1, 1.17]} size={[1.04, 1.16, 0.08]} color="#4da8ba" glow />
          <Block position={[0, 1, 1.23]} size={[0.055, 1.12, 0.06]} color="#163451" />
          <Block position={[0, 1.61, 1.36]} size={[1.55, 0.11, 0.64]} color="#f6a135" glow />
          {[0, 1, 2].map((i) => (
            <Block
              key={i}
              position={[0, 0.34 - i * 0.12, 1.43 + i * 0.22]}
              size={[1.43, 0.14, 0.27]}
              color="#b9d5e3"
            />
          ))}
          {/* A code sign and three live product displays. */}
          <group position={[0, 2.34, 1.2]}>
            {[-1, 1].map((side) => (
              <Line
                key={side}
                points={[
                  [side * 0.32, 0.3, 0],
                  [side * 0.57, 0, 0],
                  [side * 0.32, -0.3, 0],
                ]}
                color="#7dffe5"
                lineWidth={3}
              />
            ))}
            <Line
              points={[
                [-0.12, -0.4, 0],
                [0.12, 0.4, 0],
              ]}
              color="#ffbe5b"
              lineWidth={3}
            />
          </group>
          <group position={[0, 3.95, 0]} scale={1.35}>
            <RotatingRoofSign kind="laptop" />
          </group>
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 1.39, 1.29, 1.03]}>
              <Block position={[0, 0, 0]} size={[1.16, 0.92, 0.08]} color="#102139" />
              {side < 0 ? (
                [0, 1, 2].map((i) => (
                  <group key={i} position={[-0.38, 0.24 - i * 0.24, 0.06]}>
                    <Block
                      position={[0, 0, 0]}
                      size={[0.13, 0.13, 0.04]}
                      color={["#65eab4", "#ffbe5b", "#91afff"][i]}
                      glow
                    />
                    <Block
                      position={[0.45, 0, 0]}
                      size={[0.55, 0.055, 0.04]}
                      color="#dcf7ff"
                      glow
                    />
                  </group>
                ))
              ) : (
                <>
                  <mesh position={[0, 0.05, 0.06]}>
                    <torusGeometry args={[0.2, 0.045, 6, 20, Math.PI]} />
                    <meshBasicMaterial color="#65eab4" />
                  </mesh>
                  <Block
                    position={[0, -0.1, 0.06]}
                    size={[0.57, 0.34, 0.07]}
                    color="#65eab4"
                    glow
                  />
                  <Block position={[0, -0.1, 0.11]} size={[0.07, 0.15, 0.04]} color="#102139" />
                </>
              )}
            </group>
          ))}
          <pointLight position={[0, 2, 2]} color="#64efdf" intensity={2.4} distance={4} />
        </group>
      );
    case "commerce":
      return <MiniMall />;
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
  const { point: roadPoint, offset } = stationFrames[index];
  if (isSmallStation(data.id))
    return (
      <group position={roadPoint}>
        <LevelCheckpoint
          color={data.accent}
          offset={1}
          label={data.id === "vhunter" ? "VHUNTER" : "MARCUS ELECTRONICS"}
        />
      </group>
    );
  const meta = landmarkMeta[data.id];
  return (
    <group position={roadPoint}>
      {meta.kind === "campus" && (
        <group rotation={[0, -Math.atan2(offset.z, offset.x), 0]}>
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
      <group
        position={offset}
        rotation={[0, data.id === "solutions" ? 0.62 : data.id === "store" ? 0.28 : 0, 0]}
      >
        <mesh position={[0, 0.1, 0]} receiveShadow>
          <cylinderGeometry args={[2.25, 2.55, 0.2, 8]} />
          <meshStandardMaterial color="#496d73" roughness={0.88} />
        </mesh>
        <LandmarkStructure kind={meta.kind} />
      </group>
    </group>
  );
}
