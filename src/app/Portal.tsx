import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"

function Rift() {
  const group = useRef<THREE.Group>(null)
  const positions = new Float32Array(560 * 3)
  for (let i = 0; i < 560; i++) {
    const angle = i * 2.399963
    const radius = 2.05 + Math.sin(i * 71.3) * 0.3
    positions[i * 3] = Math.cos(angle) * radius
    positions[i * 3 + 1] = Math.sin(angle) * radius
    positions[i * 3 + 2] = Math.sin(i * 2.1) * 0.32
  }
  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.z += delta * 0.045
    group.current.rotation.x = state.pointer.y * 0.12
    group.current.rotation.y = state.pointer.x * 0.12
  })
  return (
    <group ref={group}>
      <mesh>
        <torusGeometry args={[2.02, 0.009, 8, 160]} />
        <meshBasicMaterial color="#a4efaf" transparent opacity={0.8} />
      </mesh>
      <mesh rotation={[0, 0.1, 0]}>
        <torusGeometry args={[2.19, 0.003, 6, 160]} />
        <meshBasicMaterial color="#708e71" transparent opacity={0.6} />
      </mesh>
      <mesh rotation={[0.12, 0, 0]}>
        <torusGeometry args={[1.88, 0.005, 6, 140]} />
        <meshBasicMaterial color="#d7c18e" transparent opacity={0.35} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#adf0b7"
          size={0.018}
          transparent
          opacity={0.7}
          sizeAttenuation
        />
      </points>
    </group>
  )
}

export default function Portal({ active }: { active: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 47 }}
      frameloop={active ? "always" : "demand"}
      dpr={[1, 1.35]}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      aria-hidden="true"
    >
      <Rift />
    </Canvas>
  )
}
