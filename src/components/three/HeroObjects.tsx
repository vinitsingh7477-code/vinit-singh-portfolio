"use client"

import { useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Html, OrbitControls } from "@react-three/drei"
import { motion } from "framer-motion"
import * as THREE from "three"
import { cn } from "@/lib/utils"

// ============================================
// SHADERS
// ============================================

const vertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  
  uniform float uTime;
  uniform float uNoiseScale;
  uniform float uDisplacement;
  
  // Simplex 3D Noise
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
  
  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    
    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    
    float n_ = 1.0/7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }
  
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    
    vec3 displacedPosition = position + normal * snoise(position * uNoiseScale + uTime * 0.3) * uDisplacement;
    vWorldPosition = (modelMatrix * vec4(displacedPosition, 1.0)).xyz;
    
    gl_Position = projectionMatrix * viewMatrix * vec4(displacedPosition, 1.0);
  }
`

const fragmentShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uIridescence;
  uniform float uRoughness;
  uniform float uMetalness;
  
  // Fresnel effect
  float fresnel(vec3 viewDir, vec3 normal, float power) {
    return pow(1.0 - max(dot(viewDir, normal), 0.0), power);
  }
  
  // Iridescence (thin film interference)
  vec3 iridescence(float thickness, vec3 viewDir, vec3 normal) {
    float cosTheta = dot(viewDir, normal);
    float sinTheta = sqrt(1.0 - cosTheta * cosTheta);
    float n = 1.33; // refractive index
    float phase = 2.0 * 3.14159 * n * thickness * cosTheta;
    
    vec3 color = vec3(0.0);
    color.r = sin(phase + 0.0) * 0.5 + 0.5;
    color.g = sin(phase + 2.094) * 0.5 + 0.5;
    color.b = sin(phase + 4.188) * 0.5 + 0.5;
    return color;
  }
  
  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPosition);
    float fresnelTerm = fresnel(viewDir, vNormal, 3.0);
    
    // Base color with gradient
    float gradient = vUv.y * 0.5 + vWorldPosition.y * 0.1;
    vec3 baseColor = mix(uColorA, uColorB, gradient);
    baseColor = mix(baseColor, uColorC, sin(uTime * 0.5 + vWorldPosition.x * 2.0) * 0.5 + 0.5);
    
    // Iridescence
    float thickness = 200.0 + sin(vWorldPosition.x * 5.0 + uTime) * 100.0;
    vec3 iridescentColor = iridescence(thickness, viewDir, vNormal) * uIridescence * fresnelTerm;
    
    // Rim lighting
    vec3 rimColor = vec3(1.0, 0.9, 0.7) * fresnelTerm * 0.4;
    
    // Subsurface scattering simulation
    float sss = pow(1.0 - max(dot(-viewDir, vNormal), 0.0), 2.0) * 0.15;
    vec3 sssColor = uColorC * sss;
    
    vec3 finalColor = baseColor + iridescentColor + rimColor + sssColor;
    
    // Gamma correction
    finalColor = pow(finalColor, vec3(1.0/2.2));
    
    gl_FragColor = vec4(finalColor, 1.0);
  }
`

// ============================================
// CUSTOM MATERIALS
// ============================================

interface PremiumMaterialProps {
  colorA?: THREE.ColorRepresentation
  colorB?: THREE.ColorRepresentation
  colorC?: THREE.ColorRepresentation
  noiseScale?: number
  displacement?: number
  iridescence?: number
  roughness?: number
  metalness?: number
}

export function PremiumMaterial({
  colorA = "#0a0f1a",
  colorB = "#1a2a4a",
  colorC = "#00d4ff",
  noiseScale = 1.5,
  displacement = 0.15,
  iridescence = 0.6,
  roughness = 0.1,
  metalness = 0.8,
}: PremiumMaterialProps) {
  const timeRef = useRef(0)
  const materialRef = useRef<THREE.ShaderMaterial | null>(null)

  // Use a primitive to hold the shader material and update it
  return (
    <primitive
      ref={materialRef}
      object={new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uNoiseScale: { value: noiseScale },
          uDisplacement: { value: displacement },
          uColorA: { value: new THREE.Color(colorA) },
          uColorB: { value: new THREE.Color(colorB) },
          uColorC: { value: new THREE.Color(colorC) },
          uIridescence: { value: iridescence },
          uRoughness: { value: roughness },
          uMetalness: { value: metalness },
        },
        transparent: true,
        side: THREE.DoubleSide,
      })}
    >
      {(material: THREE.ShaderMaterial) => {
        useFrame(() => {
          material.uniforms.uTime.value = timeRef.current
          timeRef.current += 1 / 60
        })
        return null
      }}
    </primitive>
  )
}

