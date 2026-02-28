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

// Hadith data
const HADITH_VIDEO_DATABASE: Record<string, { videoUrl: string; hadith: HadithData }> = {
  الصدق: {
    videoUrl: "/videos/sidq.mp4",
    hadith: {
      text: "عليكم بالصِّدْقِ؛ فإنَّ الصِّدْقَ يَهْدِي إلى البِرِّ، وإنَّ البِرَّ يَهْدِي إلى الجنةِ، وما يزالُ الرَّجُلُ يَصْدُقُ ويتحرَّى الصِّدْقَ حتّى يُكْتَبَ عندَ اللهِ صِدِّيقًا، وإِيَّاكُمُ الكَذِبَ؛ فإنَّ الكَذِبَ يَهْدِي إلى الفُجُورِ، وإنَّ الفُجُورَ يَهْدِي إلى النَّارِ، وما يزالُ الرَّجُلُ يَكْذِبُ ويتحرَّى الكَذِبَ حتّى يُكْتَبَ عندَ اللهِ كَذَّابًا",
      narrator: "عبدالله بن مسعود رضي الله عنه",
      source: "صحيح البخاري (6094)، صحيح مسلم (2607)",
      grade: "صحيح - متفق عليه",
      gradeColor: "green",
      type: "أحادي صحيح",
      explanation: "يأمر النبي صلى الله عليه وسلم بلزوم الصدق في القول والعمل، ويبين أن الصدق طريق إلى البر الذي يجمع كل خير، والبر طريق إلى الجنة. ومن داوم على الصدق وتحراه كُتب عند الله صديقاً. ثم حذر من الكذب لأنه يقود إلى الفجور والانحراف، والفجور يقود إلى النار.",
      chainOfNarrators: "حدثنا أبو بكر بن أبي شيبة، حدثنا عبدالله بن نمير، عن الأعمش، عن شقيق بن سلمة، عن عبدالله بن مسعود رضي الله عنه عن النبي صلى الله عليه وسلم",
      narratorsList: [
        { name: "عبدالله بن مسعود", title: "صحابي جليل", grade: "صحابي", source: "الإصابة في تمييز الصحابة - ابن حجر", details: "من السابقين الأولين إلى الإسلام، وأحد كبار فقهاء الصحابة، خادم رسول الله وصاحب نعليه" },
        { name: "شقيق بن سلمة (أبو وائل)", title: "تابعي", grade: "ثقة مخضرم", source: "تقريب التهذيب - ابن حجر (رقم 2800)", details: "أدرك النبي صلى الله عليه وسلم ولم يلقه، روى عن كبار الصحابة، وثقه ابن معين وأبو حاتم والنسائي" },
        { name: "سليمان بن مهران الأعمش", title: "تابعي صغير", grade: "ثقة حافظ", source: "تقريب التهذيب - ابن حجر (رقم 2615)", details: "من أئمة الحديث في الكوفة، وصفه الذهبي بالحافظ الثقة شيخ الإسلام" },
        { name: "عبدالله بن نمير", title: "محدث", grade: "ثقة", source: "تقريب التهذيب - ابن حجر (رقم 3660)", details: "وثقه أحمد بن حنبل ويحيى بن معين وأبو زرعة الرازي" },
        { name: "أبو بكر بن أبي شيبة", title: "إمام حافظ", grade: "ثقة حافظ", source: "تقريب التهذيب - ابن حجر (رقم 3918)", details: "صاحب المصنف، من كبار الحفاظ، وثقه الجميع" }
      ],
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
        { title: "شرح الحديث في إسلام ويب", url: "https://islamweb.net" }
      ]
    }
  },
  الصدقة: {
    videoUrl: "/videos/sadaqa.mp4",
    hadith: {
      text: "على كلِّ مُسلِمٍ صدقةٌ، قالوا: يا نبيَّ اللهِ فمَن لم يَجِدْ؟ قال: يَعمَلُ بيدِه فيَنفَعُ نفسَه ويتصدَّقُ. قالوا: فإن لم يَستطِعْ؟ قال: يُعينُ ذا الحاجةِ المَلهوفَ. قالوا: فإن لم يَستطِعْ؟ قال: فليَعمَلْ بالمعروفِ وليُمسِكْ عن الشرِّ فإنَّها له صدقةٌ",
      narrator: "أبو موسى الأشعري رضي الله عنه",
      source: "صحيح البخاري (6022)، صحيح مسلم (1008)",
      grade: "صحيح - متفق عليه",
      gradeColor: "green",
      type: "أحادي صحيح",
      explanation: "يبين النبي صلى الله عليه وسلم أن الصدقة واجبة على كل مسلم، وليست محصورة في المال فقط. فمن لم يجد مالاً يعمل بيده ويتصدق من كسبه. ومن لم يستطع يعين المحتاج. ومن لم يستطع فليفعل المعروف ويكف عن الشر، وهذا بحد ذاته صدقة.",
      chainOfNarrators: "حدثنا مسدد قال: حدثنا يحيى عن الأعمش قال: حدثني أبو صالح عن أبي موسى رضي الله عنه عن النبي صلى الله عليه وسلم",
      narratorsList: [
        { name: "أبو موسى الأشعري", title: "صحابي جليل", grade: "صحابي", source: "الإصابة - ابن حجر", details: "عبدالله بن قيس الأشعري، والي البصرة والكوفة، من فقهاء الصحابة وقرائهم" },
        { name: "أبو صالح ذكوان السمان", title: "تابعي", grade: "ثقة ثبت", source: "تقريب التهذيب - ابن حجر (رقم 1841)", details: "من كبار التابعين، روى عن أبي هريرة وأبي موسى وغيرهم، وثقه الجميع" },
        { name: "سليمان الأعمش", title: "تابعي صغير", grade: "ثقة حافظ", source: "تقريب التهذيب (رقم 2615)", details: "من أئمة الحديث في الكوفة، وثقه الأئمة" },
      ],
      vocabularyExplanation: {
        "المَلهوف": "المظلوم المستغيث أو المحتاج الذي أصابته مصيبة",
        "المعروف": "كل ما عُرف من طاعة الله والإحسان إلى الناس",
        "يُمسِك": "يكف ويمتنع"
      },
      books: [
        { name: "صحيح البخاري", number: "6022" },
        { name: "صحيح مسلم", number: "1008" },
        { name: "سنن النسائي", number: "2538" }
      ],
      scholars: ["البخاري", "مسلم", "الألباني", "ابن حجر العسقلاني"],
      links: [
        { title: "الحديث في موقع الدرر السنية", url: "https://dorar.net/hadith" },
        { title: "شرح الحديث في إسلام ويب", url: "https://islamweb.net" }
      ]
    }
  }
}

