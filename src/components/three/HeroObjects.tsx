"use client"

import { useRef, useState, useMemo } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Html, OrbitControls } from "@react-three/drei"
import { motion } from "framer-motion"
import * as THREE from "three"
import { cn } from "@/lib/utils"

// ============================================
// OPTIMIZED SHADERS — Structural Wireframe / Blueprint Aesthetic
// ============================================

// Simplified vertex shader for performance
const wireframeVertexShader = `
  varying vec2 vUv;
  varying vec3 vWorldPosition;
  varying vec3 vNormal;
  
  uniform float uTime;
  
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  }
`

const wireframeFragmentShader = `
  varying vec2 vUv;
  varying vec3 vWorldPosition;
  varying vec3 vNormal;
  
  uniform float uTime;
  uniform vec3 uColor;
  
  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPosition);
    float fresnel = pow(1.0 - max(dot(viewDir, vNormal), 0.0), 2.0);
    
    // Grid pattern - more subtle
    float grid = step(0.92, max(fract(vWorldPosition.x * 3.0), fract(vWorldPosition.y * 3.0), fract(vWorldPosition.z * 3.0)));
    
    // Animated scanline - slower, more subtle
    float scanline = sin(vWorldPosition.y * 6.0 - uTime * 1.2) * 0.5 + 0.5;
    float scan = smoothstep(0.5, 0.51, scanline) * 0.15;
    
    vec3 color = uColor * (grid * 0.6 + scan * 0.3 + fresnel * 0.2);
    float alpha = grid * 0.5 + scan * 0.3 + fresnel * 0.3;
    
    // Distance fade
    float dist = length(vWorldPosition);
    alpha *= smoothstep(18.0, 6.0, dist);
    
    gl_FragColor = vec4(color, alpha * 0.25);
  }
`

// Blueprint Grid Floor Shader
const gridVertexShader = `
  varying vec2 vUv;
  varying vec3 vWorldPosition;
  void main() {
    vUv = uv;
    vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  }
`

const gridFragmentShader = `
  varying vec2 vUv;
  varying vec3 vWorldPosition;
  uniform float uTime;
  uniform vec3 uColor;
  
  void main() {
    float gridSize = 1.0;
    vec2 grid = abs(fract(vWorldPosition.xz / gridSize) - 0.5);
    float line = step(max(grid.x, grid.y), 0.015);
    
    float pulse = sin(vWorldPosition.x * 1.5 + uTime) * 0.5 + 0.5;
    float pulse2 = sin(vWorldPosition.z * 1.5 - uTime * 1.0) * 0.5 + 0.5;
    float glow = smoothstep(0.015, 0.04, max(grid.x, grid.y)) * (pulse * pulse2) * 0.2;
    
    vec3 color = uColor * (line + glow);
    float alpha = (line * 0.6 + glow * 0.3);
    
    float dist = length(vWorldPosition.xz);
    alpha *= smoothstep(15.0, 5.0, dist);
    
    gl_FragColor = vec4(color, alpha * 0.2);
  }
`

// ============================================
// PERFORMANCE-OPTIMIZED COMPONENTS
// ============================================

// Truss Element - Instanced for performance
function TrussElement({ 
  start = [0, 0, 0], 
  end = [1, 0, 0], 
  radius = 0.035, 
  color = "#d4723a",
  opacity = 0.5
}: { 
  start: [number, number, number]
  end: [number, number, number]
  radius?: number
  color?: string
  opacity?: number
}) {
  const mid: [number, number, number] = [
    (start[0] + end[0]) / 2,
    (start[1] + end[1]) / 2,
    (start[2] + end[2]) / 2,
  ]
  const length = Math.sqrt(
    (end[0] - start[0]) ** 2 + 
    (end[1] - start[1]) ** 2 + 
    (end[2] - start[2]) ** 2
  )
  const dir: [number, number, number] = [
    (end[0] - start[0]) / length,
    (end[1] - start[1]) / length,
    (end[2] - start[2]) / length,
  ]
  
  const up: [number, number, number] = [0, 1, 0]
  const axis: [number, number, number] = [
    dir[1] * up[2] - dir[2] * up[1],
    dir[2] * up[0] - dir[0] * up[2],
    dir[0] * up[1] - dir[1] * up[0],
  ]
  const axisLen = Math.sqrt(axis[0]**2 + axis[1]**2 + axis[2]**2)
  const angle = Math.acos(Math.max(-1, Math.min(1, dir[1])))
  
  return (
    <mesh
      position={mid}
      rotation={axisLen > 0.001 ? [-axis[2] / axisLen * angle, 0, axis[0] / axisLen * angle] : [0, 0, 0]}
      scale={[1, length, 1]}
    >
      <cylinderGeometry args={[radius, radius, 1, 6, 1, true]} />
      <meshBasicMaterial 
        color={color} 
        transparent 
        opacity={opacity} 
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  )
}

