"use client"

import { forwardRef, SVGProps } from "react"

interface SymbolProps extends SVGProps<SVGSVGElement> {
  size?: number
  color?: string
}

const createSymbol = (paths: React.ReactNode, viewBox = "0 0 64 64") => 
  forwardRef<SVGSVGElement, SymbolProps>(
    ({ size = 64, color = "currentColor", className, style, ...props }, ref) => (
      <svg
        ref={ref}
        viewBox={viewBox}
        width={size}
        height={size}
        className={className}
        style={{ ...style, flexShrink: 0, color }}
        {...props}
      >
        {paths}
      </svg>
    )
  )

// ============================================
// CSS Animation Classes (defined in globals.css)
// ============================================

// ============================================
// STHAPATI — स्थापति (Master Builder / HFT Engine)
// Symbol: Interlocking gears forming a lightning bolt
// Represents: Precision, speed, mechanical mastery, financial infrastructure
// ============================================
export const SthapatiSymbol = createSymbol(
  <>
    <defs>
      <linearGradient id="sthapatiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#d4723a" />
        <stop offset="50%" stopColor="#f5a61a" />
        <stop offset="100%" stopColor="#fff3e0" />
      </linearGradient>
      <filter id="sthapatiGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    
    {/* Outer protective ring — Foundation */}
    <circle cx="32" cy="32" r="28" fill="none" stroke="url(#sthapatiGrad)" strokeWidth="1.5" opacity="0.3" />
    
    {/* Inner precision ring — Tolerances */}
    <circle cx="32" cy="32" r="22" fill="none" stroke="url(#sthapatiGrad)" strokeWidth="1" opacity="0.5" strokeDasharray="8 4" />
    
    {/* Three interlocking gears — Distributed systems */}
    <g filter="url(#sthapatiGlow)">
      {/* Center gear — Core matching engine */}
      <g transform="translate(32, 32)" className="gear-center">
        <circle r="10" fill="url(#sthapatiGrad)" opacity="0.9" />
        <circle r="10" fill="none" stroke="#fff8f0" strokeWidth="0.5" opacity="0.3" />
        {/* Gear teeth */}
        <g stroke="url(#sthapatiGrad)" strokeWidth="1.5" strokeLinecap="round">
          {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
            <line key={angle} x1="11" y1="0" x2="14" y2="0" transform={`rotate(${angle})`} />
          ))}
        </g>
        <circle r="5" fill="#0a0d12" />
        <circle r="3" fill="url(#sthapatiGrad)" />
      </g>
      
      {/* Left gear — Exchange connectivity */}
      <g transform="translate(14, 18)">
        <circle r="7" fill="url(#sthapatiGrad)" opacity="0.7" />
        <circle r="7" fill="none" stroke="#fff8f0" strokeWidth="0.5" opacity="0.2" />
        <g stroke="url(#sthapatiGrad)" strokeWidth="1" strokeLinecap="round">
          {[0, 60, 120, 180, 240, 300].map(angle => (
            <line key={angle} x1="8" y1="0" x2="11" y2="0" transform={`rotate(${angle})`} />
          ))}
        </g>
        <circle r="3.5" fill="#0a0d12" />
        <circle r="2" fill="url(#sthapatiGrad)" />
      </g>
      
      {/* Right gear — Risk management */}
      <g transform="translate(50, 18)">
        <circle r="7" fill="url(#sthapatiGrad)" opacity="0.7" />
        <circle r="7" fill="none" stroke="#fff8f0" strokeWidth="0.5" opacity="0.2" />
        <g stroke="url(#sthapatiGrad)" strokeWidth="1" strokeLinecap="round">
          {[0, 60, 120, 180, 240, 300].map(angle => (
            <line key={angle} x1="8" y1="0" x2="11" y2="0" transform={`rotate(${angle})`} />
          ))}
        </g>
        <circle r="3.5" fill="#0a0d12" />
        <circle r="2" fill="url(#sthapatiGrad)" />
      </g>
      
      {/* Bottom gear — Portfolio engine */}
      <g transform="translate(32, 46)">
        <circle r="7" fill="url(#sthapatiGrad)" opacity="0.7" />
        <circle r="7" fill="none" stroke="#fff8f0" strokeWidth="0.5" opacity="0.2" />
        <g stroke="url(#sthapatiGrad)" strokeWidth="1" strokeLinecap="round">
          {[0, 60, 120, 180, 240, 300].map(angle => (
            <line key={angle} x1="8" y1="0" x2="11" y2="0" transform={`rotate(${angle})`} />
          ))}
        </g>
        <circle r="3.5" fill="#0a0d12" />
        <circle r="2" fill="url(#sthapatiGrad)" />
      </g>
    </g>
    
    {/* Lightning bolt through center — Speed/Arbitrage */}
    <g transform="translate(32, 32)" filter="url(#sthapatiGlow)" className="lightning-bolt">
      <path 
        d="M0 -18 L3 -6 L-1 -6 L2 10 L-4 0 L-3 0 L0 -18" 
        fill="url(#sthapatiGrad)" 
        stroke="#fff8f0" 
        strokeWidth="0.5" 
      />
    </g>
    
    {/* Micro-tolerance marks — Precision */}
    <g stroke="url(#sthapatiGrad)" strokeWidth="0.5" opacity="0.3">
      {[0, 90, 180, 270].map(angle => (
        <g key={angle} transform={`rotate(${angle}, 32, 32)`}>
          <line x1="32" y1="29" x2="32" y2="26" strokeWidth="0.8" />
          <line x1="32" y1="35" x2="32" y2="38" strokeWidth="0.8" />
        </g>
      ))}
    </g>
  </>
)

