"use client"

import { motion } from "framer-motion"
import { BookOpen, ShieldCheck, ShieldAlert, ShieldX, AlertTriangle } from "lucide-react"
import type { HadithData } from "@/types/hadith"

interface HadithCardProps {
  hadith: HadithData
  onClick: () => void
}

const gradeConfig = {
  green: {
    icon: ShieldCheck,
    bg: "from-emerald-950/80 to-emerald-900/40",
    border: "border-emerald-500/30 hover:border-emerald-500/60",
    glow: "from-emerald-500/20 via-emerald-500/10 to-emerald-500/20",
    badge: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/20",
  },
  yellow: {
    icon: AlertTriangle,
    bg: "from-amber-950/80 to-amber-900/40",
    border: "border-amber-500/30 hover:border-amber-500/60",
    glow: "from-amber-500/20 via-amber-500/10 to-amber-500/20",
    badge: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    iconColor: "text-amber-400",
    iconBg: "bg-amber-500/20",
  },
  orange: {
    icon: ShieldAlert,
    bg: "from-orange-950/80 to-orange-900/40",
    border: "border-orange-500/30 hover:border-orange-500/60",
    glow: "from-orange-500/20 via-orange-500/10 to-orange-500/20",
    badge: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/20",
  },
  red: {
    icon: ShieldX,
    bg: "from-red-950/80 to-red-900/40",
    border: "border-red-500/30 hover:border-red-500/60",
    glow: "from-red-500/20 via-red-500/10 to-red-500/20",
    badge: "bg-red-500/20 text-red-400 border-red-500/30",
    iconColor: "text-red-400",
    iconBg: "bg-red-500/20",
  },
}

export function HadithCard({ hadith, onClick }: HadithCardProps) {
  const config = gradeConfig[hadith.gradeColor] || gradeConfig.green
  const Icon = config.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      onClick={onClick}
      className="relative cursor-pointer group"
    >
      {/* Glow effect */}
      <div className={`absolute inset-0 bg-gradient-to-r ${config.glow} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      
      {/* Card */}
      <div className={`relative bg-gradient-to-br ${config.bg} backdrop-blur-md border ${config.border} rounded-2xl p-6 transition-all duration-300`}>
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-10 h-10 rounded-full ${config.iconBg} flex items-center justify-center`}>
            <Icon className={`w-5 h-5 ${config.iconColor}`} />
          </div>
          <div className="flex-1 text-right">
            <p className="text-xs text-muted-foreground">{hadith.narrator}</p>
            <span className={`inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-bold border ${config.badge}`}>
              {hadith.grade}
            </span>
          </div>
        </div>
        
        {/* Hadith Text */}
        <p className="text-foreground leading-relaxed text-right font-medium line-clamp-4">
          {`"${hadith.text}"`}
        </p>
        
        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-border/30 flex items-center justify-between">
          <span className={`text-xs ${config.iconColor} group-hover:underline`}>اضغط للتفاصيل</span>
          <span className="text-xs text-muted-foreground">{hadith.source}</span>
        </div>
      </div>
    </motion.div>
  )
}
