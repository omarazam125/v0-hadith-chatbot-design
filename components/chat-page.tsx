"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Menu, Plus, Mic, Paperclip, Send } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useTypewriter } from "@/hooks/use-typewriter"
import { Button } from "@/components/ui/button"
import { HadithCard } from "@/components/hadith-card"
import { HadithDetailsModal } from "@/components/hadith-details-modal"
import { SearchingAnimation } from "@/components/searching-animation"
import { VideoBackground } from "@/components/video-background"
import type { HadithData } from "@/types/hadith"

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

// Hadith data for demo
const HADITH_DATABASE: Record<string, { videoUrl: string; hadith: HadithData }> = {
  الصدق: {
    videoUrl: "/videos/sidq.mp4",
    hadith: {
      text: "عليكم بالصِّدْقِ؛ فإنَّ الصِّدْقَ يَهْدِي إلى البِرِّ، وإنَّ البِرَّ يَهْدِي إلى الجنةِ، وما يزالُ الرَّجُلُ يَصْدُقُ ويتحرَّى الصِّدْقَ حتّى يُكْتَبَ عندَ اللهِ صِدِّيقًا، وإِيَّاكُمُ الكَذِبَ؛ فإنَّ الكَذِبَ يَهْدِي إلى الفُجُورِ، وإنَّ الفُجُورَ يَهْدِي إلى النَّارِ، وما يزالُ الرَّجُلُ يَكْذِبُ ويتحرَّى الكَذِبَ حتّى يُكْتَبَ عندَ اللهِ كَذَّابًا",
      narrator: "عبدالله بن مسعود رضي الله عنه",
      source: "صحيح البخاري (6094)، صحيح مسلم (2607)",
      grade: "صحيح - متفق عليه",
      type: "أحادي صحيح",
      explanation: "يأمر النبي صلى الله عليه وسلم بلزوم الصدق في القول والعمل، ويبين أن الصدق طريق إلى البر الذي يجمع كل خير، والبر طريق إلى الجنة. ومن داوم على الصدق وتحراه كُتب عند الله صديقاً. ثم حذر من الكذب لأنه يقود إلى الفجور والانحراف، والفجور يقود إلى النار.",
      chainOfNarrators: "حدثنا يحيى بن بُكير قال: حدثنا الليث عن يونس عن ابن شهاب قال: أخبرني عبدالحميد بن عبدالرحمن بن زيد أنّ محمد بن سعد أخبره أنّ أباه قال...",
      vocabularyExplanation: {
        "البِر": "اسم جامع للخير كله من فعل الطاعات وترك المنكرات",
        "الصِّدِّيق": "الكثير الصدق المبالغ فيه",
        "الفُجُور": "الانحراف عن الحق والانبعاث في المعاصي",
        "يتحرَّى": "يقصد ويتعمد ويجتهد"
      },
      books: [
        { name: "صحيح البخاري", number: "6094" },
        { name: "صحيح مسلم", number: "2607" },
        { name: "سنن أبي داود", number: "4989" },
        { name: "سنن الترمذي", number: "1971" }
      ],
      scholars: ["البخاري", "مسلم", "الألباني"],
      links: [
        { title: "الحديث في موقع الدرر السنية", url: "https://dorar.net/hadith" },
        { title: "شرح الحديث", url: "https://islamweb.net" }
      ]
    }
  }
}