// Structural Node
function StructuralNode({ 
  position = [0, 0, 0], 
  size = 0.06, 
  color = "#d4723a",
  opacity = 0.7,
  pulsing = false 
}: { 
  position: [number, number, number]
  size?: number
  color?: string
  opacity?: number
  pulsing?: boolean
}) {
  const timeRef = useRef(0)
  const scaleRef = useRef(1)
  
  useFrame(() => {
    if (pulsing) {
      timeRef.current += 1 / 60
      scaleRef.current = 1 + Math.sin(timeRef.current * 1.5) * 0.1
    }
  })

  return (
    <mesh
      position={position}
      scale={pulsing ? scaleRef.current : size}
    >
      <sphereGeometry args={[size, 12, 12]} />
      <meshBasicMaterial 
        color={color} 
        transparent 
        opacity={opacity} 
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  )
}

// Blueprint Grid Floor
function BlueprintGrid({ 
  size = 20, 
  divisions = 20, 
  color = "#d4723a",
  opacity = 0.1 
}: { 
  size?: number
  divisions?: number
  color?: string
  opacity?: number
}) {
  const timeRef = useRef(0)
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -1.5, 0]}
      scale={size}
    >
      <planeGeometry args={[size, size, divisions, divisions]} />
      <primitive
        ref={materialRef}
        object={new THREE.ShaderMaterial({
          vertexShader: gridVertexShader,
          fragmentShader: gridFragmentShader,
          uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(color) } },
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
        })}
      >
        {(material: THREE.ShaderMaterial) => {
          useFrame(() => {
            if (material) material.uniforms.uTime.value = timeRef.current++
          })
          return null
        }}
      </primitive>
    </mesh>
  )
}

