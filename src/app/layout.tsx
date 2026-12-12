import type { Metadata, Viewport } from 'next'
import { cookies } from 'next/headers'
import { LanguageProvider } from '@/lib/i18n/LanguageContext'
import type { Language } from '@/lib/i18n/translations'
import './globals.css'

export const metadata: Metadata = {
  title: 'Please Access',
  description: 'Please Access — wifi hotspot & access management',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const stored = (await cookies()).get('please-access-lang')?.value
  const initialLang: Language = stored === 'en' ? 'en' : 'th'

  return (
    <html lang={initialLang}>
      <body>
        <LanguageProvider initialLang={initialLang}>{children}</LanguageProvider>
      </body>
    </html>
  )
}
