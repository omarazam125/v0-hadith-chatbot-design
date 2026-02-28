"use client"

import { useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface VideoBackgroundProps {
  videoUrl: string | null
  isPlaying: boolean
  onVideoEnd: () => void
}

export function VideoBackground({ videoUrl, isPlaying, onVideoEnd }: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  console.log("[v0] VideoBackground render - isPlaying:", isPlaying, "videoUrl:", videoUrl)

  useEffect(() => {
    console.log("[v0] VideoBackground useEffect - isPlaying:", isPlaying, "videoUrl:", videoUrl)
    if (videoRef.current) {
      if (isPlaying && videoUrl) {
        console.log("[v0] Playing video...")
        videoRef.current.currentTime = 0
        videoRef.current.play().catch((err) => {
          console.log("[v0] Video autoplay blocked:", err)
        })
      } else {
        videoRef.current.pause()
      }
    }
  }, [isPlaying, videoUrl])

  return (
    <AnimatePresence>
      {isPlaying && videoUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-0 overflow-hidden"
        >
          {/* Video */}
          <video
            ref={videoRef}
            src={videoUrl}
            muted
            playsInline
            onEnded={onVideoEnd}
            className="absolute inset-0 w-full h-full object-cover"
          />
          
          {/* Overlay gradient for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/50" />
          
          {/* Additional dark overlay */}
          <div className="absolute inset-0 bg-background/40" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