// Scenario 3 & 4: Grade check database (no video)
const HADITH_GRADE_DATABASE: Record<string, HadithData> = {
  "الصدق يهدي": {
    text: "عليكم بالصِّدْقِ؛ فإنَّ الصِّدْقَ يَهْدِي إلى البِرِّ، وإنَّ البِرَّ يَهْدِي إلى الجنةِ، وما يزالُ الرَّجُلُ يَصْدُقُ ويتحرَّى الصِّدْقَ حتّى يُكْتَبَ عندَ اللهِ صِدِّيقًا، وإِيَّاكُمُ الكَذِبَ؛ فإنَّ الكَذِبَ يَهْدِي إلى الفُجُورِ، وإنَّ الفُجُورَ يَهْدِي إلى النَّارِ، وما يزالُ الرَّجُلُ يَكْذِبُ ويتحرَّى الكَذِبَ حتّى يُكْتَبَ عندَ اللهِ كَذَّابًا",
    narrator: "عبدالله بن مسعود رضي الله عنه",
    source: "صحيح البخاري (6094)، صحيح مسلم (2607)",
    grade: "صحيح - متفق عليه",
    gradeColor: "green",
    type: "أحادي صحيح",
    explanation: "يأمر النبي صلى الله عليه وسلم بلزوم الصدق في القول والعمل، ويبين أن الصدق طريق إلى البر الذي يجمع كل خير، والبر طريق إلى الجنة. ومن داوم على الصدق وتحراه كُتب عند الله صديقاً. ثم حذر من الكذب لأنه يقود إلى الفجور، والفجور يقود إلى النار.",
    chainOfNarrators: "حدثنا أبو بكر بن أبي شيبة، حدثنا عبدالله بن نمير، عن الأعمش، عن شقيق بن سلمة، عن عبدالله بن مسعود رضي الله عنه عن النبي صلى الله عليه وسلم",
    narratorsList: [
      { name: "عبدالله بن مسعود", title: "صحابي جليل", grade: "صحابي", source: "الإصابة في تمييز الصحابة - ابن حجر", details: "من السابقين الأولين إلى الإسلام، وأحد كبار فقهاء الصحابة، خادم رسول الله صلى الله عليه وسلم وصاحب نعليه وسواكه" },
      { name: "شقيق بن سلمة (أبو وائل)", title: "تابعي كبير", grade: "ثقة مخضرم", source: "تقريب التهذيب - ابن حجر (رقم 2800)", details: "أدرك النبي صلى الله عليه وسلم ولم يلقه، روى عن كبار الصحابة كعمر وعلي وابن مسعود، وثقه ابن معين وأبو حاتم والنسائي والعجلي" },
      { name: "سليمان بن مهران الأعمش", title: "أبو محمد الكوفي", grade: "ثقة حافظ", source: "تقريب التهذيب - ابن حجر (رقم 2615)", details: "من أئمة الحديث في الكوفة، وصفه الذهبي بشيخ الإسلام والحافظ الكبير، قال عنه يحيى القطان: ثقة ثقة. وقال أحمد: كان منقياً للحديث" },
      { name: "عبدالله بن نمير الهَمداني", title: "أبو هشام الكوفي", grade: "ثقة", source: "تقريب التهذيب - ابن حجر (رقم 3660)", details: "وثقه أحمد بن حنبل ويحيى بن معين وأبو زرعة الرازي وأبو حاتم الرازي، قال عنه ابن سعد: كان ثقة كثير الحديث" },
      { name: "أبو بكر بن أبي شيبة", title: "عبدالله بن محمد الكوفي", grade: "ثقة حافظ", source: "تقريب التهذيب - ابن حجر (رقم 3918)", details: "صاحب المصنف، من أكابر الحفاظ، قال ابن حجر: ثقة حافظ صاحب تصانيف. وقال الذهبي: الحافظ الإمام سيد الحفاظ" }
    ],
    vocabularyExplanation: {
      "البِر": "اسم جامع للخير كله من فعل الطاعات وترك المنكرات",
      "الصِّدِّيق": "الكثير الصدق المبالغ فيه، وهي أعلى مراتب الصدق",
      "الفُجُور": "الانحراف عن الحق والانبعاث في المعاصي والميل عن الطريق المستقيم",
      "يتحرَّى": "يقصد ويتعمد ويجتهد في الوصول إليه"
    },
    books: [
      { name: "صحيح البخاري", number: "6094" },
      { name: "صحيح مسلم", number: "2607" },
      { name: "سنن أبي داود", number: "4989" },
      { name: "سنن الترمذي", number: "1971" },
      { name: "سنن ابن ماجه", number: "46" }
    ],
    scholars: ["البخاري", "مسلم", "الألباني", "النووي", "ابن حجر العسقلاني"],
    links: [
      { title: "تخريج الحديث في الدرر السنية", url: "https://dorar.net/hadith" },
      { title: "شرح النووي على صحيح مسلم", url: "https://islamweb.net" },
      { title: "فتح الباري - ابن حجر", url: "https://islamweb.net" }
    ]
  },
  "اطلبوا العلم": {
    text: "اطلبوا العِلمَ ولو بالصِّينِ، فإنَّ طلبَ العِلمِ فريضةٌ على كلِّ مُسلِمٍ",
    narrator: "أنس بن مالك رضي الله عنه",
    source: "المعجم الأوسط للطبراني، سنن ابن ماجه (224)، شعب الإيمان للبيهقي (1663)",
    grade: "ضعيف جداً / باطل",
    gradeColor: "red",
    type: "ضعيف لا يُحتج به",
    reasonForGrade: "الحديث ضعيف جداً وحكم عليه ابن حبان بأنه باطل لا أصل له، وذكره ابن الجوزي في الموضوعات. علته الرئيسية: أبو عاتكة طريف بن سليمان، وهو متروك الحديث منكره جداً. ذكره السليماني فيمن عُرف بوضع الحديث. قال البخاري: منكر الحديث. وقال البزار: لا يُعرف أبو العاتكة ولا يُدرى من أين هو فليس لهذا الحديث أصل. وقال العقيلي: لا يُحفظ (ولو بالصين) إلا عن أبي عاتكة وهو متروك الحديث. وقال الألباني: باطل.",
    explanation: "هذا الحديث اشتهر على ألسنة الناس لكنه ضعيف جداً عند جمهور أهل العلم. مع أن معناه صحيح في الحث على طلب العلم، إلا أنه لا يصح نسبته إلى النبي صلى الله عليه وسلم. والمقصود لو صح: الحث على طلب العلم مهما بعدت المسافة، والصين ذُكرت لبعدها عن جزيرة العرب.",
    chainOfNarrators: "رواه الحسن بن عطية بن نجيح، عن أبي عاتكة (طريف بن سليمان)، عن أنس بن مالك رضي الله عنه مرفوعاً",
    narratorsList: [
      { name: "أنس بن مالك", title: "صحابي جليل - خادم رسول الله", grade: "صحابي", source: "الإصابة - ابن حجر", details: "صحابي جليل خدم رسول الله صلى الله عليه وسلم عشر سنين، آخر الصحابة موتاً بالبصرة" },
      { name: "أبو عاتكة - طريف بن سليمان", title: "راوٍ مجهول", grade: "ضعيف جداً / متروك", source: "الميزان للذهبي (2/335)، التقريب لابن حجر", details: "قال البخاري: منكر الحديث. قال ابن حبان: منكر الحديث جداً يروي عن أنس ما لا يشبه حديثه. قال العقيلي: متروك الحديث. ذكره السليماني فيمن عُرف بوضع الحديث. قال ابن معين: لا أعرفه. قال البزار: لا يُعرف ولا يُدرى من أين هو. هو العلة الرئيسية في هذا الحديث" },
      { name: "الحسن بن عطية بن نجيح", title: "راوٍ", grade: "ثقة", source: "تقريب التهذيب - ابن حجر", details: "وثقه النسائي وابن حبان، لكنه تفرد بهذا الحديث عن أبي عاتكة، ونص الحاكم والخطيب على تفرده به" }
    ],
    vocabularyExplanation: {
      "الصِّين": "ذُكرت لبعدها الشديد عن جزيرة العرب، كناية عن أقصى مكان",
      "فريضة": "واجب لازم على كل مسلم ومسلمة"
    },
    books: [
      { name: "سنن ابن ماجه", number: "224" },
      { name: "المعجم الأوسط للطبراني", number: "235" },
      { name: "شعب الإيمان للبيهقي", number: "1663" },
      { name: "الموضوعات لابن الجوزي", number: "1/215" },
      { name: "الكامل في ضعفاء الرجال لابن عدي", number: "4/118" }
    ],
    scholars: ["ابن حبان (باطل)", "ابن الجوزي (موضوع)", "البخاري (منكر)", "الألباني (باطل)", "البيهقي (ضعيف)", "الذهبي (ضعيف)"],
    links: [
      { title: "تحقيق الحديث في شبكة الألوكة", url: "https://www.alukah.net/sharia/0/52341/" },
      { title: "حكم الألباني - السلسلة الضعيفة (416)", url: "https://dorar.net/hadith" },
      { title: "ميزان الاعتدال للذهبي", url: "https://islamweb.net" }
    ]
  }
}