// ============================================
// GEOMETRIC OBJECTS
// ============================================

interface FloatingObjectProps {
  position: [number, number, number]
  scale?: number
  geometryType: "icosahedron" | "octahedron" | "tetrahedron" | "torus" | "sphere"
  colorA?: string
  colorB?: string
  colorC?: string
  rotationSpeed?: [number, number, number]
  floatAmplitude?: number
  floatSpeed?: number
  index: number
}

const geometries = {
  icosahedron: new THREE.IcosahedronGeometry(1, 1),
  octahedron: new THREE.OctahedronGeometry(1, 1),
  tetrahedron: new THREE.TetrahedronGeometry(1, 1),
  torus: new THREE.TorusGeometry(1, 0.35, 16, 32),
  sphere: new THREE.SphereGeometry(1, 32, 32),
}

function FloatingObject({
  position,
  scale = 1,
  geometryType,
  colorA,
  colorB,
  colorC,
  rotationSpeed = [0.1, 0.2, 0.05] as [number, number, number],
  floatAmplitude = 0.5,
  floatSpeed = 1,
  index,
}: FloatingObjectProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const basePosition = useRef<[number, number, number]>(position)
  const timeRef = useRef(0)

  useFrame(() => {
    if (!meshRef.current) return
    
    timeRef.current += 1 / 60
    
    // Floating animation
    meshRef.current.position.y = basePosition.current[1] + Math.sin(timeRef.current * floatSpeed + index) * floatAmplitude
    meshRef.current.position.x = basePosition.current[0] + Math.cos(timeRef.current * floatSpeed * 0.7 + index * 2) * floatAmplitude * 0.3
    meshRef.current.position.z = basePosition.current[2] + Math.sin(timeRef.current * floatSpeed * 1.3 + index * 3) * floatAmplitude * 0.2
    
    // Rotation
    meshRef.current.rotation.x += rotationSpeed[0] * 0.01
    meshRef.current.rotation.y += rotationSpeed[1] * 0.01
    meshRef.current.rotation.z += rotationSpeed[2] * 0.01
    
    // Hover scale
    const targetScale = hovered ? scale * 1.15 : scale
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
  })

  return (
    <mesh
      ref={meshRef}
      position={position}
      scale={scale}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      castShadow
      receiveShadow
    >
      <primitive object={geometries[geometryType]} />
      <PremiumMaterial
        colorA={colorA}
        colorB={colorB}
        colorC={colorC}
        noiseScale={1.2 + index * 0.3}
        displacement={0.12 + index * 0.03}
        iridescence={0.5 + index * 0.1}
      />
    </mesh>
  )
}

// ============================================
// PARTICLE FIELD
// ============================================

function ParticleField({ count = 2000 }: { count?: number }) {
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
      
      // Subtle orbital motion
      const radius = Math.sqrt(positions[i3] ** 2 + positions[i3 + 2] ** 2)
      const angle = Math.atan2(positions[i3 + 2], positions[i3]) + 0.0001 * (1 + radius * 0.1)
      
      positions[i3] = Math.cos(angle) * radius
      positions[i3 + 2] = Math.sin(angle) * radius
      
      // Vertical drift
      positions[i3 + 1] += velocities[i]
      if (positions[i3 + 1] > 15) positions[i3 + 1] = -15
      if (positions[i3 + 1] < -15) positions[i3 + 1] = 15
      
      // Size pulsing
      sizes[i] = 0.5 + Math.sin(timeRef.current * 2 + i * 0.1) * 0.3
    }
    
    pointsRef.current.geometry.attributes.position.needsUpdate = true
    if (pointsRef.current.geometry.attributes.size) {
      pointsRef.current.geometry.attributes.size.needsUpdate = true
    }
  })

  // Initialize particles
  if (!positionsRef.current) {
    positionsRef.current = new Float32Array(count * 3)
    colorsRef.current = new Float32Array(count * 3)
    sizesRef.current = new Float32Array(count)
    velocitiesRef.current = new Float32Array(count)
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const radius = 5 + Math.random() * 15
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      
      positionsRef.current[i3] = radius * Math.sin(phi) * Math.cos(theta)
      positionsRef.current[i3 + 1] = (Math.random() - 0.5) * 30
      positionsRef.current[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
      
      // Color gradient
      const color = new THREE.Color()
      color.setHSL(0.55 + Math.random() * 0.15, 0.8, 0.4 + Math.random() * 0.3)
      colorsRef.current[i3] = color.r
      colorsRef.current[i3 + 1] = color.g
      colorsRef.current[i3 + 2] = color.b
      
      sizesRef.current[i] = 0.3 + Math.random() * 0.7
      velocitiesRef.current[i] = (Math.random() - 0.5) * 0.02
    }
  }

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positionsRef.current!, 3]} count={count} usage={THREE.DynamicDrawUsage} />
        <bufferAttribute attach="attributes-color" args={[colorsRef.current!, 3]} count={count} />
        <bufferAttribute attach="attributes-size" args={[sizesRef.current!, 1]} count={count} />
      </bufferGeometry>
      <pointsMaterial
        size={1}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// ============================================
