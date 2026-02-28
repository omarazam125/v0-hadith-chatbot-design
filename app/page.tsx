"use client"

import { useState } from "react"
import { LandingPage } from "@/components/landing-page"
import { ChatPage } from "@/components/chat-page"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<"landing" | "chat">("landing")
  const [isTransitioning, setIsTransitioning] = useState(false)

  const handleTransition = () => {
    if (isTransitioning) return
    
    setIsTransitioning(true)
    
    // Start fade out
    setTimeout(() => {
      setCurrentPage("chat")
      setIsTransitioning(false)
    }, 500)
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Landing Page */}
      <div
        className={`absolute inset-0 transition-all duration-500 ease-in-out ${
          currentPage === "landing"
            ? isTransitioning
              ? "opacity-0 scale-105"
              : "opacity-100 scale-100"
            : "opacity-0 scale-105 pointer-events-none"
        }`}
      >
        <LandingPage onTransition={handleTransition} />
      </div>

      {/* Chat Page */}
      <div
        className={`absolute inset-0 transition-all duration-500 ease-in-out ${
          currentPage === "chat"
            ? "opacity-100 scale-100"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <ChatPage />
      </div>
    </main>
  )
}
