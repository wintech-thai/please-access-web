'use client'

import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import { deriveSiblingDomain } from '@/lib/domain'
import { LangToggle } from './LangToggle'

const navAnchors = ['/#why-access', '/#how-we-solve', '/#pricing']

export function NavBar() {
  const { t } = useLanguage()
  const router = useRouter()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogoClick = () => {
    setIsOpen(false)
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      router.push('/')
    }
  }

  const handleLoginClick = () => {
    setIsOpen(false)
    if (typeof window === 'undefined') return
    const adminDomain = deriveSiblingDomain(window.location.hostname, 'admin')
    window.open(`https://${adminDomain}`, '_blank', 'noopener,noreferrer')
  }

  const handleAnchorClick = (href: string) => {
    setIsOpen(false)
    if (href.includes('#') && pathname === '/') {
      const anchor = href.split('#')[1]
      setTimeout(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 150)
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-lg border-b border-slate-700/50">
      <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 shrink-0"
        >
          <img src="/logo.svg" alt="Please Access" width={36} height={36} className="rounded-lg" />
          <span className="text-xl font-bold text-white">
            Please<span className="text-primary-400"> Access</span>
          </span>
        </motion.button>

        <div className="hidden md:flex items-center justify-between flex-1 ml-12">
          <div className="flex items-center gap-2">
            {t.footer.links.map((link, i) => (
              <a
                key={i}
                href={navAnchors[i]}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-700/60 transition-all"
              >
                {link}
              </a>
            ))}
            <a
              href="/coming-soon"
              className="ml-2 px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-primary-500 hover:bg-primary-400 transition-all"
            >
              {t.nav.signUp}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/contact-us"
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                pathname === '/contact-us'
                  ? 'border border-primary-500/60 bg-primary-500/10 text-primary-300'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/60'
              }`}
            >
              {t.nav.contactUs}
            </a>
            <a
              href="/privacy"
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                pathname === '/privacy'
                  ? 'border border-primary-500/60 bg-primary-500/10 text-primary-300'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/60'
              }`}
            >
              {t.nav.privacy}
            </a>
            <span className="text-slate-700">|</span>
            <button
              type="button"
              onClick={handleLoginClick}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-700/60 transition-all"
            >
              {t.nav.login}
            </button>
            <LangToggle />
          </div>
        </div>

        <div className="md:hidden flex items-center gap-2 ml-auto">
          <LangToggle />
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-label="Toggle menu"
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/60 transition-colors"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-slate-700/50 bg-slate-900"
          >
            <div className="px-4 py-3 space-y-1">
              {t.footer.links.map((link, i) => (
                <a
                  key={i}
                  href={navAnchors[i]}
                  onClick={() => handleAnchorClick(navAnchors[i])}
                  className="block px-4 py-3 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-700/60 transition-all"
                >
                  {link}
                </a>
              ))}
              <a
                href="/coming-soon"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-lg text-sm font-semibold text-white bg-primary-500 hover:bg-primary-400 transition-all"
              >
                {t.nav.signUp}
              </a>
              <div className="h-px bg-slate-700/50 my-2" />
              <a
                href="/contact-us"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-700/60 transition-all"
              >
                {t.nav.contactUs}
              </a>
              <a
                href="/privacy"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-700/60 transition-all"
              >
                {t.nav.privacy}
              </a>
              <button
                type="button"
                onClick={handleLoginClick}
                className="w-full text-left block px-4 py-3 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-700/60 transition-all"
              >
                {t.nav.login}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
