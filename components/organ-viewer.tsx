'use client'

import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

type OrganType = 'Heart' | 'Lungs' | 'Liver'

// --- Procedural organ meshes using Three.js geometry ---

function HeartMesh({ wireframe }: { wireframe: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.4
  })
  return (
    <mesh ref={meshRef} castShadow>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial
        color="#c0392b"
        roughness={0.4}
        metalness={0.1}
        wireframe={wireframe}
      />
    </mesh>
  )
}

function LungsMesh({ wireframe }: { wireframe: boolean; slicePlane: number }) {
  const groupRef = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.3
  })
  // Two lobes
  return (
    <group ref={groupRef}>
      <mesh position={[-0.8, 0, 0]} castShadow>
        <sphereGeometry args={[0.75, 24, 24]} />
        <meshStandardMaterial color="#e8b4b8" roughness={0.5} wireframe={wireframe} />
      </mesh>
      <mesh position={[0.8, 0, 0]} castShadow>
        <sphereGeometry args={[0.75, 24, 24]} />
        <meshStandardMaterial color="#e8b4b8" roughness={0.5} wireframe={wireframe} />
      </mesh>
      {/* Trachea */}
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.8, 16]} />
        <meshStandardMaterial color="#c0a0a8" roughness={0.4} wireframe={wireframe} />
      </mesh>
    </group>
  )
}

function LiverMesh({ wireframe }: { wireframe: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.35
  })
  return (
    <mesh ref={meshRef} scale={[1.6, 0.8, 1]} castShadow>
      <sphereGeometry args={[0.9, 32, 32]} />
      <meshStandardMaterial
        color="#8b4513"
        roughness={0.6}
        metalness={0.05}
        wireframe={wireframe}
      />
    </mesh>
  )
}

function SlicePlane({ y }: { y: number }) {
  return (
    <mesh position={[0, y, 0]}>
      <planeGeometry args={[4, 4]} />
      <meshBasicMaterial color="#5285ff" transparent opacity={0.18} side={THREE.DoubleSide} />
    </mesh>
  )
}

function OrganScene({
  organ,
  wireframe,
  slicePlane,
}: {
  organ: OrganType
  wireframe: boolean
  slicePlane: number
}) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
      <pointLight position={[-3, 3, -3]} intensity={0.4} color="#5285ff" />
      {organ === 'Heart' && <HeartMesh wireframe={wireframe} />}
      {organ === 'Lungs' && <LungsMesh wireframe={wireframe} slicePlane={slicePlane} />}
      {organ === 'Liver' && <LiverMesh wireframe={wireframe} />}
      <SlicePlane y={slicePlane * 2 - 1} />
      <OrbitControls enablePan={false} minDistance={2} maxDistance={6} />
    </>
  )
}

export default function OrganViewer() {
  const [organ, setOrgan] = useState<OrganType>('Heart')
  const [wireframe, setWireframe] = useState(false)
  const [slicePlane, setSlicePlane] = useState(0.5)

  const organs: OrganType[] = ['Heart', 'Lungs', 'Liver']

  return (
    <div className="rounded-xl overflow-hidden border border-border bg-card">
      {/* Educational disclaimer */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 flex items-center gap-2">
        <span className="text-amber-600 dark:text-amber-400 text-xs font-semibold">
          ⚠ Educational demo — not for clinical use
        </span>
      </div>

      {/* Controls */}
      <div className="p-4 border-b border-border flex flex-wrap gap-3 items-center">
        {/* Organ selector */}
        <div className="flex gap-1">
          {organs.map((o) => (
            <button
              key={o}
              onClick={() => setOrgan(o)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                organ === o
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background text-muted-foreground border-border hover:border-primary/50'
              }`}
            >
              {o}
            </button>
          ))}
        </div>

        {/* Wireframe toggle */}
        <button
          onClick={() => setWireframe((v) => !v)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            wireframe
              ? 'bg-primary text-primary-foreground border-primary'
              : 'bg-background text-muted-foreground border-border hover:border-primary/50'
          }`}
        >
          {wireframe ? 'Solid' : 'Wireframe'}
        </button>

        {/* Slice plane */}
        <div className="flex items-center gap-2 flex-1 min-w-[140px]">
          <label htmlFor="slice" className="text-xs text-muted-foreground whitespace-nowrap">
            Slice
          </label>
          <input
            id="slice"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={slicePlane}
            onChange={(e) => setSlicePlane(parseFloat(e.target.value))}
            className="flex-1 accent-primary"
          />
        </div>
      </div>

      {/* Canvas */}
      <div className="h-72 sm:h-80 w-full bg-gradient-to-b from-secondary/50 to-background">
        <Canvas camera={{ position: [0, 0, 4], fov: 50 }} shadows>
          <OrganScene organ={organ} wireframe={wireframe} slicePlane={slicePlane} />
        </Canvas>
      </div>

      <div className="px-4 py-2 text-xs text-muted-foreground">
        Drag to rotate • scroll to zoom • procedural geometry only
      </div>
    </div>
  )
}