// Floating Structural Elements - Simplified
function FloatingStructure({
  position = [0, 0, 0] as [number, number, number],
  scale = 1,
  type = "truss",
  color = "#d4723a",
  rotationSpeed = [0.02, 0.04, 0.015] as [number, number, number],
  floatAmplitude = 0.2,
  floatSpeed = 0.5,
  index = 0,
}: {
  position: [number, number, number]
  scale?: number
  type: "truss" | "frame" | "tower" | "bridge"
  color?: string
  rotationSpeed?: [number, number, number]
  floatAmplitude?: number
  floatSpeed?: number
  index: number
}) {
  const groupRef = useRef<THREE.Group>(null)
  const basePosition = useRef(position)
  const timeRef = useRef(0)

  useFrame(() => {
    if (!groupRef.current) return
    
    timeRef.current += 1 / 60
    
    // Very subtle floating
    groupRef.current.position.y = basePosition.current[1] + Math.sin(timeRef.current * floatSpeed + index) * floatAmplitude
    groupRef.current.position.x = basePosition.current[0] + Math.cos(timeRef.current * floatSpeed * 0.5 + index * 2) * floatAmplitude * 0.15
    groupRef.current.position.z = basePosition.current[2] + Math.sin(timeRef.current * floatSpeed * 1.1 + index * 3) * floatAmplitude * 0.1
    
    // Very slow rotation
    groupRef.current.rotation.x += rotationSpeed[0] * 0.003
    groupRef.current.rotation.y += rotationSpeed[1] * 0.003
    groupRef.current.rotation.z += rotationSpeed[2] * 0.003
  })

  // Generate structure geometry - memoized
  const createStructure = useMemo(() => {
    const elements: React.ReactNode[] = []
    const s = scale
    
    switch (type) {
      case "truss":
        // Warren truss pattern
        for (let i = 0; i < 3; i++) {
          const x = (i - 1) * s * 0.7
          elements.push(
            <TrussElement key={`v${i}`} start={[x, -s*0.5, 0]} end={[x, s*0.5, 0]} color={color} />
          )
          if (i < 2) {
            elements.push(
              <TrussElement key={`d${i}`} start={[(i-1)*s*0.7, -s*0.5, 0]} end={[i*s*0.7, s*0.5, 0]} color={color} />
            )
          }
        }
        // Top and bottom chords
        elements.push(
          <TrussElement start={[-s*0.7, -s*0.5, 0]} end={[s*0.7, -s*0.5, 0]} color={color} />
        )
        elements.push(
          <TrussElement start={[-s*0.7, s*0.5, 0]} end={[s*0.7, s*0.5, 0]} color={color} />
        )
        break
        
      case "frame":
        // Portal frame
        elements.push(
          <TrussElement start={[-s, -s, 0]} end={[-s, s, 0]} color={color} />,
          <TrussElement start={[s, -s, 0]} end={[s, s, 0]} color={color} />,
          <TrussElement start={[-s, s, 0]} end={[s, s, 0]} color={color} />,
          // Diagonals
          <TrussElement start={[-s, -s, 0]} end={[0, 0, 0]} color={color} />,
          <TrussElement start={[0, 0, 0]} end={[s, s, 0]} color={color} />,
        )
        break
        
      case "tower":
        // Lattice tower
        for (let level = 0; level < 3; level++) {
          const y = (level - 1) * s * 0.6
          const levelSize = s * (1 - level * 0.15)
          // Horizontal members
          elements.push(
            <TrussElement start={[-levelSize, y, -levelSize]} end={[levelSize, y, -levelSize]} color={color} />,
            <TrussElement start={[levelSize, y, -levelSize]} end={[levelSize, y, levelSize]} color={color} />,
            <TrussElement start={[levelSize, y, levelSize]} end={[-levelSize, y, levelSize]} color={color} />,
            <TrussElement start={[-levelSize, y, levelSize]} end={[-levelSize, y, -levelSize]} color={color} />,
          )
          // Verticals
          if (level < 2) {
            elements.push(
              <TrussElement start={[-levelSize, y, -levelSize]} end={[-levelSize*(1-0.15), y+s*0.6, -levelSize*(1-0.15)]} color={color} />,
              <TrussElement start={[levelSize, y, -levelSize]} end={[levelSize*(1-0.15), y+s*0.6, -levelSize*(1-0.15)]} color={color} />,
              <TrussElement start={[levelSize, y, levelSize]} end={[levelSize*(1-0.15), y+s*0.6, levelSize*(1-0.15)]} color={color} />,
              <TrussElement start={[-levelSize, y, levelSize]} end={[-levelSize*(1-0.15), y+s*0.6, levelSize*(1-0.15)]} color={color} />,
            )
          }
        }
        break
        
      case "bridge":
        // Cable-stayed bridge
        elements.push(
          // Deck
          <TrussElement start={[-s*1.5, 0, 0]} end={[s*1.5, 0, 0]} radius={0.025} color={color} />,
          // Tower
          <TrussElement start={[-s*0.4, -s, 0]} end={[-s*0.4, s, 0]} color={color} />,
          <TrussElement start={[s*0.4, -s, 0]} end={[s*0.4, s, 0]} color={color} />,
          // Cables
          <TrussElement start={[-s*0.4, s, 0]} end={[-s*1.2, 0, 0]} radius={0.012} color="#f5a61a" opacity={0.4} />,
          <TrussElement start={[-s*0.4, s, 0]} end={[-s*0.4, 0, 0]} radius={0.012} color={color} opacity={0.4} />,
          <TrussElement start={[-s*0.4, s, 0]} end={[0, 0, 0]} radius={0.012} color={color} opacity={0.4} />,
          <TrussElement start={[s*0.4, s, 0]} end={[s*1.2, 0, 0]} radius={0.012} color="#f5a61a" opacity={0.4} />,
          <TrussElement start={[s*0.4, s, 0]} end={[s*0.4, 0, 0]} radius={0.012} color={color} opacity={0.4} />,
          <TrussElement start={[s*0.4, s, 0]} end={[0, 0, 0]} radius={0.012} color={color} opacity={0.4} />,
        )
        break
    }
    
    return elements
  }, [type, scale, color])

  return (
    <group position={position} scale={scale}>
      {createStructure}
    </group>
  )
}

