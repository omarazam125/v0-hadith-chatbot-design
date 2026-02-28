"use client"

import { useState } from "react"
import Image from "next/image"
import { Menu, Plus, Mic, Paperclip } from "lucide-react"
import { useTypewriter } from "@/hooks/use-typewriter"
import { Button } from "@/components/ui/button"

const PLACEHOLDER_PHRASES = [
  "اسأل الشيخ عن أي حديث...",
  "أعطني حديث عن الصدق",
  "ما صحة حديث من كان يؤمن بالله...",
  "اشرح لي حديث الأعمال بالنيات",
  "أحاديث عن بر الوالدين",
]

const QUICK_SUGGESTIONS = [
  "كيف أؤدي الزكاة؟ وما هي أحاديثها؟",
  "تحقق من صحة هذا الحديث...",
  "اشرح لي هذا الحديث...",
]

export function ChatPage() {
  const [inputValue, setInputValue] = useState("")
  const placeholderText = useTypewriter({
    phrases: PLACEHOLDER_PHRASES,
    typingSpeed: 80,
    deletingSpeed: 40,
    pauseDuration: 2500,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return
    // TODO: Handle chat submission
    setInputValue("")
  }

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion)
  }

  return (
    <div className="min-h-screen w-full bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4 border-b border-border/30">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="text-foreground hover:bg-secondary">
            <Menu className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-foreground hover:bg-secondary">
            <Plus className="w-5 h-5" />
          </Button>
        </div>

        <h1 className="text-lg font-semibold text-foreground">حديث</h1>

        <div className="w-10 h-10 relative">
          <Image
            src="/images/hadith-logo.png"
            alt="حديث"
            fill
            className="object-contain"
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-8">
        {/* Chat Input Area */}
        <div className="w-full max-w-2xl space-y-6">
          {/* Input Box */}
          <form onSubmit={handleSubmit} className="relative">
            <div className="bg-secondary/50 backdrop-blur-sm border border-border/50 rounded-2xl p-4">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={placeholderText}
                className="w-full bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-right"
                dir="rtl"
              />
              
              {/* Input Actions */}
              <div className="flex items-center justify-between mt-3">
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="icon"
                  className="text-muted-foreground hover:text-foreground hover:bg-secondary"
                >
                  <Mic className="w-5 h-5" />
                </Button>
                
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="icon"
                  className="text-muted-foreground hover:text-foreground hover:bg-secondary"
                >
                  <Paperclip className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </form>

          {/* Quick Suggestions */}
          <div className="flex flex-col items-center gap-3">
            {QUICK_SUGGESTIONS.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="px-6 py-3 bg-secondary/30 hover:bg-secondary/50 border border-border/30 rounded-full text-muted-foreground hover:text-foreground transition-all duration-200 text-sm"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Ask Sheikh Button */}
      <div className="fixed top-4 left-4">
        <Button 
          className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-4 py-2 text-sm font-medium"
        >
          اسأل الشيخ
        </Button>
      </div>
    </div>
  )
}
