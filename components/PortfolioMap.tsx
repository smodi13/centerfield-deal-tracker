'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import portfolioData from '@/data/portfolio.json'

type Company = {
  id: number
  name: string
  sector: string
  description: string
  location: string
  status: string
}

const SECTORS = ['All', 'Manufacturing', 'Business Services', 'Healthcare Services', 'Distribution', 'Consumer']

const sectorConfig: Record<string, { icon: string; color: string; border: string; badge: string }> = {
  'Manufacturing': {
    icon: '⚙',
    color: 'from-blue-950 to-navy-800',
    border: 'border-blue-800/40 hover:border-blue-600/60',
    badge: 'bg-blue-900/60 text-blue-300 border border-blue-700/50',
  },
  'Business Services': {
    icon: '◈',
    color: 'from-purple-950 to-navy-800',
    border: 'border-purple-800/40 hover:border-purple-600/60',
    badge: 'bg-purple-900/60 text-purple-300 border border-purple-700/50',
  },
  'Healthcare Services': {
    icon: '+',
    color: 'from-green-950 to-navy-800',
    border: 'border-green-800/40 hover:border-green-600/60',
    badge: 'bg-green-900/60 text-green-300 border border-green-700/50',
  },
  'Distribution': {
    icon: '⬡',
    color: 'from-orange-950 to-navy-800',
    border: 'border-orange-800/40 hover:border-orange-600/60',
    badge: 'bg-orange-900/60 text-orange-300 border border-orange-700/50',
  },
  'Consumer': {
    icon: '★',
    color: 'from-pink-950 to-navy-800',
    border: 'border-pink-800/40 hover:border-pink-600/60',
    badge: 'bg-pink-900/60 text-pink-300 border border-pink-700/50',
  },
}

const sectorCounts = (companies: Company[]) => {
  return SECTORS.slice(1).reduce((acc, s) => {
    acc[s] = companies.filter(c => c.sector === s).length
    return acc
  }, {} as Record<string, number>)
}

export default function PortfolioMap() {
  const [activeSector, setActiveSector] = useState('All')
  const companies = portfolioData as Company[]

  const filtered = activeSector === 'All'
    ? companies
    : companies.filter(c => c.sector === activeSector)

  const counts = sectorCounts(companies)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveSector('All')}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
            activeSector === 'All'
              ? 'bg-gold-500 text-navy-950 border-gold-500'
              : 'bg-transparent text-slate-400 border-navy-600 hover:border-gold-500/50 hover:text-white'
          }`}
        >
          All ({companies.length})
        </button>
        {SECTORS.slice(1).map(sector => {
          const cfg = sectorConfig[sector]
          const isActive = activeSector === sector
          return (
            <button
              key={sector}
              onClick={() => setActiveSector(sector)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                isActive
                  ? 'bg-gold-500 text-navy-950 border-gold-500'
                  : 'bg-transparent text-slate-400 border-navy-600 hover:border-gold-500/50 hover:text-white'
              }`}
            >
              {sector} ({counts[sector] || 0})
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((company, i) => {
            const cfg = sectorConfig[company.sector] || sectorConfig['Manufacturing']
            return (
              <motion.div
                key={company.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -8 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className={`relative bg-gradient-to-br ${cfg.color} border ${cfg.border} rounded-xl p-5 transition-all duration-200 cursor-default group`}
              >
                {company.status === 'Exited' && (
                  <div className="absolute top-3 right-3 text-xs text-slate-500 bg-navy-900/80 border border-navy-700 px-2 py-0.5 rounded-full">
                    Exited
                  </div>
                )}
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-navy-800/80 border border-navy-600/50 flex items-center justify-center text-lg flex-shrink-0">
                    {cfg.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white leading-tight">{company.name}</h3>
                    <div className="text-xs text-slate-500 mt-0.5">{company.location}</div>
                  </div>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed mb-3">{company.description}</p>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${cfg.badge}`}>
                  {company.sector}
                </span>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      <p className="text-xs text-slate-600">
        Source: Centerfield Capital Partners public website and verified press releases. Portfolio reflects current and select exited investments. Centerfield frequently invests as a debt and equity co-investor alongside lead sponsors.
      </p>
    </div>
  )
}
