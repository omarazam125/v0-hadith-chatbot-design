"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink } from "lucide-react"

interface QRCodeProps {
  url: string
  size?: number
}

// Generates a deterministic QR-like pattern from a string
function generatePattern(seed: string): boolean[][] {
  const gridSize = 25
  const grid: boolean[][] = Array.from({ length: gridSize }, () => Array(gridSize).fill(false))
  
  // Seed-based pseudo random
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash |= 0
  }
  
  // Position markers (3 corners)
  const markers = [[0, 0], [0, gridSize - 7], [gridSize - 7, 0]]
  for (const [row, col] of markers) {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4)) {
          grid[row + r][col + c] = true
        }
      }
    }
  }
  
  // Fill rest with pattern
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      if (!grid[r][c]) {
        hash = ((hash << 5) - hash + r * 31 + c * 17) | 0
        grid[r][c] = Math.abs(hash) % 3 === 0
      }
    }
  }
  
  return grid
}

export function QRCode({ url, size = 140 }: QRCodeProps) {
  const [isHovered, setIsHovered] = useState(false)
  const pattern = generatePattern(url)
  const cellSize = size / pattern.length

  return (
    <div 
      className="relative inline-block cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* QR Code SVG */}
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="rounded-lg">
        <rect width={size} height={size} fill="#e8efe8" rx="4" />
        {pattern.map((row, r) =>
          row.map((cell, c) =>
            cell ? (
              <rect
                key={`${r}-${c}`}
                x={c * cellSize}
                y={r * cellSize}
                width={cellSize}
                height={cellSize}
                fill="#0a0f0a"
              />
            ) : null
          )
        )}
        {/* Center logo area */}
        <rect
          x={size / 2 - 14}
          y={size / 2 - 14}
          width={28}
          height={28}
          rx={6}
          fill="#0a0f0a"
        />
        <rect
          x={size / 2 - 11}
          y={size / 2 - 11}
          width={22}
          height={22}
          rx={4}
          fill="#22c55e"
        />
        <text
          x={size / 2}
          y={size / 2 + 5}
          textAnchor="middle"
          fill="#0a0f0a"
          fontSize="10"
          fontWeight="bold"
        >
          ح
        </text>
      </svg>

      {/* Hover overlay - "Open" */}
      <AnimatePresence>
        {isHovered && (
          <motion.a
            href="/"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute inset-0 bg-primary/90 rounded-lg flex flex-col items-center justify-center gap-2"
          >
            <ExternalLink className="w-6 h-6 text-primary-foreground" />
            <span className="text-sm font-bold text-primary-foreground">افتح</span>
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  )
}