// GRID GROUND
// ============================================

function GridGround() {
  const timeRef = useRef(0)
  const materialRef = useRef<THREE.ShaderMaterial>(null)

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
    
    void main() {
      float gridSize = 2.0;
      vec2 grid = abs(fract(vWorldPosition.xz / gridSize) - 0.5);
      float line = step(max(grid.x, grid.y), 0.02);
      
      // Animated glow lines
      float pulse = sin(vWorldPosition.x * 0.5 + uTime) * 0.5 + 0.5;
      float pulse2 = sin(vWorldPosition.z * 0.5 - uTime * 0.7) * 0.5 + 0.5;
      float glow = smoothstep(0.02, 0.08, max(grid.x, grid.y)) * (pulse * pulse2) * 0.3;
      
      vec3 color = mix(vec3(0.02, 0.05, 0.1), vec3(0.0, 0.5, 1.0), line + glow);
      float alpha = line * 0.8 + glow * 0.4;
      
      // Fade with distance
      float dist = length(vWorldPosition.xz);
      alpha *= smoothstep(30.0, 10.0, dist);
      
      gl_FragColor = vec4(color, alpha);
    }
  `

  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -3, 0]}
      scale={50}
    >
      <planeGeometry />
      <primitive
        ref={materialRef}
        object={new THREE.ShaderMaterial({
          vertexShader: gridVertexShader,
          fragmentShader: gridFragmentShader,
          uniforms: { uTime: { value: 0 } },
          transparent: true,
          side: THREE.DoubleSide,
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

// ============================================
// HERO SCENE
// ============================================

export function HeroScene() {
  const objects = [
    {
      position: [-4, 1, -2] as [number, number, number],
      scale: 1.8,
      geometryType: "icosahedron" as const,
      colorA: "#0a1628",
      colorB: "#1a3a5c",
      colorC: "#00d4ff",
      rotationSpeed: [0.08, 0.15, 0.03] as [number, number, number],
      floatAmplitude: 0.6,
      floatSpeed: 0.8,
      index: 0,
    },
    {
      position: [3.5, 0.5, 1.5] as [number, number, number],
      scale: 1.3,
      geometryType: "octahedron" as const,
      colorA: "#1a0a28",
      colorB: "#3a1a5c",
      colorC: "#d400ff",
      rotationSpeed: [0.12, 0.05, 0.1] as [number, number, number],
      floatAmplitude: 0.4,
      floatSpeed: 1.2,
      index: 1,
    },
    {
      position: [-2, -0.5, 3] as [number, number, number],
      scale: 1.1,
      geometryType: "tetrahedron" as const,
      colorA: "#0a281a",
      colorB: "#1a5c3a",
      colorC: "#00ff88",
      rotationSpeed: [0.05, 0.18, 0.08] as [number, number, number],
      floatAmplitude: 0.5,
      floatSpeed: 1,
      index: 2,
    },
    {
      position: [4.5, 2, -1] as [number, number, number],
      scale: 0.9,
      geometryType: "torus" as const,
      colorA: "#281a0a",
      colorB: "#5c3a1a",
      colorC: "#ffaa00",
      rotationSpeed: [0.2, 0.1, 0.15] as [number, number, number],
      floatAmplitude: 0.3,
      floatSpeed: 1.5,
      index: 3,
    },
  ]

  return (
    <Canvas
      camera={{ position: [0, 1.5, 8], fov: 45 }}
      shadows
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
    >
      <color attach="background" args={["#050810"]} />
      
      <fog attach="fog" args={["#050810", 5, 35]} />
      
      {/* Lights */}
      <ambientLight intensity={0.3} color="#2a3a5a" />
      <directionalLight
        position={[10, 15, 10]}
        intensity={2}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
        shadow-bias={-0.0001}
      />
      <directionalLight position={[-10, 10, -5]} intensity={0.8} color="#00d4ff" />
      <pointLight position={[0, 5, 0]} intensity={1} color="#d400ff" distance={20} decay={2} />
      <pointLight position={[5, -2, 5]} intensity={0.5} color="#00ff88" distance={15} decay={2} />
      
      {/* Grid Ground */}
      <GridGround />
      
      {/* Particle Field */}
      <ParticleField count={1500} />
      
      {/* Floating Objects */}
      {objects.map((obj, i) => (
        <FloatingObject key={i} {...obj} />
      ))}
      
      {/* Orbit Controls for desktop */}
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={5}
        maxDistance={20}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.3}
        autoRotate
        autoRotateSpeed={0.2}
      />
    </Canvas>
  )
}

// ============================================
// ANIMATED PROJECT PREVIEW GROUP
// ============================================

interface AnimatedPreviewGroupProps {
  config: {
    colorA: string
    colorB: string
    colorC: string
    objects: Array<{
      type: string
      pos: [number, number, number]
      scale: number[]
    }>
  }
  hovered: boolean
}

function AnimatedPreviewGroup({ config, hovered }: AnimatedPreviewGroupProps) {
  const groupRef = useRef<THREE.Group>(null)
  const timeRef = useRef(0)

  useFrame(() => {
    timeRef.current += 1 / 60
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(timeRef.current * 0.5) * 0.3
      groupRef.current.rotation.x = Math.cos(timeRef.current * 0.3) * 0.15
      if (hovered) {
        groupRef.current.scale.lerp(new THREE.Vector3(1.1, 1.1, 1.1), 0.1)
      } else {
        groupRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1)
      }
    }
  })

  const createGeometry = (obj: any) => {
    switch (obj.type) {
      case "box":
        return <boxGeometry args={obj.scale} />
      case "cylinder":
        return <cylinderGeometry args={[obj.scale[0], obj.scale[1], obj.scale[2], 32]} />
      case "torus":
        return <torusGeometry args={[obj.scale[0], obj.scale[1], 16, 32]} />
      case "circle":
        return <circleGeometry args={[obj.scale[0], 32]} />
      case "triangle":
        return <circleGeometry args={[obj.scale[0], 3]} />
      default:
        return <boxGeometry args={[1, 1, 1]} />
    }
  }

  return (
    <group ref={groupRef}>
      {config.objects.map((obj, i) => (
        <mesh
          key={i}
          position={obj.pos}
          rotation={obj.type === "torus" ? [Math.PI / 2, 0, 0] : [0, 0, 0]}
          castShadow
          receiveShadow
        >
          {createGeometry(obj)}
          <PremiumMaterial
            colorA={config.colorA}
            colorB={config.colorB}
            colorC={config.colorC}
            noiseScale={1.0}
            displacement={0.05}
            iridescence={0.3}
            roughness={0.2}
            metalness={0.6}
          />
        </mesh>
      ))}
    </group>
  )
}

// ============================================
// PROJECT CARD 3D PREVIEW
// ============================================

interface ProjectPreviewProps {
  type: "ecommerce" | "dashboard" | "mobile" | "api" | "realtime" | "design"
  className?: string
}

export function ProjectPreview({ type, className }: ProjectPreviewProps) {
  const [hovered, setHovered] = useState(false)

  const configs = {
    ecommerce: {
      colorA: "#0a1a2e",
      colorB: "#16213e",
      colorC: "#0f3460",
      accent: "#e94560",
      objects: [
        { type: "box", pos: [0, 0, 0] as [number, number, number], scale: [2, 1.5, 0.1] },
        { type: "box", pos: [-0.7, 0.4, 0.15] as [number, number, number], scale: [0.5, 0.3, 0.05] },
        { type: "box", pos: [0.7, 0.4, 0.15] as [number, number, number], scale: [0.5, 0.3, 0.05] },
        { type: "box", pos: [0, -0.3, 0.15] as [number, number, number], scale: [1.2, 0.15, 0.05] },
        { type: "cylinder", pos: [0, -0.7, 0] as [number, number, number], scale: [0.15, 0.15, 0.1] },
      ],
    },
    dashboard: {
      colorA: "#0d1b2a",
      colorB: "#1b263b",
      colorC: "#415a77",
      accent: "#00b4d8",
      objects: [
        { type: "box", pos: [0, 0, 0] as [number, number, number], scale: [2.2, 1.6, 0.1] },
        { type: "box", pos: [-0.9, 0.6, 0.1] as [number, number, number], scale: [0.6, 0.2, 0.05] },
        { type: "box", pos: [-0.9, 0.2, 0.1] as [number, number, number], scale: [0.6, 0.12, 0.05] },
        { type: "box", pos: [-0.9, -0.1, 0.1] as [number, number, number], scale: [0.6, 0.12, 0.05] },
        { type: "box", pos: [0, 0.4, 0.1] as [number, number, number], scale: [0.9, 0.5, 0.05] },
        { type: "box", pos: [0, -0.3, 0.1] as [number, number, number], scale: [0.9, 0.5, 0.05] },
      ],
    },
    mobile: {
      colorA: "#1a1a2e",
      colorB: "#16213e",
      colorC: "#0f3460",
      accent: "#e94560",
      objects: [
        { type: "box", pos: [0, 0, 0] as [number, number, number], scale: [0.8, 1.6, 0.12] },
        { type: "box", pos: [0, 0.6, 0.1] as [number, number, number], scale: [0.6, 0.1, 0.03] },
        { type: "box", pos: [0, 0.3, 0.1] as [number, number, number], scale: [0.5, 0.3, 0.03] },
        { type: "box", pos: [0, -0.1, 0.1] as [number, number, number], scale: [0.6, 0.4, 0.03] },
        { type: "box", pos: [0, -0.55, 0.1] as [number, number, number], scale: [0.3, 0.08, 0.03] },
      ],
    },
    api: {
      colorA: "#0a1628",
      colorB: "#1a3a5c",
      colorC: "#00d4ff",
      accent: "#00ffff",
      objects: [
        { type: "cylinder", pos: [-1.2, 0, 0] as [number, number, number], scale: [0.4, 0.8, 0.4] },
        { type: "cylinder", pos: [0, 0, 0] as [number, number, number], scale: [0.4, 1.2, 0.4] },
        { type: "cylinder", pos: [1.2, 0, 0] as [number, number, number], scale: [0.4, 0.6, 0.4] },
        { type: "torus", pos: [-1.2, 0, 0.6] as [number, number, number], scale: [0.2, 0.05] },
        { type: "torus", pos: [0, 0, 0.8] as [number, number, number], scale: [0.2, 0.05] },
        { type: "torus", pos: [1.2, 0, 0.5] as [number, number, number], scale: [0.2, 0.05] },
      ],
    },
    realtime: {
      colorA: "#0a1a0a",
      colorB: "#1a3a1a",
      colorC: "#00ff88",
      accent: "#00ff88",
      objects: [
        { type: "box", pos: [0, 0, 0] as [number, number, number], scale: [2.5, 0.1, 1.5] },
        { type: "box", pos: [-1, 0.4, 0] as [number, number, number], scale: [0.4, 0.8, 0.1] },
        { type: "box", pos: [-0.3, 0.4, 0] as [number, number, number], scale: [0.4, 0.5, 0.1] },
        { type: "box", pos: [0.4, 0.4, 0] as [number, number, number], scale: [0.4, 1.1, 0.1] },
        { type: "box", pos: [1.1, 0.4, 0] as [number, number, number], scale: [0.4, 0.7, 0.1] },
      ],
    },
    design: {
      colorA: "#1a0a28",
      colorB: "#3a1a5c",
      colorC: "#d400ff",
      accent: "#ff00ff",
      objects: [
        { type: "box", pos: [0, 0, 0] as [number, number, number], scale: [1.8, 1.8, 0.1] },
        { type: "circle", pos: [0, 0, 0.15] as [number, number, number], scale: [0.7] },
        { type: "circle", pos: [-0.5, 0.5, 0.2] as [number, number, number], scale: [0.25] },
        { type: "circle", pos: [0.5, -0.5, 0.2] as [number, number, number], scale: [0.25] },
        { type: "triangle", pos: [0, 0.7, 0.2] as [number, number, number], scale: [0.3] },
      ],
    },
  }

  const config = configs[type]

  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%", borderRadius: "12px" }}
      className={cn("block", className)}
    >
      <color attach="background" args={["transparent"]} />
      
      <ambientLight intensity={0.5} color="#ffffff" />
      <directionalLight position={[2, 3, 4]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-2, 2, 2]} intensity={1} color={config.accent} />
      
      <AnimatedPreviewGroup config={config} hovered={hovered} />
      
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
// SKILL ORB
// ============================================

interface SkillOrbProps {
  name: string
  level: number // 0-1
  color: string
  index: number
  total: number
}

export function SkillOrb({ name, level, color, index, total }: SkillOrbProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const timeRef = useRef(0)
  const angle = (index / total) * Math.PI * 2
  const radius = 3

  useFrame(() => {
    timeRef.current += 1 / 60
    if (!meshRef.current) return
    
    // Orbital motion
    meshRef.current.position.x = Math.cos(angle + timeRef.current * 0.15) * radius
    meshRef.current.position.z = Math.sin(angle + timeRef.current * 0.15) * radius
    meshRef.current.position.y = Math.sin(timeRef.current * 0.8 + index) * 0.3
    
    // Rotation
    meshRef.current.rotation.y += 0.005
    meshRef.current.rotation.x += 0.003
    
    // Pulse on hover
    const targetScale = hovered ? 1.3 : 1
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
  })

  return (
    <group>
      {/* Orb */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        castShadow
      >
        <sphereGeometry args={[0.5, 32, 32]} />
        <PremiumMaterial
          colorA={color}
          colorB={color}
          colorC="#ffffff"
          noiseScale={2.0}
          displacement={0.1 * level}
          iridescence={0.7}
          roughness={0.05}
          metalness={0.9}
        />
      </mesh>
      
      {/* Level Ring */}
      <mesh
        position={[-Math.cos(angle) * radius * 0.1, 0, -Math.sin(angle) * radius * 0.1]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={level}
      >
        <torusGeometry args={[0.55, 0.02, 16, 64]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      
      {/* Label */}
      <Html
        transform
        position={[0, -1, 0]}
        style={{ pointerEvents: "none" }}
      >
        <motion.div
          className="text-center text-xs font-medium text-white/70 whitespace-nowrap"
          style={{ textShadow: "0 0 20px currentColor" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          {name}
        </motion.div>
      </Html>
    </group>
  )
}

// ============================================
// SKILLS CONSTELLATION
// ============================================

export function SkillsConstellation() {
  const skills = [
    { name: "React", level: 0.95, color: "#61dafb" },
    { name: "TypeScript", level: 0.9, color: "#3178c6" },
    { name: "Next.js", level: 0.9, color: "#000000" },
    { name: "Three.js", level: 0.85, color: "#000000" },
    { name: "Node.js", level: 0.85, color: "#339933" },
    { name: "PostgreSQL", level: 0.8, color: "#4169e1" },
    { name: "GraphQL", level: 0.8, color: "#e10098" },
    { name: "Docker", level: 0.75, color: "#2496ed" },
    { name: "AWS", level: 0.7, color: "#ff9900" },
    { name: "Tailwind", level: 0.95, color: "#06b6d4" },
    { name: "Framer Motion", level: 0.9, color: "#0055ff" },
    { name: "Testing", level: 0.75, color: "#c21325" },
  ]

  return (
    <Canvas
      camera={{ position: [0, 1, 8], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%", minHeight: "500px" }}
    >
      <color attach="background" args={["transparent"]} />
      <fog attach="fog" args={["#050810", 5, 25]} />
      
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 10, 5]} intensity={1.5} />
      <pointLight position={[0, 0, 0]} intensity={0.5} color="#61dafb" distance={15} />
      
      {/* Center Core */}
      <mesh position={[0, 0, 0]} scale={0.8}>
        <icosahedronGeometry args={[1, 1]} />
        <PremiumMaterial
          colorA="#0a0f1a"
          colorB="#1a2a4a"
          colorC="#00d4ff"
          noiseScale={1.5}
          displacement={0.2}
          iridescence={0.8}
        />
      </mesh>
      
      {/* Skill Orbs */}
      {skills.map((skill, i) => (
        <SkillOrb key={skill.name} index={i} total={skills.length} {...skill} />
      ))}
      
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={5}
        maxDistance={20}
        enableDamping
        autoRotate
        autoRotateSpeed={0.15}
      />
    </Canvas>
  )
}