// Optimized Particle Field - Fewer particles
function ParticleField({ count = 800 }: { count?: number }) {
  const positionsRef = useRef<Float32Array | null>(null)
  const colorsRef = useRef<Float32Array | null>(null)
  const sizesRef = useRef<Float32Array | null>(null)
  const velocitiesRef = useRef<Float32Array | null>(null)
  const timeRef = useRef(0)
  const pointsRef = useRef<THREE.Points | null>(null)

  useFrame(() => {
    if (!pointsRef.current || !positionsRef.current || !velocitiesRef.current || !sizesRef.current) return
    
    timeRef.current += 1 / 60
    const positions = positionsRef.current!
    const velocities = velocitiesRef.current!
    const sizes = sizesRef.current!
    const particleCount = positions.length / 3
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      
      const radius = Math.sqrt(positions[i3] ** 2 + positions[i3 + 2] ** 2)
      const angle = Math.atan2(positions[i3 + 2], positions[i3]) + 0.00008 * (1 + radius * 0.08)
      
      positions[i3] = Math.cos(angle) * radius
      positions[i3 + 2] = Math.sin(angle) * radius
      
      positions[i3 + 1] += velocities[i]
      if (positions[i3 + 1] > 10) positions[i3 + 1] = -10
      if (positions[i3 + 1] < -10) positions[i3 + 1] = 10
      
      sizes[i] = 0.25 + Math.sin(timeRef.current * 1.2 + i * 0.08) * 0.15
    }
    
    pointsRef.current.geometry.attributes.position.needsUpdate = true
    if (pointsRef.current.geometry.attributes.size) {
      pointsRef.current.geometry.attributes.size.needsUpdate = true
    }
  })

  if (!positionsRef.current) {
    positionsRef.current = new Float32Array(count * 3)
    colorsRef.current = new Float32Array(count * 3)
    sizesRef.current = new Float32Array(count)
    velocitiesRef.current = new Float32Array(count)
    
    const palette = [
      new THREE.Color("#d4723a"),
      new THREE.Color("#4aa686"),
      new THREE.Color("#f5a61a"),
      new THREE.Color("#426e9e"),
    ]
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const radius = 3 + Math.random() * 10
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      
      positionsRef.current[i3] = radius * Math.sin(phi) * Math.cos(theta)
      positionsRef.current[i3 + 1] = (Math.random() - 0.5) * 14
      positionsRef.current[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
      
      const color = palette[Math.floor(Math.random() * palette.length)]
      colorsRef.current[i3] = color.r
      colorsRef.current[i3 + 1] = color.g
      colorsRef.current[i3 + 2] = color.b
      
      sizesRef.current[i] = 0.2 + Math.random() * 0.4
      velocitiesRef.current[i] = (Math.random() - 0.5) * 0.01
    }
  }

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positionsRef.current!, 3]} count={count} usage={THREE.DynamicDrawUsage} />
        <bufferAttribute attach="attributes-color" args={[colorsRef.current!, 3]} count={count} />
        <bufferAttribute attach="attributes-size" args={[sizesRef.current!, 1]} count={count} />
      </bufferGeometry>
      <pointsMaterial
        size={1}
        vertexColors
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// ============================================
// HERO SCENE — Clean Structural Blueprint Environment
// ============================================