function normalizeArabic(text: string): string {
  return text
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[ؤ]/g, 'و')
    .replace(/[ئ]/g, 'ي')
    .replace(/[ة]/g, 'ه')
    .replace(/[\u064B-\u065F]/g, '')
}

// Detect topic for video scenarios (1 & 2)
function detectVideoTopic(message: string): string | null {
  const n = normalizeArabic(message)
  
  const topics: Record<string, string[]> = {
    الصدقة: ["صدقه", "الصدقه", "تصدق", "يتصدق", "متصدق"],
    الصدق: ["صدق", "الصدق", "الكذب", "صادق", "كاذب"],
  }
  
  // Don't match grade-check queries
  if (n.includes("مرتبه") || n.includes("مرتبة") || n.includes("صحه") || n.includes("صحة") || n.includes("يهدي") || n.includes("اطلبوا") || n.includes("الصين") || n.includes("ولو")) {
    return null
  }
  
  for (const [topic, keywords] of Object.entries(topics)) {
    if (keywords.some(keyword => n.includes(keyword))) {
      return topic
    }
  }
  return null
}

// Detect specific hadith for grade-check scenarios (3 & 4)
function detectGradeQuery(message: string): string | null {
  const n = normalizeArabic(message)
  
  const gradeQueries: Record<string, string[]> = {
    "الصدق يهدي": ["الصدق يهدي", "يهدي الى البر", "يهدي إلى البر", "مرتبه حديث الصدق", "مرتبة حديث الصدق", "صحه حديث الصدق", "صحة حديث الصدق"],
    "اطلبوا العلم": ["اطلبوا العلم", "العلم ولو بالصين", "العلم ولو في الصين", "ولو بالصين"],
  }
  
  for (const [key, keywords] of Object.entries(gradeQueries)) {
    if (keywords.some(keyword => n.includes(normalizeArabic(keyword)))) {
      return key
    }
  }
  return null
}

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  hadith?: HadithData
  showHadithCard?: boolean
}

