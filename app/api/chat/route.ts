import {
  consumeStream,
  convertToModelMessages,
  streamText,
  UIMessage,
} from 'ai'

export const maxDuration = 30

// بيانات الأحاديث المخزنة
const HADITH_DATABASE = {
  الصدق: {
    topic: "الصدق",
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
  const topics = {
    الصدق: ["صدق", "الصدق", "الكذب", "صادق"],
    الزكاة: ["زكاة", "الزكاة", "صدقة"],
    الصلاة: ["صلاة", "الصلاة", "صلي"],
    الصوم: ["صوم", "الصوم", "صيام", "رمضان"],
    "بر الوالدين": ["والدين", "الوالدين", "أم", "أب", "بر"]
  }
  
  for (const [topic, keywords] of Object.entries(topics)) {
    if (keywords.some(keyword => message.includes(keyword))) {
      return topic
    }
  }
  return null
}

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()
  
  // Get the last user message
  const lastMessage = messages[messages.length - 1]
  const userText = lastMessage?.parts?.find(p => p.type === 'text')?.text || ''
  
  // Detect topic and get hadith data
  const topic = detectTopic(userText)
  const hadithData = topic ? HADITH_DATABASE[topic as keyof typeof HADITH_DATABASE] : null
  
  // Create system prompt for hadith specialist
  const systemPrompt = `أنت عالم في الحديث النبوي الشريف، متخصص في علم مصطلح الحديث وتخريج الأحاديث.
  
مهمتك:
1. الإجابة على أسئلة المستخدمين حول الأحاديث النبوية
2. توضيح صحة الأحاديث ودرجتها
3. شرح معاني الأحاديث وغريب ألفاظها
4. ذكر مصادر الأحاديث وتخريجها

${hadithData ? `
معلومات الحديث المطلوب:
الموضوع: ${hadithData.topic}
المتن: ${hadithData.hadith.text}
الراوي: ${hadithData.hadith.narrator}
التخريج: ${hadithData.hadith.source}
الدرجة: ${hadithData.hadith.grade}

أجب بطريقة مختصرة أولاً ثم أشر إلى أن المستخدم يمكنه الضغط على الحديث لمعرفة المزيد من التفاصيل.
` : 'أجب على سؤال المستخدم حول الأحاديث النبوية بأفضل ما لديك من علم.'}

أجب باللغة العربية الفصحى بأسلوب واضح ومختصر.`

  const result = streamText({
    model: 'openai/gpt-4o-mini',
    system: systemPrompt,
    messages: await convertToModelMessages(messages),
    abortSignal: req.signal,
  })

  // Add hadith metadata to the response headers
  const headers: Record<string, string> = {}
  if (hadithData) {
    headers['X-Hadith-Topic'] = hadithData.topic
    headers['X-Hadith-Video'] = hadithData.videoUrl
    headers['X-Hadith-Data'] = encodeURIComponent(JSON.stringify(hadithData.hadith))
  }

  return result.toUIMessageStreamResponse({
    originalMessages: messages,
    headers,
    consumeSseStream: consumeStream,
  })
}
