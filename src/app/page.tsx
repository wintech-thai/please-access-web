'use client'

import clsx from 'clsx'
import { motion } from 'framer-motion'
import { Wifi, UserX, EyeOff, UserCheck as UserCheckIcon, Router, FileClock, Home, Building2, Hotel, ArrowRight } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import { NavBar } from '@/components/NavBar'
import { SiteFooter } from '@/components/SiteFooter'
import ParticleBackground from '@/components/ParticleBackground'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
}

const painIcons = [Wifi, EyeOff, UserX, UserCheckIcon]
const solveIcons = [Router, FileClock]
const tierIcons = [Home, Building2, Hotel]

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-slate-950">
      <NavBar />

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
        <ParticleBackground />
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-24 left-4 sm:left-16 w-80 h-80 bg-primary-600 rounded-full blur-3xl opacity-15 animate-pulse" />
          <div className="absolute top-48 right-4 sm:right-16 w-80 h-80 bg-blue-400 rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }} />
          <div className="absolute inset-0 bg-mesh opacity-25" />
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/25 text-primary-400 text-xs font-semibold px-4 py-1.5 rounded-full mb-7"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse" />
            {t.hero.badge}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight tracking-tight"
          >
            {t.hero.headline}{' '}
            <span className="bg-gradient-to-r from-primary-400 to-blue-300 bg-clip-text text-transparent">
              {t.hero.headlineAccent}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 text-lg text-slate-400 max-w-xl mx-auto leading-relaxed"
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-9 flex items-center justify-center gap-3"
          >
            <a
              href="/coming-soon"
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              {t.hero.ctaSignUp}
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/contact-us"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-white font-semibold px-6 py-3 rounded-xl border border-slate-700 hover:border-slate-600 transition-all duration-300"
            >
              {t.nav.contactUs}
            </a>
          </motion.div>
        </div>
      </section>

      {/* Pain points */}
      <section id="why-access" className="relative py-20 px-6 border-t border-slate-800/60">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              {t.painPoints.heading}
              <span className="bg-gradient-to-r from-primary-400 to-blue-300 bg-clip-text text-transparent">{t.painPoints.headingAccent}</span>
            </h2>
            <p className="text-slate-400">{t.painPoints.subtitle}</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {t.painPoints.items.map((item, i) => {
              const Icon = painIcons[i]
              return (
                <motion.div
                  key={i}
                  {...fadeUp}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="flex items-start gap-4 p-5 rounded-2xl border border-slate-700/50 bg-slate-800/30"
                >
                  <span className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-400 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-white font-semibold text-sm mb-1">{item.title}</p>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How we solve it */}
      <section id="how-we-solve" className="relative py-20 px-6 border-t border-slate-800/60">
        <div className="max-w-4xl mx-auto">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              {t.howWeSolve.heading}
              <span className="bg-gradient-to-r from-primary-400 to-blue-300 bg-clip-text text-transparent">{t.howWeSolve.headingAccent}</span>
            </h2>
            <p className="text-slate-400">{t.howWeSolve.subtitle}</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">
            {t.howWeSolve.items.map((item, i) => {
              const Icon = solveIcons[i]
              return (
                <motion.div
                  key={i}
                  {...fadeUp}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-6"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-blue-400 text-white flex items-center justify-center mb-4 shadow-lg">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-white font-bold mb-2">{item.title}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative py-20 px-6 border-t border-slate-800/60">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              {t.pricing.heading}
              <span className="bg-gradient-to-r from-primary-400 to-blue-300 bg-clip-text text-transparent">{t.pricing.headingAccent}</span>
            </h2>
            <p className="text-slate-400">{t.pricing.subtitle}</p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-5">
            {t.pricing.tiers.map((tier, i) => {
              const Icon = tierIcons[i]
              return (
                <motion.div
                  key={i}
                  {...fadeUp}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={clsx(
                    'relative rounded-2xl border p-6 flex flex-col',
                    tier.featured
                      ? 'border-primary-500/60 bg-primary-500/5 shadow-lg shadow-primary-500/10'
                      : 'border-slate-700/50 bg-slate-800/30'
                  )}
                >
                  {tier.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-500 text-white text-[11px] font-bold px-3 py-1 rounded-full">
                      POPULAR
                    </span>
                  )}
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-blue-400 text-white flex items-center justify-center mb-4 shadow-lg">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-white font-black text-lg">{tier.name}</p>
                  <p className="text-primary-400 text-xs font-semibold mb-4">{tier.users}</p>
                  <div className="mb-4">
                    {tier.priceLabel ? (
                      <span className="text-xl font-black text-white">{tier.priceLabel}</span>
                    ) : (
                      <>
                        <span className="text-3xl font-black text-white">{tier.price}</span>
                        <span className="text-slate-400 text-sm ml-1">{tier.period}</span>
                      </>
                    )}
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed flex-1">{tier.desc}</p>
                </motion.div>
              )
            })}
          </div>

          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.2 }} className="text-center mt-10">
            <p className="text-xs text-slate-500 mb-5">{t.pricing.note}</p>
            <a
              href="/contact-us"
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              {t.pricing.ctaButton}
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
