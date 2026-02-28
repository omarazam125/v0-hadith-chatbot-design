"use client"

import { useEffect, useState, useCallback } from "react"
import Image from "next/image"
import { IslamicPattern } from "./islamic-pattern"

interface LandingPageProps {
  onTransition: () => void
}

export function LandingPage({ onTransition }: LandingPageProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    onTransition()
  }, [onTransition])

  const handleClick = useCallback(() => {
    onTransition()
  }, [onTransition])

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [handleKeyPress])

  return (
    <div 
      className="relative min-h-screen w-full bg-background overflow-hidden cursor-pointer"
      onClick={handleClick}
    >
      {/* Islamic geometric pattern background */}
      <IslamicPattern />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen">
        {/* Logo with glow effect */}
        <div
          className={`transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
          }`}
        >
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute inset-0 blur-2xl bg-primary/20 rounded-full scale-150" />
            
            {/* Logo */}
            <Image
              src="/images/hadith-logo.png"
              alt="حديث"
              width={200}
              height={100}
              className="relative z-10 drop-shadow-2xl w-auto h-auto"
              priority
            />
          </div>
        </div>

        {/* Press any key hint */}
        <p
          className={`mt-16 text-muted-foreground text-sm transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          اضغط أي زر للمتابعة
        </p>
      </div>
    </div>
  )
}