// ============================================
// NIRMAN — निर्माण (Construction / CI/CD Platform)
// Symbol: Architectural blueprint unfolding into a deployed structure
// Represents: Foundation → Build → Deploy, infrastructure as code
// ============================================
export const NirmanSymbol = createSymbol(
  <>
    <defs>
      <linearGradient id="nirmanGrad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#426e9e" />
        <stop offset="50%" stopColor="#4aa686" />
        <stop offset="100%" stopColor="#e8f5e9" />
      </linearGradient>
      <filter id="nirmanGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      
      <pattern id="blueprintGrid" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
        <rect width="8" height="8" fill="none" />
        <path d="M0 8H8M8 0V8" stroke="url(#nirmanGrad)" strokeWidth="0.3" opacity="0.15" />
      </pattern>
    </defs>
    
    {/* Blueprint paper texture background */}
    <rect x="2" y="2" width="60" height="60" rx="4" fill="url(#blueprintGrid)" opacity="0.3" />
    
    {/* Foundation layer — Infrastructure */}
    <g transform="translate(32, 52)" filter="url(#nirmanGlow)">
      <rect x="-22" y="-4" width="44" height="8" rx="2" fill="url(#nirmanGrad)" opacity="0.9" />
      <rect x="-20" y="-2" width="40" height="4" rx="1" fill="#0a0d12" opacity="0.8" />
      {/* Server racks */}
      {[0, 1, 2, 3].map(i => (
        <rect key={i} x="-20 + i * 10.5" y="-2" width="7" height="4" rx="1" fill="#4aa686" opacity="0.6" />
      ))}
    </g>
    
    {/* Build pipeline — Rising structure */}
    <g transform="translate(32, 32)">
      {/* Build stages as ascending blocks */}
      <g className="pipeline-stage">
        <rect x="-18" y="4" width="36" height="10" rx="2" fill="url(#nirmanGrad)" opacity="0.8" />
        <text x="0" y="10" textAnchor="middle" fontSize="4" fill="#0a0d12" fontWeight="bold" fontFamily="monospace">BUILD</text>
      </g>
      
      <g transform="translate(0, -16)">
        <rect x="-16" y="0" width="32" height="10" rx="2" fill="url(#nirmanGrad)" opacity="0.7" />
        <text x="0" y="6" textAnchor="middle" fontSize="4" fill="#0a0d12" fontWeight="bold" fontFamily="monospace">TEST</text>
      </g>
      
      <g transform="translate(0, -32)">
        <rect x="-14" y="0" width="28" height="10" rx="2" fill="url(#nirmanGrad)" opacity="0.6" />
        <text x="0" y="6" textAnchor="middle" fontSize="4" fill="#0a0d12" fontWeight="bold" fontFamily="monospace">DEPLOY</text>
      </g>
    </g>
    
    {/* Deployed services — Top level */}
    <g transform="translate(32, -4)" filter="url(#nirmanGlow)">
      {/* Microservices as connected nodes */}
      <defs>
        <marker id="arrowHead" markerWidth="6" markerHeight="6" refX="4" refY="2" orient="auto" markerUnits="strokeWidth">
          <path d="M0,0 L0,4 L4,2 Z" fill="url(#nirmanGrad)" />
        </marker>
      </defs>
      
      {/* Service mesh connections */}
      <g stroke="url(#nirmanGrad)" strokeWidth="1" opacity="0.4" markerEnd="url(#arrowHead)">
        <path d="M-20 -10 Q0 -20 20 -10" fill="none" />
        <path d="M-15 0 Q0 -5 15 0" fill="none" />
        <path d="M-10 10 Q0 0 10 10" fill="none" />
      </g>
      
      {/* Service nodes */}
      <g>
        {[
          { x: -20, y: -10, label: "API" },
          { x: 20, y: -10, label: "WEB" },
          { x: -15, y: 0, label: "AUTH" },
          { x: 15, y: 0, label: "DB" },
          { x: -10, y: 10, label: "CACHE" },
          { x: 10, y: 10, label: "MQ" },
        ].map((svc, i) => (
          <g key={i} transform={`translate(${svc.x}, ${svc.y})`}>
            <rect x="-14" y="-7" width="28" height="14" rx="3" fill="url(#nirmanGrad)" opacity="0.85" />
            <rect x="-13" y="-6" width="26" height="12" rx="2" fill="#0a0d12" />
            <text x="0" y="2" textAnchor="middle" fontSize="4" fill="url(#nirmanGrad)" fontWeight="600" fontFamily="monospace">{svc.label}</text>
            {/* Health indicator */}
            <circle cx="10" cy="-10" r="2" fill="#4aa686" className="health-pulse" />
          </g>
        ))}
      </g>
    </g>
    
    {/* CI/CD pipeline arrows — Flow */}
    <g stroke="url(#nirmanGrad)" strokeWidth="1.5" fill="none" opacity="0.5">
      <marker id="pipelineArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L8,3 Z" fill="url(#nirmanGrad)" />
      </marker>
      <path d="M32 50 Q32 40 32 32" markerEnd="url(#pipelineArrow)" strokeDasharray="6 4" opacity="0.6" />
      <path d="M32 30 Q32 20 32 12" markerEnd="url(#pipelineArrow)" strokeDasharray="6 4" opacity="0.6" />
      <path d="M32 10 Q32 0 32 -10" markerEnd="url(#pipelineArrow)" strokeDasharray="6 4" opacity="0.6" />
    </g>
    
    {/* Corner brackets — Blueprint style */}
    <g stroke="url(#nirmanGrad)" strokeWidth="1.5" opacity="0.3">
      {[0, 1, 2, 3].map((corner, i) => {
        const angle = i * 90
        const cx = angle === 0 || angle === 90 ? 58 : 6
        const cy = angle === 0 || angle === 180 ? 6 : 58
        return (
          <g key={i} transform={`translate(${cx}, ${cy}) rotate(${angle})`}>
            <path d="M4,0 L12,0 M0,4 L0,12" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        )
      })}
    </g>
  </>
)

