export const maxDuration = 30

// Simple response generator
function generateResponse(userText: string, conversationHistory: Array<{ role: string; content: string }>): string {
  const lowerText = userText.toLowerCase()
  
  // Check for greetings
  const greetings = ["سلام", "السلام", "مرحبا", "اهلا", "أهلا", "هلا", "صباح", "مساء", "هاي", "hi", "hello"]
  const isGreeting = greetings.some(g => lowerText.includes(g))
  
  if (isGreeting) {
    return "وعليكم السلام ورحمة الله وبركاته! أنا عمر، جاهز أساعدك في البحث عن الأحاديث النبوية الشريفة. كيف أقدر أساعدك؟"
  }
  
  // Check for thanks
  const thanks = ["شكر", "جزاك", "بارك", "ممتاز", "حلو", "رائع"]
  const isThanks = thanks.some(t => lowerText.includes(t))
  
  if (isThanks) {
    return "وإياك! الله يبارك فيك. تبغى تسأل عن حديث ثاني؟"
  }
  
  // Check for identity questions
  const identity = ["من انت", "مين انت", "اسمك", "عرفني", "تعريف"]
  const isIdentity = identity.some(i => lowerText.includes(i))
  
  if (isIdentity) {
    return "أنا عمر، مساعدك الذكي للأحاديث النبوية الشريفة. أقدر أساعدك في:\n\n• البحث عن أحاديث في أي موضوع\n• التحقق من صحة الأحاديث\n• شرح معاني الأحاديث\n• معرفة تخريج الأحاديث ومصادرها"
  }
  
  // Check for hadith-related topics
  const hadithTopics = {
    الصدق: ["صدق", "الصدق", "الكذب", "صادق", "كذب"],
    الزكاة: ["زكاة", "الزكاة", "صدقة", "زكاه"],
    الصلاة: ["صلاة", "الصلاة", "صلي", "صلاه"],
    الصوم: ["صوم", "الصوم", "صيام", "رمضان"],
    "بر الوالدين": ["والدين", "الوالدين", "أم", "أب", "بر", "والديك"],
    الصبر: ["صبر", "الصبر", "صابر"],
    الأمانة: ["أمانة", "الأمانة", "أمين"],
    التوبة: ["توبة", "التوبة", "تائب", "استغفار"],
    العلم: ["علم", "العلم", "طلب العلم", "عالم"],
    الدعاء: ["دعاء", "الدعاء", "ادعو", "دعوة"]
  }
  
  for (const [topic, keywords] of Object.entries(hadithTopics)) {
    if (keywords.some(keyword => lowerText.includes(keyword))) {
      if (topic === "الصدق") {
        return `وجدت لك حديثاً صحيحاً عن ${topic}! اضغط على بطاقة الحديث لمعرفة التفاصيل الكاملة.`
      }
      return `موضوع ${topic} موضوع مهم جداً! حالياً عندي حديث عن الصدق جاهز بكل التفاصيل. جرب تكتب: "أعطني حديث عن الصدق" وراح تشوف الحديث مع فيديو توضيحي.`
    }
  }
  
  // Check for questions about how to use
  const howTo = ["كيف", "طريقة", "استخدم", "أستخدم", "شلون", "ازاي"]
  const isHowTo = howTo.some(h => lowerText.includes(h))
  
  if (isHowTo) {
    return "استخدامي سهل جداً:\n\n1. اكتب موضوع الحديث (مثل: الصدق، الأمانة)\n2. أو اطلب التحقق من صحة حديث\n3. أو اسأل عن شرح حديث معين\n\nجرب الحين! اكتب: 'أعطني حديث عن الصدق'"
  }
  
  // Check for verification requests
  const verify = ["صحة", "صحيح", "ضعيف", "موضوع", "تحقق", "هل صحيح"]
  const isVerify = verify.some(v => lowerText.includes(v))
  
  if (isVerify) {
    return "للتحقق من صحة حديث، اكتب لي نص الحديث وراح أبحث لك عن درجته ومن صححه أو ضعفه من العلماء."
  }
  
  // Check for explanation requests
  const explain = ["شرح", "اشرح", "معنى", "يعني", "فسر"]
  const isExplain = explain.some(e => lowerText.includes(e))
  
  if (isExplain) {
    return "أقدر أشرح لك أي حديث! اكتب نص الحديث أو موضوعه وراح أعطيك الشرح الكامل مع غريب الحديث."
  }
  
  // Default conversational response
  const defaultResponses = [
    "أهلاً! تقدر تسألني عن أي حديث نبوي. جرب تكتب: 'أعطني حديث عن الصدق'",
    "كيف أقدر أساعدك اليوم؟ أقدر أبحث لك عن أحاديث، أتحقق من صحتها، أو أشرحها لك.",
    "مرحباً! أنا متخصص في الأحاديث النبوية. اكتب موضوع الحديث وأنا أبحث لك.",
  ]
  
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
}

export async function POST(req: Request) {
  const { messages } = await req.json()
  
  // Get the last user message
  const lastMessage = messages[messages.length - 1]
  const userText = lastMessage?.content || ''
  
  // Generate response
  const responseText = generateResponse(userText, messages)
  
  // Create a streaming response
  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      // Stream text for typing effect
      for (let i = 0; i < responseText.length; i += 3) {
        const chunk = responseText.slice(i, i + 3)
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'text-delta', delta: chunk })}\n\n`))
        await new Promise(resolve => setTimeout(resolve, 15))
      }
      
      // Send finish
      controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'finish' })}\n\n`))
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
