"use client"

import { motion } from "framer-motion"
import { BookOpen } from "lucide-react"
import type { HadithData } from "@/types/hadith"

interface HadithCardProps {
  hadith: HadithData
  onClick: () => void
}

export function HadithCard({ hadith, onClick }: HadithCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      onClick={onClick}
      className="relative cursor-pointer group"
    >
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Card */}
      <div className="relative bg-gradient-to-br from-secondary/80 to-secondary/40 backdrop-blur-md border border-primary/20 rounded-2xl p-6 hover:border-primary/40 transition-all duration-300">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">{hadith.narrator}</p>
            <p className="text-xs text-primary">{hadith.grade}</p>
          </div>
        </div>
        
        {/* Hadith Text */}
        <p className="text-foreground leading-relaxed text-right font-medium line-clamp-4">
          {`"${hadith.text}"`}
        </p>
        
        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-border/30 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{hadith.source}</span>
          <span className="text-xs text-primary group-hover:underline">اضغط للتفاصيل</span>
        </div>
      </div>
    </motion.div>
  )
}