function detectTopic(message: string): string | null {
  // Normalize Arabic text - remove diacritics and normalize alef variants
  const normalizedMessage = message
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[ؤ]/g, 'و')
    .replace(/[ئ]/g, 'ي')
    .replace(/[ة]/g, 'ه')
    .replace(/[\u064B-\u065F]/g, '') // Remove Arabic diacritics (tashkeel)
  
  const topics: Record<string, string[]> = {
    الصدق: ["صدق", "الصدق", "الكذب", "صادق", "كاذب", "اصدق", "صادقين", "كذب"],
    الزكاة: ["زكاة", "الزكاة", "صدقة", "زكاه", "الزكاه"],
    الصلاة: ["صلاة", "الصلاة", "صلي", "صلاه", "الصلاه", "يصلي"],
    الصوم: ["صوم", "الصوم", "صيام", "رمضان", "صائم"],
    "بر الوالدين": ["والدين", "الوالدين", "ام", "اب", "بر", "امي", "ابي", "الام", "الاب"]
  }
  
  for (const [topic, keywords] of Object.entries(topics)) {
    if (keywords.some(keyword => normalizedMessage.includes(keyword))) {
      console.log("[v0] Detected topic:", topic, "from message:", message)
      return topic
    }
  }
  console.log("[v0] No topic detected from message:", message)
  return null
}

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export function ChatPage() {
  const [inputValue, setInputValue] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [currentTopic, setCurrentTopic] = useState<string | null>(null)
  const [currentHadith, setCurrentHadith] = useState<HadithData | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [showHadithCard, setShowHadithCard] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [streamingContent, setStreamingContent] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const placeholderText = useTypewriter({
    phrases: PLACEHOLDER_PHRASES,
    typingSpeed: 80,
    deletingSpeed: 40,
    pauseDuration: 2500,
  })

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isSearching, showHadithCard, streamingContent])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim() || isLoading) return

    const userMessage = inputValue.trim()
    const topic = detectTopic(userMessage)
    
    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userMessage
    }
    setMessages(prev => [...prev, userMsg])
    setInputValue("")
    setIsLoading(true)
    setStreamingContent("")
    
    // Handle hadith topic with video
    console.log("[v0] Topic detected:", topic)
    console.log("[v0] HADITH_DATABASE keys:", Object.keys(HADITH_DATABASE))
    console.log("[v0] Topic in database:", topic ? HADITH_DATABASE[topic] : null)
    
    if (topic && HADITH_DATABASE[topic]) {
      console.log("[v0] Starting video playback for topic:", topic)
      setCurrentTopic(topic)
      setVideoUrl(HADITH_DATABASE[topic].videoUrl)
      setCurrentHadith(HADITH_DATABASE[topic].hadith)
      setIsVideoPlaying(true)
      setIsSearching(true)
      setShowHadithCard(false)

      // Show searching animation
      setTimeout(() => {
        setIsSearching(false)
        setShowHadithCard(true)
      }, 2000)
    }

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({
            role: m.role,
            content: m.content
          }))
        })
      })

      if (!response.body) throw new Error('No response body')
      
      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let fullContent = ''
      
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        
        const text = decoder.decode(value, { stream: true })
        const lines = text.split('\n')
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6).trim()
            if (data === '[DONE]') continue
            
            try {
              const parsed = JSON.parse(data)
              if (parsed.type === 'text-delta' && parsed.delta) {
                fullContent += parsed.delta
                setStreamingContent(fullContent)
              }
            } catch {
              // Skip invalid JSON
            }
          }
        }
      }
      
      // Add assistant message
      if (fullContent) {
        const assistantMsg: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: fullContent
        }
        setMessages(prev => [...prev, assistantMsg])
        setStreamingContent("")
      }
    } catch (error) {
      console.error('[v0] Chat error:', error)
      // Add error message
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'عذراً، حدث خطأ. حاول مرة أخرى.'
      }
      setMessages(prev => [...prev, errorMsg])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion)
  }

  const handleVideoEnd = () => {
    setIsVideoPlaying(false)
  }

  const handleHadithClick = () => {
    setIsModalOpen(true)
  }

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      {/* Video Background */}
      <VideoBackground
        videoUrl={videoUrl}
        isPlaying={isVideoPlaying}
        onVideoEnd={handleVideoEnd}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="flex items-center justify-between px-4 py-4 border-b border-border/30 bg-background/80 backdrop-blur-sm">
          {/* Right side - Menu & Plus icons */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="text-foreground hover:bg-secondary">
              <Menu className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-foreground hover:bg-secondary">
              <Plus className="w-5 h-5" />
            </Button>
          </div>

          {/* Center - Logo */}
          <Image
            src="/images/hadith-logo.png"
            alt="حديث"
            width={60}
            height={24}
            className="object-contain"
          />

          {/* Left side - Ask Sheikh button */}
          <Button 
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-4 py-2 text-sm font-medium"
          >
            اسأل الشيخ
          </Button>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col px-4 pb-4 overflow-hidden">
          {/* Messages Area - Takes remaining space */}
          <div className="flex-1 overflow-y-auto py-4 space-y-4">
            {/* Empty State */}
            <AnimatePresence mode="wait">
              {messages.length === 0 && !isSearching && !streamingContent && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex items-center justify-center"
                >
                  <p className="text-muted-foreground text-center">
                    مرحباً بك! أنا عمر، جاهز لأجاوبك على أي سؤال يخص الأحاديث الشريفة
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Messages */}
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message.role === 'user' ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary/50 text-foreground border border-border/30'
                  }`}
                >
                  <p className="text-right leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
              </motion.div>
            ))}

            {/* Streaming Message */}
            {streamingContent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-end"
              >
                <div className="max-w-[85%] rounded-2xl px-4 py-3 bg-secondary/50 text-foreground border border-border/30">
                  <p className="text-right leading-relaxed whitespace-pre-wrap">{streamingContent}</p>
                </div>
              </motion.div>
            )}

            {/* Searching Animation */}
            <AnimatePresence>
              {isSearching && currentTopic && (
                <SearchingAnimation topic={currentTopic} />
              )}
            </AnimatePresence>

            {/* Hadith Card */}
            <AnimatePresence>
              {showHadithCard && currentHadith && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="max-w-2xl mx-auto w-full"
                >
                  <HadithCard
                    hadith={currentHadith}
                    onClick={handleHadithClick}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area - Fixed at bottom */}
          <div className="w-full max-w-2xl mx-auto space-y-4 pt-4">
            {/* Input Box */}
            <form onSubmit={handleSubmit} className="relative">
              <div className="bg-secondary/50 backdrop-blur-sm border border-border/50 rounded-2xl p-4">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={placeholderText}
                  disabled={isLoading}
                  className="w-full bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-right disabled:opacity-50"
                  dir="rtl"
                />
                
                {/* Input Actions */}
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="icon"
                      className="text-muted-foreground hover:text-foreground hover:bg-secondary"
                    >
                      <Paperclip className="w-5 h-5" />
                    </Button>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="icon"
                      className="text-muted-foreground hover:text-foreground hover:bg-secondary"
                    >
                      <Mic className="w-5 h-5" />
                    </Button>

                    <Button
                      type="submit"
                      size="icon"
                      disabled={!inputValue.trim() || isLoading}
                      className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </form>

            {/* Quick Suggestions - Below input */}
            {messages.length === 0 && !isSearching && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center gap-3"
              >
                {QUICK_SUGGESTIONS.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="px-6 py-3 bg-secondary/30 hover:bg-secondary/50 border border-border/30 rounded-full text-muted-foreground hover:text-foreground transition-all duration-200 text-sm"
                  >
                    {suggestion}
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        </main>
      </div>

      {/* Hadith Details Modal */}
      <HadithDetailsModal
        hadith={currentHadith}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}