/*
<animateTransform 
  attributeName="opacity" 
  values="1;0.6;1" 
  dur="2s" 
  repeatCount="indefinite" 
/>
*/

// ============================================
// MARG — मार्ग (The Path / Route Optimization)
// Symbol: Compass rose transforming into a network graph
// Represents: Navigation, optimization, finding the optimal path
// ============================================
export const MargSymbol = createSymbol(
  <>
    <defs>
      <linearGradient id="margGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f5a61a" />
        <stop offset="50%" stopColor="#d4723a" />
        <stop offset="100%" stopColor="#fff8e1" />
      </linearGradient>
      <linearGradient id="margPathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f5a61a" />
        <stop offset="100%" stopColor="#4aa686" />
      </linearGradient>
      <filter id="margGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      
      <radialGradient id="margRadial" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#f5a61a" stopOpacity="0.1" />
        <stop offset="70%" stopColor="#d4723a" stopOpacity="0.02" />
        <stop offset="100%" stopColor="#d4723a" stopOpacity="0" />
      </radialGradient>
    </defs>
    
    {/* Subtle glow background */}
    <circle cx="32" cy="32" r="30" fill="url(#margRadial)" />
    
    {/* Outer compass ring — World boundary */}
    <circle cx="32" cy="32" r="28" fill="none" stroke="url(#margGrad)" strokeWidth="1" opacity="0.25" />
    
    {/* Compass rose — Cardinal directions */}
    <g transform="translate(32, 32)" filter="url(#margGlow)">
      {/* Cardinal points */}
      <g stroke="url(#margGrad)" strokeWidth="1.5" strokeLinecap="round">
        {[0, 90, 180, 270].map(angle => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path d="M0 -22 L0 -28" strokeWidth="2" />
            <path d="M-2 -22 L-4 -28 L0 -26 L4 -28 L2 -22" fill="url(#margGrad)" stroke="none" />
          </g>
        ))}
      </g>
      
      {/* Ordinal points */}
      <g stroke="url(#margGrad)" strokeWidth="1" strokeLinecap="round" opacity="0.6">
        {[45, 135, 225, 315].map(angle => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path d="M0 -18 L0 -24" strokeWidth="1.5" />
          </g>
        ))}
      </g>
      
      {/* Center compass hub */}
      <circle r="6" fill="url(#margGrad)" opacity="0.9" />
      <circle r="6" fill="none" stroke="#fff8e1" strokeWidth="0.5" opacity="0.3" />
      <circle r="3" fill="#0a0d12" />
      <circle r="1.5" fill="url(#margGrad)" />
      
      {/* Rotating needle — Active routing */}
      <g className="compass-needle">
        <path 
          d="M0 -20 L-1 -4 L1 -4 Z" 
          fill="url(#margPathGrad)" 
          stroke="#fff8e1" 
          strokeWidth="0.5" 
        />
        {/* Counter needle */}
        <path 
          d="M0 12 L0 6" 
          stroke="url(#margPathGrad)" 
          strokeWidth="2" 
          strokeLinecap="round" 
          opacity="0.6"
        />
      </g>
      
      {/* Route optimization paths — Dynamic */}
      <g stroke="url(#margPathGrad)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Multiple path options */}
        <path d="M-15 8 Q-5 12 0 4 Q5 -4 15 -8" strokeWidth="1.8" opacity="0.7" className="path-option-1" />
        <path d="M-15 8 Q-8 0 0 4 Q8 8 15 4" strokeWidth="1.2" opacity="0.5" strokeDasharray="6 4" className="path-option-2" />
        <path d="M-15 8 Q-10 -2 0 4 Q8 10 15 12" strokeWidth="1" opacity="0.4" strokeDasharray="4 6" className="path-option-3" />
      </g>
      
      {/* Optimal path highlight — The chosen route */}
      <path 
        d="M-18 10 Q-8 2 0 4 Q8 6 18 2" 
        stroke="url(#margPathGrad)" 
        strokeWidth="2.5" 
        fill="none" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        className="optimal-path"
      />
    </g>
    
    {/* Network nodes — Cities/Waypoints */}
    <g transform="translate(32, 32)">
      {[
        { x: -20, y: -15, label: "ORIGIN" },
        { x: 18, y: -12 },
        { x: 22, y: 6 },
        { x: 10, y: 18 },
        { x: -8, y: 15 },
        { x: -18, y: 4 },
        { x: 0, y: -22, label: "DEST" },
        { x: 15, y: -18 },
      ].map((node, i) => (
        <g key={i} transform={`translate(${node.x}, ${node.y})`}>
          {/* Connection lines to center */}
          <line 
            x1="0" y1="0" x2="0" y2="0" 
            stroke="url(#margGrad)" strokeWidth="0.5" opacity="0.15"
            className="node-connection"
          />
          
          <circle r="3" fill="url(#margGrad)" opacity="0.8" className="node-pulse" />
          <circle r="1.5" fill="#0a0d12" />
        </g>
      ))}
    </g>
    
    {/* Distance rings */}
    <g stroke="url(#margGrad)" strokeWidth="0.5" opacity="0.1" fill="none">
      {[10, 16, 22].map(r => (
        <circle key={r} cx="32" cy="32" r={r} />
      ))}
    </g>
    
    {/* Degree markers */}
    <g transform="translate(32, 32)" stroke="url(#margGrad)" strokeWidth="0.5" opacity="0.2">
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(angle => (
        <line key={angle} x1="26" y1="0" x2="29" y2="0" transform={`rotate(${angle})`} />
      ))}
    </g>
  </>
)

