export interface NarratorInfo {
  name: string
  title: string
  grade: string
  source: string
  details: string
}

export interface HadithData {
  text: string
  narrator: string
  source: string
  grade: string
  gradeColor: "green" | "red" | "yellow" | "orange"
  type: string
  explanation: string
  chainOfNarrators: string
  narratorsList?: NarratorInfo[]
  reasonForGrade?: string
  vocabularyExplanation: Record<string, string>
  books: { name: string; number: string }[]
  scholars: string[]
  links: { title: string; url: string }[]
}

export interface HadithResponse {
  topic: string
  videoUrl: string
  hadith: HadithData
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  hadithData?: HadithData
  topic?: string
}
