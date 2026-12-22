"use client"

import { useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Html, OrbitControls } from "@react-three/drei"
import { motion } from "framer-motion"
import * as THREE from "three"
import { cn } from "@/lib/utils"

// ============================================
// SHADERS — Structural Wireframe / Blueprint Aesthetic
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
    float n = 1.33;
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
    
    float gradient = vUv.y * 0.5 + vWorldPosition.y * 0.1;
    vec3 baseColor = mix(uColorA, uColorB, gradient);
    baseColor = mix(baseColor, uColorC, sin(uTime * 0.5 + vWorldPosition.x * 2.0) * 0.5 + 0.5);
    
    float thickness = 200.0 + sin(vWorldPosition.x * 5.0 + uTime) * 100.0;
    vec3 iridescentColor = iridescence(thickness, viewDir, vNormal) * uIridescence * fresnelTerm;
    
    vec3 rimColor = vec3(1.0, 0.9, 0.7) * fresnelTerm * 0.4;
    
    float sss = pow(1.0 - max(dot(-viewDir, vNormal), 0.0), 2.0) * 0.15;
    vec3 sssColor = uColorC * sss;
    
    vec3 finalColor = baseColor + iridescentColor + rimColor + sssColor;
    
    finalColor = pow(finalColor, vec3(1.0/2.2));
    
    gl_FragColor = vec4(finalColor, 1.0);
  }
`

// Wireframe Shader — Blueprint Style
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
    
    // Grid pattern
    float grid = step(0.95, max(fract(vWorldPosition.x * 5.0), fract(vWorldPosition.y * 5.0), fract(vWorldPosition.z * 5.0)));
    
    // Animated scanline
    float scanline = sin(vWorldPosition.y * 10.0 - uTime * 2.0) * 0.5 + 0.5;
    float scan = smoothstep(0.5, 0.52, scanline) * 0.3;
    
    vec3 color = uColor * (grid * 0.8 + scan * 0.5 + fresnel * 0.3);
    float alpha = grid * 0.6 + scan * 0.4 + fresnel * 0.4;
    
    // Distance fade
    float dist = length(vWorldPosition);
    alpha *= smoothstep(25.0, 10.0, dist);
    
    gl_FragColor = vec4(color, alpha);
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
  colorA = "#0a0d12",
  colorB = "#141c28",
  colorC = "#d4723a",
  noiseScale = 1.5,
  displacement = 0.15,
  iridescence = 0.6,
  roughness = 0.1,
  metalness = 0.8,
}: PremiumMaterialProps) {
  const timeRef = useRef(0)
  const materialRef = useRef<THREE.ShaderMaterial | null>(null)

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

function WireframeMaterial({ color = "#d4723a", timeScale = 1 }: { color?: string; timeScale?: number }) {
  const timeRef = useRef(0)
  const materialRef = useRef<THREE.ShaderMaterial | null>(null)

  return (
    <primitive
      ref={materialRef}
      object={new THREE.ShaderMaterial({
        vertexShader: wireframeVertexShader,
        fragmentShader: wireframeFragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color(color) },
        },
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })}
    >
      {(material: THREE.ShaderMaterial) => {
        useFrame(() => {
          material.uniforms.uTime.value = timeRef.current
          timeRef.current += timeScale / 60
        })
        return null
      }}
    </primitive>
  )
}

// ============================================
// STRUCTURAL GEOMETRIES — Civil Engineering Aesthetic
// ============================================

// Truss Element — Basic structural member
function TrussElement({ 
  start = [0, 0, 0], 
  end = [1, 0, 0], 
  radius = 0.04, 
  color = "#d4723a",
  opacity = 0.6,
  animated = false 
}: { 
  start: [number, number, number]
  end: [number, number, number]
  radius?: number
  color?: string
  opacity?: number
  animated?: boolean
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
  
  // Calculate rotation to align cylinder with direction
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
      <cylinderGeometry args={[radius, radius, 1, 8, 1, true]} />
      <meshBasicMaterial 
        color={color} 
        transparent 
        opacity={opacity} 
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

// Node / Joint — Connection point
function StructuralNode({ 
  position = [0, 0, 0], 
  size = 0.08, 
  color = "#d4723a",
  opacity = 0.8,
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
      scaleRef.current = 1 + Math.sin(timeRef.current * 2) * 0.15
    }
  })

  return (
    <mesh
      position={position}
      scale={pulsing ? scaleRef.current : size}
    >
      <sphereGeometry args={[size, 16, 16]} />
      <meshBasicMaterial 
        color={color} 
        transparent 
        opacity={opacity} 
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

// Grid Floor — Blueprint Grid
function BlueprintGrid({ 
  size = 20, 
  divisions = 20, 
  color = "#d4723a",
  opacity = 0.15 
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
      position={[0, -2, 0]}
      scale={size}
    >
      <planeGeometry args={[size, size, divisions, divisions]} />
      <primitive
        ref={materialRef}
        object={new THREE.ShaderMaterial({
          vertexShader: `
            varying vec2 vUv;
            varying vec3 vWorldPosition;
            void main() {
              vUv = uv;
              vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
              gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: `
            varying vec2 vUv;
            varying vec3 vWorldPosition;
            uniform float uTime;
            uniform vec3 uColor;
            
            void main() {
              float gridSize = 1.0;
              vec2 grid = abs(fract(vWorldPosition.xz / gridSize) - 0.5);
              float line = step(max(grid.x, grid.y), 0.02);
              
              float pulse = sin(vWorldPosition.x * 2.0 + uTime) * 0.5 + 0.5;
              float pulse2 = sin(vWorldPosition.z * 2.0 - uTime * 1.5) * 0.5 + 0.5;
              float glow = smoothstep(0.02, 0.06, max(grid.x, grid.y)) * (pulse * pulse2) * 0.3;
              
              vec3 color = uColor * (line + glow);
              float alpha = (line * 0.8 + glow * 0.4);
              
              float dist = length(vWorldPosition.xz);
              alpha *= smoothstep(15.0, 5.0, dist);
              
              gl_FragColor = vec4(color, alpha * 0.3);
            }
          `,
          uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color("#d4723a") } },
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

