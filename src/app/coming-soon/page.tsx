'use client'

import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import { NavBar } from '@/components/NavBar'
import { SiteFooter } from '@/components/SiteFooter'

export default function ComingSoonPage() {
  const { t } = useLanguage()
  const c = t.comingSoon

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-slate-950">
      <div className="fixed top-20 right-10 w-96 h-96 bg-primary-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-20 left-10 w-96 h-96 bg-blue-400/8 rounded-full blur-3xl pointer-events-none" />

      <NavBar />

      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-blue-400 text-white flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Clock className="w-7 h-7" />
          </div>
          <span className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/25 text-primary-400 text-xs font-semibold px-4 py-1.5 rounded-full mb-5">
            {c.badge}
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-4">{c.title}</h1>
          <p className="text-slate-400 max-w-md mx-auto leading-relaxed mb-8">{c.subtitle}</p>
          <div className="flex items-center justify-center gap-3">
            <a
              href="/contact-us"
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              {t.nav.contactUs}
            </a>
            <a
              href="/"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-white font-semibold px-6 py-3 rounded-xl border border-slate-700 hover:border-slate-600 transition-all duration-300"
            >
              {c.backHome}
            </a>
          </div>
        </motion.div>
      </div>

      <SiteFooter />
    </div>
  )
}
