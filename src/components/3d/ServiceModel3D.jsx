import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

function FocalMesh({ modelType = "icosahedron", reducedMotion }) {
  const meshRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (meshRef.current) {
      meshRef.current.rotation.y += dt * 0.45;
      meshRef.current.rotation.x += dt * 0.2;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= dt * 0.35;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.8} color="#60A5FA" />
      <directionalLight position={[4, 5, 5]} intensity={1.85} color="#F8FAFC" />
      <pointLight position={[-3, -2, 3]} intensity={2.4} color="#2563EB" />

      <Float speed={reducedMotion ? 0 : 1.8} rotationIntensity={0.35} floatIntensity={0.55}>
        <mesh ref={meshRef}>
          {modelType === "torusKnot" ? (
            <torusKnotGeometry args={[0.85, 0.26, 96, 16]} />
          ) : modelType === "octahedron" ? (
            <octahedronGeometry args={[1.15, 0]} />
          ) : (
            <icosahedronGeometry args={[1.12, 1]} />
          )}
          <meshPhysicalMaterial
            color="#2563EB"
            emissive="#1E3A8A"
            emissiveIntensity={0.42}
            roughness={0.18}
            metalness={0.35}
            clearcoat={0.85}
          />
        </mesh>

        <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.62, 0.03, 12, 64]} />
          <meshBasicMaterial color="#60A5FA" transparent opacity={0.55} />
        </mesh>
      </Float>

      <OrbitControls enableZoom={false} enablePan={false} autoRotate={!reducedMotion} autoRotateSpeed={1.2} />
    </group>
  );
}

export default function ServiceModel3D({ modelType = "icosahedron" }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <div className="h-64 sm:h-80 w-full cursor-grab active:cursor-grabbing" aria-label="Interactive 3D service model">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 4.2], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <FocalMesh modelType={modelType} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}