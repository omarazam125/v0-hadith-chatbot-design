export const maxDuration = 30

// بيانات الأحاديث المخزنة
const HADITH_DATABASE: Record<string, {
  topic: string
  videoUrl: string
  hadith: {
    text: string
    narrator: string
    source: string
    grade: string
    type: string
    explanation: string
    chainOfNarrators: string
    vocabularyExplanation: Record<string, string>
    books: Array<{ name: string; number: string }>
    scholars: string[]
    links: Array<{ title: string; url: string }>
  }
}> = {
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
  const topics: Record<string, string[]> = {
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

// Simple response generator without AI
function generateResponse(userText: string, topic: string | null): string {
  // Check for greetings
  const greetings = ["سلام", "السلام", "مرحبا", "اهلا", "أهلا", "هلا", "صباح", "مساء"]
  const isGreeting = greetings.some(g => userText.includes(g))
  
  if (isGreeting) {
    return "وعليكم السلام ورحمة الله وبركاته! أهلاً بك في تطبيق حديث. أنا هنا لمساعدتك في البحث عن الأحاديث النبوية الشريفة وشرحها والتحقق من صحتها. كيف يمكنني مساعدتك اليوم؟"
  }
  
  // Check for thanks
  const thanks = ["شكر", "جزاك", "بارك"]
  const isThanks = thanks.some(t => userText.includes(t))
  
  if (isThanks) {
    return "وإياك، بارك الله فيك! هل تريد البحث عن حديث آخر؟"
  }
  
  // If asking about hadith with a topic we have
  if (topic && HADITH_DATABASE[topic]) {
    const hadith = HADITH_DATABASE[topic].hadith
    return `وجدت لك حديثاً صحيحاً عن ${topic}:\n\nقال رسول الله ﷺ: "${hadith.text.slice(0, 100)}..."\n\nالراوي: ${hadith.narrator}\nالدرجة: ${hadith.grade}\n\nاضغط على بطاقة الحديث أدناه لمعرفة المزيد من التفاصيل.`
  }
  
  // If asking about hadith topic we don't have
  if (topic) {
    return `أبحث لك عن حديث في موضوع ${topic}... للأسف لم أجد حديثاً محفوظاً في قاعدة البيانات حالياً لهذا الموضوع. جاري إضافة المزيد من الأحاديث قريباً إن شاء الله.`
  }
  
  // Questions about how to use
  const howTo = ["كيف", "طريقة", "استخدم", "أستخدم"]
  const isHowTo = howTo.some(h => userText.includes(h))
  
  if (isHowTo) {
    return "يمكنك استخدام التطبيق بعدة طرق:\n\n1. اكتب موضوع الحديث الذي تبحث عنه (مثل: الصدق، الزكاة، بر الوالدين)\n2. اطلب التحقق من صحة حديث معين\n3. اسأل عن شرح حديث\n\nجرب الآن! مثلاً اكتب: 'أعطني حديث عن الصدق'"
  }
  
  // Default response
  return "أهلاً بك! يمكنك أن تسألني عن أي حديث نبوي شريف. جرب أن تكتب:\n- أعطني حديث عن الصدق\n- ما هي أحاديث الزكاة\n- حديث عن بر الوالدين\n\nوسأبحث لك عن الحديث مع تفاصيله الكاملة."
}

export async function POST(req: Request) {
  const { messages } = await req.json()
  
  // Get the last user message
  const lastMessage = messages[messages.length - 1]
  let userText = ''
  
  // Handle both formats (parts array or direct content)
  if (lastMessage?.parts && Array.isArray(lastMessage.parts)) {
    userText = lastMessage.parts
      .filter((p: { type: string }) => p.type === 'text')
      .map((p: { text: string }) => p.text)
      .join('')
  } else if (lastMessage?.content) {
    userText = lastMessage.content
  }
  
  // Detect topic and generate response
  const topic = detectTopic(userText)
  const hadithData = topic ? HADITH_DATABASE[topic] : null
  const responseText = generateResponse(userText, topic)
  
  // Create a streaming response
  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      // Send the response as SSE chunks
      const responseMessage = {
        type: 'assistant-message',
        message: {
          id: Date.now().toString(),
          role: 'assistant',
          parts: [{ type: 'text', text: responseText }],
        }
      }
      
      // Send message start
      controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'message-start' })}\n\n`))
      
      // Stream text character by character for effect
      for (let i = 0; i < responseText.length; i += 5) {
        const chunk = responseText.slice(i, i + 5)
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'text-delta', delta: chunk })}\n\n`))
        await new Promise(resolve => setTimeout(resolve, 10))
      }
      
      // Send finish
      controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'finish', finishReason: 'stop' })}\n\n`))
      
      // Add hadith metadata if available
      if (hadithData) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ 
          type: 'hadith-data', 
          topic: hadithData.topic,
          videoUrl: hadithData.videoUrl,
          hadith: hadithData.hadith 
        })}\n\n`))
      }
      
      controller.enqueue(encoder.encode('data: [DONE]\n\n'))
      controller.close()
    }
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  })
}
