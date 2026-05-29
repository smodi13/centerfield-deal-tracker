'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import dynamic from 'next/dynamic'

const DealTable = dynamic(() => import('@/components/DealTable'), { ssr: false })
const LBOModel = dynamic(() => import('@/components/LBOModel'), { ssr: false })
const PortfolioMap = dynamic(() => import('@/components/PortfolioMap'), { ssr: false })
const AboutSection = dynamic(() => import('@/components/AboutSection'), { ssr: false })

type Tab = 'deals' | 'lbo' | 'portfolio' | 'about'

const TABS: { id: Tab; label: string; shortLabel: string; desc: string }[] = [
  {
    id: 'deals',
    label: 'LMM Deal Activity Monitor',
    shortLabel: 'Deal Monitor',
    desc: '28 recent lower middle market M&A transactions from 2024 to 2025',
  },
  {
    id: 'lbo',
    label: 'Sample LBO Model',
    shortLabel: 'LBO Model',
    desc: 'Interactive returns model for Midwest Precision Components',
  },
  {
    id: 'portfolio',
    label: 'Centerfield Portfolio Map',
    shortLabel: 'Portfolio',
    desc: 'Sector breakdown of confirmed Centerfield portfolio companies',
  },
  {
    id: 'about',
    label: 'About This Project',
    shortLabel: 'About',
    desc: 'Built by Sahil Modi for the Analyst / Associate application',
  },
]

const sectionContent: Record<Tab, React.ComponentType> = {
  deals: DealTable,
  lbo: LBOModel,
  portfolio: PortfolioMap,
  about: AboutSection,
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('deals')
  const contentRef = useRef<HTMLDivElement>(null)

  function handleTabChange(tab: Tab) {
    setActiveTab(tab)
    setTimeout(() => {
      contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  const ActiveComponent = sectionContent[activeTab]
  const activeTabInfo = TABS.find(t => t.id === activeTab)!

  return (
    <div className="min-h-screen bg-[#050c1a]">
      <header className="sticky top-0 z-50 bg-[#050c1a]/95 backdrop-blur-md border-b border-[#102540]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white leading-tight tracking-wide">LOWER MIDDLE MARKET</span>
                <span className="text-xs text-[#c9a84c] font-medium tracking-widest">DEAL TRACKER</span>
              </div>
              <div className="hidden sm:block w-px h-8 bg-[#1a3760] mx-2" />
              <span className="hidden sm:block text-xs text-slate-500">Centerfield Capital Partners Application</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-600">Sahil Modi</span>
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#c9a84c] to-[#a8872a] flex items-center justify-center text-[#050c1a] text-xs font-bold">
                SM
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-[#102540]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0c1c30] via-[#050c1a] to-[#050c1a]" />
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, #c9a84c 0%, transparent 50%), radial-gradient(circle at 80% 50%, #1a3760 0%, transparent 50%)'
        }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/25 text-[#c9a84c] text-xs font-medium px-3 py-1.5 rounded-full mb-5">
              Analyst / Associate Application
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3 leading-tight">
              Lower Middle Market<br />
              <span className="text-[#c9a84c]">Deal Tracker</span>
            </h1>
            <p className="text-slate-400 text-base max-w-xl mb-6">
              A purpose-built research dashboard covering LMM M&A activity, interactive LBO modeling, and Centerfield Capital Partners portfolio analysis.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
                28 LMM transactions tracked
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                Interactive LBO model
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                17 confirmed portfolio companies
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#102540] mt-2">
          <div className="flex overflow-x-auto scrollbar-none gap-0">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`relative flex-shrink-0 px-5 py-4 text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'text-[#c9a84c]'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#c9a84c]"
                    transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div ref={contentRef} className="py-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="mb-6">
              <h2 className="text-xl font-bold text-white">{activeTabInfo.label}</h2>
              <p className="text-sm text-slate-500 mt-1">{activeTabInfo.desc}</p>
            </div>
            <ActiveComponent />
          </motion.div>
        </div>
      </div>

      <footer className="border-t border-[#102540] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
            <div>
              Built by <span className="text-slate-400">Sahil Modi</span> for the Centerfield Capital Partners Analyst / Associate application.
              Open to relocating to Indianapolis.
            </div>
            <div className="flex gap-4">
              <a href="mailto:modi.sahil@gmail.com" className="hover:text-[#c9a84c] transition-colors">modi.sahil@gmail.com</a>
              <span>|</span>
              <a href="tel:6025357223" className="hover:text-[#c9a84c] transition-colors">(602) 535-7223</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