// Floating Structural Elements
function FloatingStructure({
  position = [0, 0, 0] as [number, number, number],
  scale = 1,
  type = "truss",
  color = "#d4723a",
  rotationSpeed = [0.05, 0.1, 0.03] as [number, number, number],
  floatAmplitude = 0.3,
  floatSpeed = 0.7,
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
    
    // Subtle floating
    groupRef.current.position.y = basePosition.current[1] + Math.sin(timeRef.current * floatSpeed + index) * floatAmplitude
    groupRef.current.position.x = basePosition.current[0] + Math.cos(timeRef.current * floatSpeed * 0.7 + index * 2) * floatAmplitude * 0.2
    groupRef.current.position.z = basePosition.current[2] + Math.sin(timeRef.current * floatSpeed * 1.3 + index * 3) * floatAmplitude * 0.15
    
    // Slow rotation
    groupRef.current.rotation.x += rotationSpeed[0] * 0.005
    groupRef.current.rotation.y += rotationSpeed[1] * 0.005
    groupRef.current.rotation.z += rotationSpeed[2] * 0.005
  })

  // Generate structure geometry based on type
  const createStructure = () => {
    const elements = []
    const s = scale
    
    switch (type) {
      case "truss":
        // Warren truss pattern
        for (let i = 0; i < 4; i++) {
          const x = (i - 1.5) * s * 0.6
          elements.push(
            <TrussElement key={`v${i}`} start={[x, -s*0.5, 0]} end={[x, s*0.5, 0]} color="#d4723a" />
          )
          if (i < 3) {
            elements.push(
              <TrussElement key={`d${i}`} start={[(i-1.5)*s*0.6, -s*0.5, 0]} end={[(i-0.5)*s*0.6, s*0.5, 0]} color="#d4723a" />
            )
          }
        }
        // Top and bottom chords
        elements.push(
          <TrussElement start={[-1.5*s*0.6, -s*0.5, 0]} end={[1.5*s*0.6, -s*0.5, 0]} color="#d4723a" />
        )
        elements.push(
          <TrussElement start={[-1.5*s*0.6, s*0.5, 0]} end={[1.5*s*0.6, s*0.5, 0]} color="#d4723a" />
        )
        break
        
      case "frame":
        // Portal frame
        elements.push(
          <TrussElement start={[-s, -s, 0]} end={[-s, s, 0]} color="#d4723a" />,
          <TrussElement start={[s, -s, 0]} end={[s, s, 0]} color="#d4723a" />,
          <TrussElement start={[-s, s, 0]} end={[s, s, 0]} color="#d4723a" />,
          // Diagonals
          <TrussElement start={[-s, -s, 0]} end={[0, 0, 0]} color="#d4723a" />,
          <TrussElement start={[0, 0, 0]} end={[s, s, 0]} color="#d4723a" />,
        )
        break
        
      case "tower":
        // Lattice tower
        for (let level = 0; level < 4; level++) {
          const y = (level - 1.5) * s * 0.6
          const levelSize = s * (1 - level * 0.15)
          // Horizontal members
          elements.push(
            <TrussElement start={[-levelSize, y, -levelSize]} end={[levelSize, y, -levelSize]} color="#d4723a" />,
            <TrussElement start={[levelSize, y, -levelSize]} end={[levelSize, y, levelSize]} color="#d4723a" />,
            <TrussElement start={[levelSize, y, levelSize]} end={[-levelSize, y, levelSize]} color="#d4723a" />,
            <TrussElement start={[-levelSize, y, levelSize]} end={[-levelSize, y, -levelSize]} color="#d4723a" />,
          )
          // Verticals
          if (level < 3) {
            elements.push(
              <TrussElement start={[-levelSize, y, -levelSize]} end={[-levelSize*(1-0.15), y+s*0.6, -levelSize*(1-0.15)]} color="#d4723a" />,
              <TrussElement start={[levelSize, y, -levelSize]} end={[levelSize*(1-0.15), y+s*0.6, -levelSize*(1-0.15)]} color="#d4723a" />,
              <TrussElement start={[levelSize, y, levelSize]} end={[levelSize*(1-0.15), y+s*0.6, levelSize*(1-0.15)]} color="#d4723a" />,
              <TrussElement start={[-levelSize, y, levelSize]} end={[-levelSize*(1-0.15), y+s*0.6, levelSize*(1-0.15)]} color="#d4723a" />,
            )
          }
        }
        break
        
      case "bridge":
        // Cable-stayed bridge
        elements.push(
          // Deck
          <TrussElement start={[-s*2, 0, 0]} end={[s*2, 0, 0]} radius={0.03} color="#d4723a" />,
          // Tower
          <TrussElement start={[-s*0.5, -s, 0]} end={[-s*0.5, s, 0]} color="#d4723a" />,
          <TrussElement start={[s*0.5, -s, 0]} end={[s*0.5, s, 0]} color="#d4723a" />,
          // Cables
          <TrussElement start={[-s*0.5, s, 0]} end={[-s*1.5, 0, 0]} radius={0.015} color="#f5a61a" opacity={0.5} />,
          <TrussElement start={[-s*0.5, s, 0]} end={[-s*0.5, 0, 0]} radius={0.015} color="#f5a61a" opacity={0.5} />,
          <TrussElement start={[-s*0.5, s, 0]} end={[0, 0, 0]} radius={0.015} color="#f5a61a" opacity={0.5} />,
          <TrussElement start={[s*0.5, s, 0]} end={[s*1.5, 0, 0]} radius={0.015} color="#f5a61a" opacity={0.5} />,
          <TrussElement start={[s*0.5, s, 0]} end={[s*0.5, 0, 0]} radius={0.015} color="#f5a61a" opacity={0.5} />,
          <TrussElement start={[s*0.5, s, 0]} end={[0, 0, 0]} radius={0.015} color="#f5a61a" opacity={0.5} />,
        )
        break
    }
    
    return elements
  }

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {createStructure()}
    </group>
  )
}

