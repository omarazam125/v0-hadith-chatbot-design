import type { Metadata, Viewport } from 'next'
import { Noto_Kufi_Arabic } from 'next/font/google'
import './globals.css'

const notoKufiArabic = Noto_Kufi_Arabic({ 
  subsets: ["arabic"],
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'حديث - شات بوت الأحاديث النبوية',
  description: 'اسأل عن أي حديث نبوي شريف واحصل على الإجابة الموثقة',
  icons: {
    icon: '/images/hadith-logo.png',
    apple: '/images/hadith-logo.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0f0a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${notoKufiArabic.className} antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