export function ChatPage() {
  const [inputValue, setInputValue] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [currentHadith, setCurrentHadith] = useState<HadithData | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [searchingTopic, setSearchingTopic] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [streamingContent, setStreamingContent] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const placeholderText = useTypewriter({
    phrases: PLACEHOLDER_PHRASES,
    typingSpeed: 80,
    deletingSpeed: 40,
    pauseDuration: 2500,
  })

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isSearching, streamingContent])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim() || isLoading) return

    const userMessage = inputValue.trim()
    const videoTopic = detectVideoTopic(userMessage)
    const gradeQuery = detectGradeQuery(userMessage)
    
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userMessage
    }
    setMessages(prev => [...prev, userMsg])
    setInputValue("")
    setIsLoading(true)
    setStreamingContent("")
    
    // Scenario 1 & 2: Topic with video
    if (videoTopic && HADITH_VIDEO_DATABASE[videoTopic]) {
      setSearchingTopic(videoTopic)
      setVideoUrl(HADITH_VIDEO_DATABASE[videoTopic].videoUrl)
      setIsVideoPlaying(true)
      setIsSearching(true)
      
      setTimeout(() => {
        setIsSearching(false)
        const hadithData = HADITH_VIDEO_DATABASE[videoTopic].hadith
        const assistantMsg: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `وجدت لك حديثاً عن ${videoTopic}! اضغط على بطاقة الحديث لمعرفة التفاصيل الكاملة.`,
          hadith: hadithData,
          showHadithCard: true
        }
        setMessages(prev => [...prev, assistantMsg])
        setIsLoading(false)
      }, 2500)
      
      return
    }
    
    // Scenario 3 & 4: Grade check (no video)
    if (gradeQuery && HADITH_GRADE_DATABASE[gradeQuery]) {
      setSearchingTopic("مرتبة الحديث")
      setIsSearching(true)
      
      setTimeout(() => {
        setIsSearching(false)
        const hadithData = HADITH_GRADE_DATABASE[gradeQuery]
        const isWeak = hadithData.gradeColor === "red" || hadithData.gradeColor === "orange"
        const assistantMsg: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: isWeak 
            ? `هذا الحديث ${hadithData.grade}. اضغط على البطاقة لمعرفة أسباب الضعف وتفاصيل الجرح والتعديل لكل راوٍ.`
            : `هذا الحديث ${hadithData.grade}. اضغط على البطاقة لمعرفة تفاصيل السند والجرح والتعديل لكل راوٍ في السلسلة.`,
          hadith: hadithData,
          showHadithCard: true
        }
        setMessages(prev => [...prev, assistantMsg])
        setIsLoading(false)
      }, 2000)
      
      return
    }

    // Regular chat - call API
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
      console.error('Chat error:', error)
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

  const handleHadithClick = (hadith: HadithData) => {
    setCurrentHadith(hadith)
    setIsModalOpen(true)
  }

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative overflow-hidden">
      {/* Video Background */}
      <VideoBackground
        videoUrl={videoUrl}
        isPlaying={isVideoPlaying}
        onVideoEnd={handleVideoEnd}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-screen">
        {/* Header */}
        <header className="flex items-center justify-between px-4 py-4 border-b border-border/30 bg-background/80 backdrop-blur-sm shrink-0">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="text-foreground hover:bg-secondary">
              <Menu className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-foreground hover:bg-secondary">
              <Plus className="w-5 h-5" />
            </Button>
          </div>

          <Image
            src="/images/hadith-logo.png"
            alt="حديث"
            width={60}
            height={24}
            className="object-contain"
          />

          <Button 
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-4 py-2 text-sm font-medium"
          >
            اسأل الشيخ
          </Button>
        </header>

        {/* Messages Area */}
        <main className="flex-1 overflow-y-auto px-4 py-4">
          <div className="max-w-3xl mx-auto space-y-4">
            {/* Empty State */}
            <AnimatePresence mode="wait">
              {messages.length === 0 && !isSearching && !streamingContent && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center justify-center py-20"
                >
                  <p className="text-muted-foreground text-center text-lg">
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
                className={`flex flex-col gap-3 ${message.role === 'user' ? 'items-start' : 'items-end'}`}
              >
                {/* Message bubble */}
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary/50 text-foreground border border-border/30'
                  }`}
                >
                  <p className="text-right leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
                
                {/* Hadith Card - part of the message */}
                {message.showHadithCard && message.hadith && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="w-full max-w-xl"
                  >
                    <HadithCard
                      hadith={message.hadith}
                      onClick={() => handleHadithClick(message.hadith!)}
                    />
                  </motion.div>
                )}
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
              {isSearching && searchingTopic && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex justify-end"
                >
                  <SearchingAnimation topic={searchingTopic} />
                </motion.div>
              )}
            </AnimatePresence>

            <div ref={messagesEndRef} />
          </div>
        </main>

        {/* Input Area - Fixed at bottom */}
        <div className="shrink-0 px-4 pb-4 pt-2 bg-gradient-to-t from-background via-background to-transparent">
          <div className="max-w-2xl mx-auto space-y-4">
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

            {/* Quick Suggestions */}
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
        </div>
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
