import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Quaternion, Vector3, type Group } from "three";

const GOLD = { color: "#c9a45c", metalness: 1, roughness: 0.3 } as const;

function Pan({ side, beam }: { side: 1 | -1; beam: React.RefObject<Group | null> }) {
  const g = useRef<Group>(null);
  useFrame(() => { if (g.current && beam.current) g.current.rotation.z = -beam.current.rotation.z; });
  return (
    <group position={[side * 1.95, 0, 0]}>
      <group ref={g}>
        {[0, 1, 2].map((i) => {
          const a = (i / 3) * Math.PI * 2;
          const end = new Vector3(Math.cos(a) * 0.63, -1.65, Math.sin(a) * 0.63);
          const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), end.clone().normalize());
          return (
            <mesh key={i} position={end.clone().multiplyScalar(0.5)} quaternion={q}>
              <cylinderGeometry args={[0.01, 0.01, end.length(), 6]} />
              <meshStandardMaterial color="#e8d3a2" metalness={1} roughness={0.3} />
            </mesh>
          );
        })}
        <mesh position={[0, -1.65, 0]}>
          <sphereGeometry args={[0.65, 48, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 4]} />
          <meshStandardMaterial {...GOLD} side={2} />
        </mesh>
      </group>
    </group>
  );
}

function Scales() {
  const root = useRef<Group>(null);
  const beam = useRef<Group>(null);
  useFrame((state) => {
    const scroll = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const t = state.clock.elapsedTime;
    if (root.current) {
      root.current.rotation.y = scroll * Math.PI * 2 + Math.sin(t * 0.3) * 0.4 + state.pointer.x * 0.3;
      root.current.rotation.x = state.pointer.y * -0.15;
      root.current.position.y = 0.3 - scroll * 1.5;
      const mobile = state.size.width < 768;
      root.current.position.x = mobile ? 0 : 0.9;
      root.current.scale.setScalar(mobile ? Math.min(0.85, state.viewport.width / 5.2) : 0.85);
      if (mobile) root.current.position.y = 0.6 - scroll * 1.5;
    }
    if (beam.current) beam.current.rotation.z = Math.sin(t * 0.8) * 0.08 + state.pointer.x * 0.12;
  });
  return (
    <group ref={root} scale={0.85}>
      <mesh position={[0, -2.6, 0]}><cylinderGeometry args={[0.9, 1.1, 0.18, 40]} /><meshStandardMaterial {...GOLD} /></mesh>
      <mesh position={[0, -2.42, 0]}><cylinderGeometry args={[0.5, 0.7, 0.18, 40]} /><meshStandardMaterial {...GOLD} /></mesh>
      <mesh position={[0, -0.5, 0]}><cylinderGeometry args={[0.07, 0.11, 3.8, 32]} /><meshStandardMaterial {...GOLD} /></mesh>
      <mesh position={[0, 1.55, 0]}><sphereGeometry args={[0.16, 24, 24]} /><meshStandardMaterial {...GOLD} /></mesh>
      <mesh position={[0, 1.85, 0]}><coneGeometry args={[0.09, 0.4, 32]} /><meshStandardMaterial {...GOLD} /></mesh>
      <group ref={beam} position={[0, 1.4, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.035, 0.035, 3.9, 16]} /><meshStandardMaterial {...GOLD} /></mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 1.95, 0, 0]}><sphereGeometry args={[0.1, 24, 24]} /><meshStandardMaterial {...GOLD} /></mesh>
        ))}
        <Pan side={-1} beam={beam} />
        <Pan side={1} beam={beam} />
      </group>
    </group>
  );
}

export default function Scales3D() {
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  return (
    <Canvas camera={{ position: [0, 0, 9], fov: 40 }} dpr={mobile ? [1.5, 2] : [1, 2]} gl={{ antialias: true, powerPreference: "high-performance" }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 5, 3]} intensity={3} color="#fff2d6" />
      <pointLight position={[-4, -2, 2]} intensity={60} color="#c9a45c" />
      <pointLight position={[0, 3, -4]} intensity={15} color="#ffffff" />
      <Scales />
    </Canvas>
  );
}