export function HeroScene() {
  const structures = useMemo(() => [
    {
      position: [-4.5, 1, -3] as [number, number, number],
      scale: 1.3,
      type: "tower" as const,
      color: "#d4723a",
      rotationSpeed: [0.015, 0.03, 0.01] as [number, number, number],
      floatAmplitude: 0.25,
      floatSpeed: 0.4,
      index: 0,
    },
    {
      position: [4, 0.3, 2.5] as [number, number, number],
      scale: 1,
      type: "bridge" as const,
      color: "#d4723a",
      rotationSpeed: [0.03, 0.015, 0.02] as [number, number, number],
      floatAmplitude: 0.18,
      floatSpeed: 0.6,
      index: 1,
    },
    {
      position: [-3, -0.5, 3.5] as [number, number, number],
      scale: 0.85,
      type: "frame" as const,
      color: "#d4723a",
      rotationSpeed: [0.01, 0.05, 0.02] as [number, number, number],
      floatAmplitude: 0.2,
      floatSpeed: 0.5,
      index: 2,
    },
    {
      position: [4.5, 1, -2] as [number, number, number],
      scale: 0.7,
      type: "truss" as const,
      color: "#d4723a",
      rotationSpeed: [0.05, 0.025, 0.03] as [number, number, number],
      floatAmplitude: 0.15,
      floatSpeed: 0.7,
      index: 3,
    },
  ], [])

  return (
    <Canvas
      camera={{ position: [0, 1.2, 8.5], fov: 38 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
    >
      <color attach="background" args={["#0a0d12"]} />
      
      <fog attach="fog" args={["#0a0d12", 10, 45]} />
      
      {/* Lighting — Clean Construction Site Lighting */}
      <ambientLight intensity={0.35} color="#2a2420" />
      <directionalLight
        position={[10, 18, 8]}
        intensity={1.5}
        color="#fff8f0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={40}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
        shadow-bias={-0.0001}
      />
      <directionalLight position={[-8, 10, -6]} intensity={0.4} color="#d4723a" />
      <pointLight position={[0, 6, 0]} intensity={0.5} color="#d4723a" distance={20} decay={2} />
      <pointLight position={[5, -1, 5]} intensity={0.25} color="#4aa686" distance={15} decay={2} />
      <pointLight position={[-5, -1, -5]} intensity={0.2} color="#f5a61a" distance={15} decay={2} />
      
      {/* Blueprint Grid Floor */}
      <BlueprintGrid size={25} divisions={25} color="#d4723a" opacity={0.08} />
      
      {/* Minimal Particle Field */}
      <ParticleField count={600} />
      
      {/* Floating Structural Elements */}
      {structures.map((obj, i) => (
        <FloatingStructure key={i} {...obj} />
      ))}
      
      {/* Orbit Controls */}
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={6}
        maxDistance={28}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.2}
        autoRotate
        autoRotateSpeed={0.1}
      />
    </Canvas>
  )
}

// ============================================
// PROJECT CARD 3D PREVIEW — Clean Structural Miniatures
// ============================================

interface ProjectPreviewProps {
  type: "sthapati" | "nirman" | "marg" | "setu"
  className?: string
}

export function ProjectPreview({ type, className }: ProjectPreviewProps) {
  const groupRef = useRef<THREE.Group>(null)
  const timeRef = useRef(0)
  const [hovered, setHovered] = useState(false)

  const configs = {
    sthapati: {
      color: "#d4723a",
      accent: "#f5a61a",
      structures: [
        { type: "tower" as const, pos: [0, 0, 0] as [number, number, number], scale: 1.1 },
      ],
    },
    nirman: {
      color: "#426e9e",
      accent: "#4aa686",
      structures: [
        { type: "frame" as const, pos: [0, 0, 0] as [number, number, number], scale: 1.1 },
      ],
    },
    marg: {
      color: "#f5a61a",
      accent: "#d4723a",
      structures: [
        { type: "bridge" as const, pos: [0, 0, 0] as [number, number, number], scale: 1.3 },
      ],
    },
    setu: {
      color: "#4aa686",
      accent: "#f5a61a",
      structures: [
        { type: "bridge" as const, pos: [0, 0, 0] as [number, number, number], scale: 1.2 },
        { type: "frame" as const, pos: [0, -0.6, 0] as [number, number, number], scale: 0.7 },
      ],
    },
  }

  const config = configs[type]

  useFrame(() => {
    timeRef.current += 1 / 60
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(timeRef.current * 0.35) * 0.2
      groupRef.current.rotation.x = Math.cos(timeRef.current * 0.2) * 0.08
      if (hovered) {
        groupRef.current.scale.lerp(new THREE.Vector3(1.06, 1.06, 1.06), 0.08)
      } else {
        groupRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.08)
      }
    }
  })

  return (
    <Canvas
      camera={{ position: [0, 0.3, 3.2], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%", borderRadius: "12px" }}
      className={cn("block", className)}
    >
      <color attach="background" args={["transparent"]} />
      
      <ambientLight intensity={0.5} color="#2a2420" />
      <directionalLight position={[2, 4, 3]} intensity={2} color="#fff8f0" />
      <pointLight position={[-2, 2, 2]} intensity={1.5} color={config.accent} />
      
      <group ref={groupRef}>
        {config.structures.map((struct, i) => (
          <FloatingStructure
            key={i}
            position={struct.pos}
            scale={struct.scale}
            type={struct.type}
            color={config.color}
            floatAmplitude={0}
            floatSpeed={0}
            index={i}
          />
        ))}
      </group>
      
      <Html
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        style={{ position: "absolute", inset: 0, zIndex: 10 }}
      >
        <div style={{ width: "100%", height: "100%" }} />
      </Html>
    </Canvas>
  )
}

// ============================================
// SKILL ORB — Clean Structural Nodes
// ============================================

interface SkillOrbProps {
  name: string
  level: number
  color: string
  index: number
  total: number
}

export function SkillOrb({ name, level, color, index, total }: SkillOrbProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const timeRef = useRef(0)
  const angle = (index / total) * Math.PI * 2
  const radius = 3.2

  useFrame(() => {
    timeRef.current += 1 / 60
    if (!meshRef.current) return
    
    meshRef.current.position.x = Math.cos(angle + timeRef.current * 0.1) * radius
    meshRef.current.position.z = Math.sin(angle + timeRef.current * 0.1) * radius
    meshRef.current.position.y = Math.sin(timeRef.current * 0.5 + index) * 0.3
    
    meshRef.current.rotation.y += 0.002
    meshRef.current.rotation.x += 0.0015
    
    const targetScale = hovered ? 1.2 : 1
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08)
  })

  return (
    <group>
      {/* Orbital Ring */}
      <mesh
        position={[-Math.cos(angle) * radius * 0.04, 0, -Math.sin(angle) * radius * 0.04]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={level}
      >
        <torusGeometry args={[radius, 0.012, 12, 96]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.12}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      
      {/* Orb */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.5, 28, 28]} />
        <meshBasicMaterial 
          color={color} 
          transparent 
          opacity={0.9} 
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      
      {/* Level Ring */}
      <mesh
        position={[-Math.cos(angle) * radius * 0.1, 0, -Math.sin(angle) * radius * 0.1]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={level}
      >
        <torusGeometry args={[0.58, 0.018, 12, 48]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      
      {/* Label */}
      <Html
        transform
        position={[0, -1.1, 0]}
        style={{ pointerEvents: "none" }}
      >
        <motion.div
          className="text-center text-xs font-medium text-white/55 whitespace-nowrap"
          style={{ textShadow: "0 0 12px currentColor" }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.08 }}
        >
          {name}
        </motion.div>
      </Html>
    </group>
  )
}

// ============================================
// SKILLS CONSTELLATION — Clean Structural Network
// ============================================

export function SkillsConstellation() {
  const skills = useMemo(() => [
    { name: "C / C++", level: 0.95, color: "#d4723a" },
    { name: "Python", level: 0.9, color: "#426e9e" },
    { name: "Java", level: 0.9, color: "#4aa686" },
    { name: "TypeScript", level: 0.95, color: "#f5a61a" },
    { name: "Go", level: 0.85, color: "#4aa686" },
    { name: "Rust", level: 0.8, color: "#d4723a" },
    { name: "Next.js / React", level: 0.95, color: "#4aa686" },
    { name: "Tailwind CSS", level: 0.95, color: "#f5a61a" },
    { name: "WebGPU / WGSL", level: 0.85, color: "#d4723a" },
    { name: "WebRTC", level: 0.85, color: "#4aa686" },
    { name: "PostgreSQL", level: 0.8, color: "#426e9e" },
    { name: "GraphQL", level: 0.8, color: "#f5a61a" },
    { name: "Docker", level: 0.75, color: "#426e9e" },
    { name: "Kubernetes", level: 0.7, color: "#426e9e" },
    { name: "Redis", level: 0.8, color: "#d4723a" },
    { name: "Framer Motion", level: 0.9, color: "#f5a61a" },
    { name: "Testing", level: 0.75, color: "#4aa686" },
  ], [])

  return (
    <Canvas
      camera={{ position: [0, 1.2, 9], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%", minHeight: "480px" }}
    >
      <color attach="background" args={["transparent"]} />
      <fog attach="fog" args={["#0a0d12", 8, 32]} />
      
      <ambientLight intensity={0.35} color="#2a2420" />
      <directionalLight position={[6, 12, 6]} intensity={1} color="#fff8f0" />
      <pointLight position={[0, 0, 0]} intensity={0.35} color="#d4723a" distance={18} />
      
      {/* Center Core — Foundation */}
      <mesh position={[0, 0, 0]} scale={0.9}>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshBasicMaterial
          color="#d4723a"
          transparent
          opacity={0.18}
          wireframe
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      
      {/* Skill Orbs — Structural Nodes */}
      {skills.map((skill, i) => (
        <SkillOrb key={skill.name} index={i} total={skills.length} {...skill} />
      ))}
      
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={5}
        maxDistance={22}
        enableDamping
        autoRotate
        autoRotateSpeed={0.08}
      />
    </Canvas>
  )
}