// Particle Field — Dust/Specs
function ParticleField({ count = 1500 }: { count?: number }) {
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
      if (positions[i3 + 1] > 12) positions[i3 + 1] = -12
      if (positions[i3 + 1] < -12) positions[i3 + 1] = 12
      
      // Size pulsing
      sizes[i] = 0.3 + Math.sin(timeRef.current * 1.5 + i * 0.1) * 0.2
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
    
    const palette = [
      new THREE.Color("#d4723a"),
      new THREE.Color("#4aa686"),
      new THREE.Color("#f5a61a"),
      new THREE.Color("#426e9e"),
    ]
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const radius = 4 + Math.random() * 12
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      
      positionsRef.current[i3] = radius * Math.sin(phi) * Math.cos(theta)
      positionsRef.current[i3 + 1] = (Math.random() - 0.5) * 20
      positionsRef.current[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
      
      const color = palette[Math.floor(Math.random() * palette.length)]
      colorsRef.current[i3] = color.r
      colorsRef.current[i3 + 1] = color.g
      colorsRef.current[i3 + 2] = color.b
      
      sizesRef.current[i] = 0.2 + Math.random() * 0.5
      velocitiesRef.current[i] = (Math.random() - 0.5) * 0.015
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
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// ============================================
// HERO SCENE — Structural Blueprint Environment
// ============================================

export function HeroScene() {
  const structures = [
    {
      position: [-5, 1, -3] as [number, number, number],
      scale: 1.5,
      type: "tower" as const,
      color: "#d4723a",
      rotationSpeed: [0.03, 0.08, 0.02] as [number, number, number],
      floatAmplitude: 0.4,
      floatSpeed: 0.6,
      index: 0,
    },
    {
      position: [4, 0.5, 2] as [number, number, number],
      scale: 1.2,
      type: "bridge" as const,
      color: "#d4723a",
      rotationSpeed: [0.06, 0.03, 0.04] as [number, number, number],
      floatAmplitude: 0.3,
      floatSpeed: 0.9,
      index: 1,
    },
    {
      position: [-3, -0.5, 4] as [number, number, number],
      scale: 1,
      type: "frame" as const,
      color: "#d4723a",
      rotationSpeed: [0.02, 0.1, 0.04] as [number, number, number],
      floatAmplitude: 0.35,
      floatSpeed: 0.8,
      index: 2,
    },
    {
      position: [5, 1.5, -2] as [number, number, number],
      scale: 0.8,
      type: "truss" as const,
      color: "#d4723a",
      rotationSpeed: [0.1, 0.05, 0.06] as [number, number, number],
      floatAmplitude: 0.25,
      floatSpeed: 1.1,
      index: 3,
    },
  ]

  return (
    <Canvas
      camera={{ position: [0, 1.5, 9], fov: 40 }}
      shadows
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
    >
      <color attach="background" args={["#0a0d12"]} />
      
      <fog attach="fog" args={["#0a0d12", 8, 40]} />
      
      {/* Lighting — Construction Site Lighting */}
      <ambientLight intensity={0.25} color="#2a2420" />
      <directionalLight
        position={[12, 20, 10]}
        intensity={1.8}
        color="#fff8f0"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-bias={-0.0001}
      />
      <directionalLight position={[-10, 12, -8]} intensity={0.6} color="#d4723a" />
      <pointLight position={[0, 8, 0]} intensity={0.8} color="#d4723a" distance={25} decay={2} />
      <pointLight position={[6, -2, 6]} intensity={0.4} color="#4aa686" distance={20} decay={2} />
      <pointLight position={[-6, -2, -6]} intensity={0.3} color="#f5a61a" distance={20} decay={2} />
      
      {/* Blueprint Grid Floor */}
      <BlueprintGrid size={30} divisions={30} color="#d4723a" opacity={0.12} />
      
      {/* Particle Field — Construction Dust */}
      <ParticleField count={1200} />
      
      {/* Floating Structural Elements */}
      {structures.map((obj, i) => (
        <FloatingStructure key={i} {...obj} />
      ))}
      
      {/* Orbit Controls */}
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={6}
        maxDistance={25}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.25}
        autoRotate
        autoRotateSpeed={0.15}
      />
    </Canvas>
  )
}

// ============================================
// PROJECT CARD 3D PREVIEW — Structural Miniatures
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
        { type: "tower" as const, pos: [0, 0, 0] as [number, number, number], scale: 1.2 },
      ],
    },
    nirman: {
      color: "#426e9e",
      accent: "#4aa686",
      structures: [
        { type: "frame" as const, pos: [0, 0, 0] as [number, number, number], scale: 1.2 },
      ],
    },
    marg: {
      color: "#f5a61a",
      accent: "#d4723a",
      structures: [
        { type: "bridge" as const, pos: [0, 0, 0] as [number, number, number], scale: 1.5 },
      ],
    },
    setu: {
      color: "#4aa686",
      accent: "#f5a61a",
      structures: [
        { type: "bridge" as const, pos: [0, 0, 0] as [number, number, number], scale: 1.3 },
        { type: "frame" as const, pos: [0, -0.8, 0] as [number, number, number], scale: 0.8 },
      ],
    },
  }

  const config = configs[type]

  useFrame(() => {
    timeRef.current += 1 / 60
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(timeRef.current * 0.4) * 0.25
      groupRef.current.rotation.x = Math.cos(timeRef.current * 0.25) * 0.1
      if (hovered) {
        groupRef.current.scale.lerp(new THREE.Vector3(1.08, 1.08, 1.08), 0.1)
      } else {
        groupRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1)
      }
    }
  })

  return (
    <Canvas
      camera={{ position: [0, 0.5, 3.5], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%", borderRadius: "12px" }}
      className={cn("block", className)}
    >
      <color attach="background" args={["transparent"]} />
      
      <ambientLight intensity={0.4} color="#2a2420" />
      <directionalLight position={[2, 4, 3]} intensity={1.8} color="#fff8f0" />
      <pointLight position={[-2, 2, 2]} intensity={1.2} color={config.accent} />
      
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
// SKILL ORB — Structural Nodes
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
  const radius = 3.5

  useFrame(() => {
    timeRef.current += 1 / 60
    if (!meshRef.current) return
    
    // Orbital motion
    meshRef.current.position.x = Math.cos(angle + timeRef.current * 0.12) * radius
    meshRef.current.position.z = Math.sin(angle + timeRef.current * 0.12) * radius
    meshRef.current.position.y = Math.sin(timeRef.current * 0.6 + index) * 0.4
    
    // Rotation
    meshRef.current.rotation.y += 0.003
    meshRef.current.rotation.x += 0.002
    
    // Pulse on hover
    const targetScale = hovered ? 1.25 : 1
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
  })

  return (
    <group>
      {/* Orbital Ring */}
      <mesh
        position={[-Math.cos(angle) * radius * 0.05, 0, -Math.sin(angle) * radius * 0.05]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={level}
      >
        <torusGeometry args={[radius, 0.015, 16, 128]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.15}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      
      {/* Orb */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        castShadow
      >
        <sphereGeometry args={[0.55, 32, 32]} />
        <PremiumMaterial
          colorA={color}
          colorB={color}
          colorC="#fff8f0"
          noiseScale={2.0}
          displacement={0.12 * level}
          iridescence={0.5}
          roughness={0.05}
          metalness={0.9}
        />
      </mesh>
      
      {/* Level Ring */}
      <mesh
        position={[-Math.cos(angle) * radius * 0.12, 0, -Math.sin(angle) * radius * 0.12]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={level}
      >
        <torusGeometry args={[0.6, 0.02, 16, 64]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      
      {/* Label */}
      <Html
        transform
        position={[0, -1.2, 0]}
        style={{ pointerEvents: "none" }}
      >
        <motion.div
          className="text-center text-xs font-medium text-white/60 whitespace-nowrap"
          style={{ textShadow: "0 0 15px currentColor" }}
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
// SKILLS CONSTELLATION — Structural Network
// ============================================

export function SkillsConstellation() {
  const skills = [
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
  ]

  return (
    <Canvas
      camera={{ position: [0, 1.5, 10], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%", minHeight: "500px" }}
    >
      <color attach="background" args={["transparent"]} />
      <fog attach="fog" args={["#0a0d12", 8, 35]} />
      
      <ambientLight intensity={0.3} color="#2a2420" />
      <directionalLight position={[8, 15, 8]} intensity={1.2} color="#fff8f0" />
      <pointLight position={[0, 0, 0]} intensity={0.4} color="#d4723a" distance={20} />
      
      {/* Center Core — Foundation */}
      <mesh position={[0, 0, 0]} scale={1}>
        <icosahedronGeometry args={[1.2, 1]} />
        <PremiumMaterial
          colorA="#0a0d12"
          colorB="#141c28"
          colorC="#d4723a"
          noiseScale={1.5}
          displacement={0.25}
          iridescence={0.6}
        />
      </mesh>
      
      {/* Skill Orbs — Structural Nodes */}
      {skills.map((skill, i) => (
        <SkillOrb key={skill.name} index={i} total={skills.length} {...skill} />
      ))}
      
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={6}
        maxDistance={25}
        enableDamping
        autoRotate
        autoRotateSpeed={0.1}
      />
    </Canvas>
  )
}