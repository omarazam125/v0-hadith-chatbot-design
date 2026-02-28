"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, BookOpen, ExternalLink, ScrollText } from "lucide-react"
import { Button } from "@/components/ui/button"

const bukhariHadiths = [
  { title: "حديث الأعمال بالنيات", narrator: "عمر بن الخطاب", number: "1", url: "https://dorar.net/hadith" },
  { title: "حديث جبريل عن الإسلام والإيمان", narrator: "عمر بن الخطاب", number: "50", url: "https://dorar.net/hadith" },
  { title: "حديث الصدق يهدي إلى البر", narrator: "عبدالله بن مسعود", number: "6094", url: "https://dorar.net/hadith" },
  { title: "حديث من كان يؤمن بالله واليوم الآخر", narrator: "أبو هريرة", number: "6018", url: "https://dorar.net/hadith" },
  { title: "حديث لا يؤمن أحدكم حتى يحب لأخيه", narrator: "أنس بن مالك", number: "13", url: "https://dorar.net/hadith" },
  { title: "حديث بني الإسلام على خمس", narrator: "عبدالله بن عمر", number: "8", url: "https://dorar.net/hadith" },
  { title: "حديث على كل مسلم صدقة", narrator: "أبو موسى الأشعري", number: "6022", url: "https://dorar.net/hadith" },
  { title: "حديث المسلم من سلم المسلمون", narrator: "عبدالله بن عمرو", number: "10", url: "https://dorar.net/hadith" },
  { title: "حديث إنما الأعمال بالخواتيم", narrator: "سهل بن سعد", number: "6493", url: "https://dorar.net/hadith" },
  { title: "حديث الحلال بيّن والحرام بيّن", narrator: "النعمان بن بشير", number: "52", url: "https://dorar.net/hadith" },
]

const muslimHadiths = [
  { title: "حديث الإسلام أن تشهد أن لا إله إلا الله", narrator: "عمر بن الخطاب", number: "8", url: "https://dorar.net/hadith" },
  { title: "حديث حق المسلم على المسلم", narrator: "أبو هريرة", number: "2162", url: "https://dorar.net/hadith" },
  { title: "حديث لا تحاسدوا ولا تناجشوا", narrator: "أبو هريرة", number: "2564", url: "https://dorar.net/hadith" },
  { title: "حديث إن الله جميل يحب الجمال", narrator: "عبدالله بن مسعود", number: "91", url: "https://dorar.net/hadith" },
  { title: "حديث الصدق يهدي إلى البر", narrator: "عبدالله بن مسعود", number: "2607", url: "https://dorar.net/hadith" },
  { title: "حديث من غشنا فليس منا", narrator: "أبو هريرة", number: "102", url: "https://dorar.net/hadith" },
  { title: "حديث الطهور شطر الإيمان", narrator: "أبو مالك الأشعري", number: "223", url: "https://dorar.net/hadith" },
  { title: "حديث لا تدخلون الجنة حتى تؤمنوا", narrator: "أبو هريرة", number: "54", url: "https://dorar.net/hadith" },
  { title: "حديث أكمل المؤمنين إيمانا أحسنهم خلقاً", narrator: "أبو هريرة", number: "1468", url: "https://dorar.net/hadith" },
  { title: "حديث إن الله لا ينظر إلى أجسادكم", narrator: "أبو هريرة", number: "2564", url: "https://dorar.net/hadith" },
]

interface HadithLibraryProps {
  isOpen: boolean
  onClose: () => void
}

export function HadithLibrary({ isOpen, onClose }: HadithLibraryProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/90 backdrop-blur-md z-50"
          />

          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-2 md:inset-6 lg:inset-10 bg-gradient-to-br from-card via-card to-secondary/20 border border-primary/20 rounded-3xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border/30 shrink-0">
              <Button variant="ghost" size="icon" onClick={onClose} className="text-muted-foreground hover:text-foreground">
                <X className="w-6 h-6" />
              </Button>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-foreground">مكتبة الأحاديث</h2>
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <ScrollText className="w-5 h-5 text-primary" />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Bukhari */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div className="text-right">
                      <h3 className="text-lg font-bold text-foreground">صحيح البخاري</h3>
                      <p className="text-xs text-muted-foreground">الإمام محمد بن إسماعيل البخاري</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {bukhariHadiths.map((h, index) => (
                      <motion.a
                        key={h.number}
                        href={h.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.05 }}
                        className="flex items-center justify-between p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/10 hover:border-emerald-500/40 transition-all duration-300 group"
                      >
                        <ExternalLink className="w-4 h-4 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="flex-1 text-right">
                          <div className="flex items-center gap-2 justify-end">
                            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              {h.number}
                            </span>
                            <p className="text-sm font-medium text-foreground">{h.title}</p>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">{h.narrator}</p>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </motion.div>

                {/* Muslim */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-right">
                      <h3 className="text-lg font-bold text-foreground">صحيح مسلم</h3>
                      <p className="text-xs text-muted-foreground">الإمام مسلم بن الحجاج النيسابوري</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {muslimHadiths.map((h, index) => (
                      <motion.a
                        key={`${h.number}-${index}`}
                        href={h.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.05 }}
                        className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 border border-primary/10 hover:border-primary/40 transition-all duration-300 group"
                      >
                        <ExternalLink className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="flex-1 text-right">
                          <div className="flex items-center gap-2 justify-end">
                            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                              {h.number}
                            </span>
                            <p className="text-sm font-medium text-foreground">{h.title}</p>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">{h.narrator}</p>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
