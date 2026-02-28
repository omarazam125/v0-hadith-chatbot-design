"use client"

import { useState, useEffect, useCallback, useMemo } from "react"

interface UseTypewriterOptions {
  phrases: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseDuration?: number
}

export function useTypewriter({
  phrases,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000,
}: UseTypewriterOptions) {
  // Ensure phrases is always a valid array
  const validPhrases = useMemo(() => {
    if (!phrases || !Array.isArray(phrases) || phrases.length === 0) {
      return [""]
    }
    return phrases
  }, [phrases])

  const [currentText, setCurrentText] = useState("")
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  const currentPhrase = validPhrases[currentPhraseIndex] || ""

  const typeCharacter = useCallback(() => {
    if (isPaused || !currentPhrase) return

    if (!isDeleting) {
      // Typing
      if (currentText.length < currentPhrase.length) {
        setCurrentText(currentPhrase.slice(0, currentText.length + 1))
      } else {
        // Finished typing, pause before deleting
        setIsPaused(true)
        setTimeout(() => {
          setIsPaused(false)
          setIsDeleting(true)
        }, pauseDuration)
      }
    } else {
      // Deleting
      if (currentText.length > 0) {
        setCurrentText(currentText.slice(0, -1))
      } else {
        // Finished deleting, move to next phrase
        setIsDeleting(false)
        setCurrentPhraseIndex((prev) => (prev + 1) % validPhrases.length)
      }
    }
  }, [currentText, currentPhrase, isDeleting, isPaused, pauseDuration, validPhrases.length])

  useEffect(() => {
    if (!currentPhrase) return
    const speed = isDeleting ? deletingSpeed : typingSpeed
    const timer = setTimeout(typeCharacter, speed)
    return () => clearTimeout(timer)
  }, [typeCharacter, isDeleting, deletingSpeed, typingSpeed, currentPhrase])

  return currentText
}
