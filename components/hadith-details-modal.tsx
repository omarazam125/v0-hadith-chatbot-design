"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, BookOpen, Users, Link2, CheckCircle, ScrollText, FileText, ExternalLink } from "lucide-react"
import type { HadithData } from "@/types/hadith"
import { Button } from "@/components/ui/button"

interface HadithDetailsModalProps {
  hadith: HadithData | null
  isOpen: boolean
  onClose: () => void
}

export function HadithDetailsModal({ hadith, isOpen, onClose }: HadithDetailsModalProps) {
  if (!hadith) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-md z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-4 md:inset-10 lg:inset-20 bg-gradient-to-br from-card via-card to-secondary/30 border border-primary/20 rounded-3xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border/30">
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-6 h-6" />
              </Button>
              
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-foreground">تفاصيل الحديث</h2>
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Main Hadith Text */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 border border-primary/20"
              >
                <div className="flex items-center gap-2 mb-4">
                  <ScrollText className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold text-primary">المتن</h3>
                </div>
                <p className="text-foreground text-lg leading-loose text-right">
                  {`"${hadith.text}"`}
                </p>
              </motion.section>

              {/* Grade & Type */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="bg-secondary/50 rounded-xl p-4 border border-border/30">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-sm text-muted-foreground">الدرجة</span>
                  </div>
                  <p className="text-foreground font-semibold">{hadith.grade}</p>
                </div>
                <div className="bg-secondary/50 rounded-xl p-4 border border-border/30">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-4 h-4 text-primary" />
                    <span className="text-sm text-muted-foreground">النوع</span>
                  </div>
                  <p className="text-foreground font-semibold">{hadith.type}</p>
                </div>
              </motion.section>

              {/* Narrator & Source */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-secondary/30 rounded-2xl p-6 border border-border/30"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">الراوي والتخريج</h3>
                </div>
                <div className="space-y-3">
                  <p className="text-foreground"><span className="text-muted-foreground">الراوي: </span>{hadith.narrator}</p>
                  <p className="text-foreground"><span className="text-muted-foreground">التخريج: </span>{hadith.source}</p>
                </div>
              </motion.section>

              {/* Explanation */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-secondary/30 rounded-2xl p-6 border border-border/30"
              >
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">شرح الحديث</h3>
                </div>
                <p className="text-foreground leading-relaxed text-right">{hadith.explanation}</p>
              </motion.section>

              {/* Chain of Narrators */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-secondary/30 rounded-2xl p-6 border border-border/30"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">السند</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed text-right text-sm">{hadith.chainOfNarrators}</p>
              </motion.section>

              {/* Vocabulary */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-secondary/30 rounded-2xl p-6 border border-border/30"
              >
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">غريب الحديث</h3>
                </div>
                <div className="space-y-3">
                  {Object.entries(hadith.vocabularyExplanation).map(([word, meaning]) => (
                    <div key={word} className="flex items-start gap-3">
                      <span className="text-primary font-bold whitespace-nowrap">{word}:</span>
                      <span className="text-foreground">{meaning}</span>
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* Books */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="bg-secondary/30 rounded-2xl p-6 border border-border/30"
              >
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">الكتب الواردة فيها الحديث</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {hadith.books.map((book) => (
                    <span
                      key={book.name}
                      className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm border border-primary/20"
                    >
                      {book.name} ({book.number})
                    </span>
                  ))}
                </div>
              </motion.section>

              {/* Scholars */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="bg-secondary/30 rounded-2xl p-6 border border-border/30"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">العلماء الذين صححوه</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {hadith.scholars.map((scholar) => (
                    <span
                      key={scholar}
                      className="px-4 py-2 bg-secondary text-foreground rounded-full text-sm border border-border/30"
                    >
                      {scholar}
                    </span>
                  ))}
                </div>
              </motion.section>

              {/* Links */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="bg-secondary/30 rounded-2xl p-6 border border-border/30"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Link2 className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">روابط مفيدة</h3>
                </div>
                <div className="space-y-2">
                  {hadith.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-primary hover:underline group"
                    >
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-[-2px] transition-transform" />
                      <span>{link.title}</span>
                    </a>
                  ))}
                </div>
              </motion.section>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