/*
<animateTransform 
  attributeName="opacity" 
  values="1;0.6;1" 
  dur="2s" 
  repeatCount="indefinite" 
/>
*/

// ============================================
// SETU — सेतु (The Bridge / Real-Time Collaboration)
// Symbol: Two shores connected by an elegant suspension bridge with data flowing
// Represents: Connection, synchronization, bridging distances
// ============================================
export const SetuSymbol = createSymbol(
  <>
    <defs>
      <linearGradient id="setuGrad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#4aa686" />
        <stop offset="50%" stopColor="#06b6d4" />
        <stop offset="100%" stopColor="#ecfeff" />
      </linearGradient>
      <linearGradient id="setuDataGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#4aa686" />
        <stop offset="100%" stopColor="#06b6d4" />
      </linearGradient>
      <filter id="setuGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      
      <radialGradient id="setuWaterGrad" cx="50%" cy="100%" r="100%">
        <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#0a0d12" stopOpacity="0" />
      </radialGradient>
    </defs>
    
    {/* Water reflection */}
    <ellipse cx="32" cy="58" rx="35" ry="8" fill="url(#setuWaterGrad)" />
    
    {/* Left shore — Local device */}
    <g transform="translate(8, 40)" filter="url(#setuGlow)">
      {/* Device silhouette */}
      <path 
        d="M-10 0 L-10 -25 Q-10 -30 -5 -30 L5 -30 Q10 -30 10 -25 L10 0 Z" 
        fill="url(#setuGrad)" opacity="0.9" 
      />
      <path 
        d="M-8 -2 Q0 -8 8 -2" 
        stroke="url(#setuDataGrad)" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.6" 
      />
      {/* Local cursor */}
      <circle cx="0" cy="-12" r="2" fill="url(#setuDataGrad)" className="cursor-blink" />
      {/* Typing indicator */}
      <g transform="translate(-8, -20)" opacity="0.7">
        <rect x="-2" y="0" width="2" height="8" rx="1" fill="url(#setuDataGrad)" className="typing-bar-1" />
        <rect x="2" y="0" width="2" height="8" rx="1" fill="url(#setuDataGrad)" className="typing-bar-2" />
        <rect x="6" y="0" width="2" height="8" rx="1" fill="url(#setuDataGrad)" className="typing-bar-3" />
      </g>
    </g>
    
    {/* Right shore — Remote device */}
    <g transform="translate(56, 40)" filter="url(#setuGlow)">
      {/* Device silhouette */}
      <path 
        d="M-10 0 L-10 -25 Q-10 -30 -5 -30 L5 -30 Q10 -30 10 -25 L10 0 Z" 
        fill="url(#setuGrad)" opacity="0.9" 
      />
      <path 
        d="M-8 -2 Q0 -8 8 -2" 
        stroke="url(#setuDataGrad)" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.6" 
      />
      {/* Remote cursor */}
      <circle cx="0" cy="-12" r="2" fill="#f5a61a" className="cursor-blink" />
      {/* Selection highlight */}
      <rect x="-6" y="-20" width="12" height="4" rx="1" fill="url(#setuDataGrad)" opacity="0.5" className="selection-pulse" />
    </g>
    
    {/* The Bridge — Suspension cables */}
    <g filter="url(#setuGlow)">
      {/* Main cables */}
      <g stroke="url(#setuGrad)" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M10 25 Q32 8 54 25" strokeWidth="2.5" opacity="0.9" />
        <path d="M10 28 Q32 12 54 28" strokeWidth="1.5" opacity="0.5" />
      </g>
      
      {/* Suspender cables */}
      <g stroke="url(#setuGrad)" strokeWidth="0.8" opacity="0.5" strokeLinecap="round">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => (
          <line 
            key={i} 
            x1={10 + i * 4.4} y1={25 - (i <= 5 ? (i-1)*2 : (11-i)*2)} 
            x2={10 + i * 4.4} y2={40} 
            opacity="0.6"
            className="suspender-cable"
          />
        ))}
      </g>
      
      {/* Bridge deck */}
      <path 
        d="M10 38 L54 38" 
        stroke="url(#setuGrad)" strokeWidth="3" fill="none" 
        opacity="0.7" 
      />
      <path 
        d="M10 40 L54 40" 
        stroke="url(#setuGrad)" strokeWidth="1" fill="none" 
        opacity="0.3" 
      />
      
      {/* Data packets flowing across bridge */}
      <g filter="url(#setuGlow)">
        {[1, 2, 3, 4, 5].map((p, i) => (
          <g key={i} className="data-packet">
            <circle 
              r="2.5" 
              fill="url(#setuDataGrad)" 
              filter="url(#setuGlow)"
              className="packet-flow"
            />
          </g>
        ))}
      </g>
      
      {/* Real-time sync indicators */}
      <g transform="translate(32, 30)">
        {/* Sync pulse from center */}
        <circle r="2" fill="url(#setuDataGrad)" opacity="0" className="sync-pulse-1" />
        <circle r="2" fill="url(#setuDataGrad)" opacity="0" className="sync-pulse-2" />
        
        {/* Center node — The CRDT document */}
        <circle r="5" fill="url(#setuGrad)" opacity="0.9" className="crdt-pulse" />
        <circle r="2" fill="#0a0d12" />
        {/* CRDT merge symbol */}
        <path d="M-3 0 L0 -3 L3 0 M0 -3 L0 3" stroke="#0a0d12" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      
      {/* Real-time cursors on bridge */}
      <g transform="translate(32, 35)">
        {/* Local cursor */}
        <g transform="translate(-10, 0)" className="local-cursor">
          <circle cx="0" cy="0" r="2.5" fill="url(#setuDataGrad)" opacity="0.8" className="cursor-bob" />
          <path d="M-3 3 L0 0 L3 3" stroke="url(#setuDataGrad)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        
        {/* Remote cursor */}
        <g transform="translate(10, 0)" className="remote-cursor">
          <circle cx="0" cy="0" r="2.5" fill="#f5a61a" opacity="0.8" className="cursor-bob" />
          <path d="M-3 3 L0 0 L3 3" stroke="#f5a61a" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </g>
    
    {/* Water ripples */}
    <g opacity="0.08" fill="none" stroke="url(#setuGrad)" strokeWidth="0.5">
      <ellipse cx="32" cy="52" rx="20" ry="4" className="water-ripple-1" />
      <ellipse cx="32" cy="54" rx="25" ry="3" className="water-ripple-2" />
    </g>
    
    {/* Bridge towers */}
    <g filter="url(#setuGlow)">
      {/* Left tower */}
      <g transform="translate(10, 25)">
        <rect x="-3" y="-30" width="6" height="30" rx="1" fill="url(#setuGrad)" opacity="0.9" />
        <rect x="-5" y="-34" width="10" height="4" rx="1" fill="url(#setuGrad)" opacity="0.7" />
        {/* Tower light */}
        <circle cx="0" cy="-36" r="2" fill="#f5a61a" className="tower-light" />
      </g>
      
      {/* Right tower */}
      <g transform="translate(54, 25)">
        <rect x="-3" y="-30" width="6" height="30" rx="1" fill="url(#setuGrad)" opacity="0.9" />
        <rect x="-5" y="-34" width="10" height="4" rx="1" fill="url(#setuGrad)" opacity="0.7" />
        <circle cx="0" cy="-36" r="2" fill="#f5a61a" className="tower-light" />
      </g>
    </g>
  </>
)

/*
<animateTransform 
  attributeName="opacity" 
  values="1;0.6;1" 
  dur="2s" 
  repeatCount="indefinite" 
/>
*/

// Export all symbols
export const ProjectSymbols = {
  sthapati: SthapatiSymbol,
  nirman: NirmanSymbol,
  marg: MargSymbol,
  setu: SetuSymbol,
} as const