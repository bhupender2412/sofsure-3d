import { Component, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

function NetworkAndObjects({ reducedMotion }) {
  const groupRef = useRef(null);
  const pointsRef = useRef(null);
  const linesRef = useRef(null);
  const icosaRef = useRef(null);
  const octaRef = useRef(null);
  const torusRef = useRef(null);

  const { pointer } = useThree();
  const nodeCount = 58;
  const maxLinkDistance = 2.65;

  const { basePositions, currentPositions, linePositions, lineGeometry } = useMemo(() => {
    const base = new Float32Array(nodeCount * 3);
    const current = new Float32Array(nodeCount * 3);
    const maxSegments = (nodeCount * (nodeCount - 1)) / 2;
    const lineArr = new Float32Array(maxSegments * 6);

    let seed = 4219;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < nodeCount; i++) {
      const x = (nextRand() - 0.5) * 9.5;
      const y = (nextRand() - 0.5) * 6.2;
      const z = (nextRand() - 0.5) * 5.2;
      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;
      current[i * 3] = x;
      current[i * 3 + 1] = y;
      current[i * 3 + 2] = z;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(lineArr, 3));

    return {
      basePositions: base,
      currentPositions: current,
      linePositions: lineArr,
      lineGeometry: geom,
    };
  }, []);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
    };
  }, [lineGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;

    if (!reducedMotion) {
      for (let i = 0; i < nodeCount; i++) {
        const ix = i * 3;
        currentPositions[ix] = basePositions[ix] + Math.sin(elapsed * 0.45 + i) * 0.16;
        currentPositions[ix + 1] = basePositions[ix + 1] + Math.cos(elapsed * 0.38 + i * 0.7) * 0.16;
        currentPositions[ix + 2] = basePositions[ix + 2] + Math.sin(elapsed * 0.32 + i * 1.1) * 0.14;
      }

      if (pointsRef.current) {
        pointsRef.current.geometry.attributes.position.needsUpdate = true;
      }

      let vertexCursor = 0;
      for (let i = 0; i < nodeCount; i++) {
        const ax = currentPositions[i * 3];
        const ay = currentPositions[i * 3 + 1];
        const az = currentPositions[i * 3 + 2];

        for (let j = i + 1; j < nodeCount; j++) {
          const bx = currentPositions[j * 3];
          const by = currentPositions[j * 3 + 1];
          const bz = currentPositions[j * 3 + 2];

          const dx = ax - bx;
          const dy = ay - by;
          const dz = az - bz;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < maxLinkDistance) {
            linePositions[vertexCursor++] = ax;
            linePositions[vertexCursor++] = ay;
            linePositions[vertexCursor++] = az;
            linePositions[vertexCursor++] = bx;
            linePositions[vertexCursor++] = by;
            linePositions[vertexCursor++] = bz;
          }
        }
      }

      if (linesRef.current) {
        linesRef.current.geometry.setDrawRange(0, vertexCursor / 3);
        linesRef.current.geometry.attributes.position.needsUpdate = true;
      }
    }

    const scrollRatio =
      document.documentElement.scrollHeight > window.innerHeight
        ? window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)
        : 0;

    if (groupRef.current) {
      const targetRotY = pointer.x * 0.28 + scrollRatio * 0.55;
      const targetRotX = -pointer.y * 0.2 + scrollRatio * 0.22;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, dt * 3.5);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, dt * 3.5);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, -scrollRatio * 1.4, dt * 3);
    }

    if (!reducedMotion) {
      if (icosaRef.current) {
        icosaRef.current.rotation.x += dt * 0.24;
        icosaRef.current.rotation.y += dt * 0.31;
      }
      if (octaRef.current) {
        octaRef.current.rotation.y -= dt * 0.28;
        octaRef.current.rotation.z += dt * 0.19;
      }
      if (torusRef.current) {
        torusRef.current.rotation.x += dt * 0.15;
        torusRef.current.rotation.y -= dt * 0.22;
      }
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.75} color="#60A5FA" />
      <directionalLight position={[5, 6, 4]} intensity={1.7} color="#60A5FA" />
      <pointLight position={[-4, -2, 3]} intensity={2.3} distance={12} color="#2563EB" />

      {/* Network Nodes */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodeCount}
            array={currentPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.11}
          color="#60A5FA"
          transparent
          opacity={0.9}
          sizeAttenuation
        />
      </points>

      {/* Network Connection Edges */}
      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial color="#2563EB" transparent opacity={0.35} />
      </lineSegments>

      {/* Floating 3D Technology Objects */}
      <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.4} floatIntensity={0.7}>
        <mesh ref={icosaRef} position={[2.3, 1.15, -0.4]}>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial
            color="#2563EB"
            emissive="#1E3A8A"
            emissiveIntensity={0.4}
            roughness={0.25}
            metalness={0.75}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={reducedMotion ? 0 : 2.1} rotationIntensity={0.5} floatIntensity={0.85}>
        <mesh ref={octaRef} position={[0.55, -1.35, 0.5]}>
          <octahedronGeometry args={[0.65, 0]} />
          <meshPhysicalMaterial
            color="#2563EB"
            emissive="#1E3A8A"
            emissiveIntensity={0.35}
            roughness={0.15}
            metalness={0.2}
            transparent
            opacity={0.8}
          />
        </mesh>
      </Float>

      <Float speed={reducedMotion ? 0 : 1.3} rotationIntensity={0.35} floatIntensity={0.6}>
        <mesh ref={torusRef} position={[3.4, -1.1, -1.3]}>
          <torusGeometry args={[0.78, 0.14, 16, 48]} />
          <meshStandardMaterial
            color="#60A5FA"
            emissive="#1E3A8A"
            emissiveIntensity={0.3}
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroNetworkScene({ className = "" }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div className={`relative w-full h-full pointer-events-none ${className}`} aria-hidden="true">
      <CanvasErrorBoundary
        fallback={
          <div
            className="w-full h-full"
            style={{
              background:
                "radial-gradient(circle at 70% 45%, rgba(37, 99, 235, 0.25), rgba(2, 6, 23, 0.96) 70%)",
            }}
          />
        }
      >
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.2], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ background: "transparent" }}
        >
          <NetworkAndObjects reducedMotion={reducedMotion} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}