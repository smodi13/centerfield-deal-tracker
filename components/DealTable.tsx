'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import dealsData from '@/data/deals.json'

type Deal = {
  id: number
  company: string
  sector: string
  transactionType: string
  enterpriseValue: number
  evEbitda: number
  debtEbitda: number
  equityContribution: number
  sponsor: string
  closeDate: string
}

type SortDirection = 'asc' | 'desc' | null

const SECTORS = ['All Sectors', 'Manufacturing', 'Business Services', 'Healthcare Services', 'Distribution', 'Consumer']
const TRANSACTION_TYPES = ['All Types', 'Buyout', 'Add-On', 'Recapitalization']

const sectorColors: Record<string, string> = {
  'Manufacturing': 'bg-blue-900/50 text-blue-300 border border-blue-800/50',
  'Business Services': 'bg-purple-900/50 text-purple-300 border border-purple-800/50',
  'Healthcare Services': 'bg-green-900/50 text-green-300 border border-green-800/50',
  'Distribution': 'bg-orange-900/50 text-orange-300 border border-orange-800/50',
  'Consumer': 'bg-pink-900/50 text-pink-300 border border-pink-800/50',
}

const typeColors: Record<string, string> = {
  'Buyout': 'bg-gold-500/15 text-gold-400 border border-gold-500/30',
  'Add-On': 'bg-slate-700/50 text-slate-300 border border-slate-600/50',
  'Recapitalization': 'bg-teal-900/50 text-teal-300 border border-teal-800/50',
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

function SortIcon({ active, direction }: { active: boolean; direction: SortDirection }) {
  if (!active) return <span className="ml-1 text-navy-500 opacity-40">↕</span>
  return <span className="ml-1 text-gold-400">{direction === 'asc' ? '↑' : '↓'}</span>
}

export default function DealTable() {
  const [sectorFilter, setSectorFilter] = useState('All Sectors')
  const [typeFilter, setTypeFilter] = useState('All Types')
  const [sortDir, setSortDir] = useState<SortDirection>('desc')

  const deals = dealsData as Deal[]

  const filtered = useMemo(() => {
    let result = [...deals]
    if (sectorFilter !== 'All Sectors') {
      result = result.filter(d => d.sector === sectorFilter)
    }
    if (typeFilter !== 'All Types') {
      result = result.filter(d => d.transactionType === typeFilter)
    }
    result.sort((a, b) => {
      if (sortDir === 'asc') return a.evEbitda - b.evEbitda
      return b.evEbitda - a.evEbitda
    })
    return result
  }, [deals, sectorFilter, typeFilter, sortDir])

  function toggleSort() {
    setSortDir(prev => prev === 'desc' ? 'asc' : 'desc')
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2">
          <label className="text-sm text-slate-400 font-medium">Sector</label>
          <select
            value={sectorFilter}
            onChange={e => setSectorFilter(e.target.value)}
            className="bg-navy-800 border border-navy-600 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-gold-500 cursor-pointer"
          >
            {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-slate-400 font-medium">Type</label>
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className="bg-navy-800 border border-navy-600 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-gold-500 cursor-pointer"
          >
            {TRANSACTION_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <span className="ml-auto text-sm text-slate-500">
          {filtered.length} transaction{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-navy-700">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-navy-800 border-b border-navy-700">
              <th className="text-left px-4 py-3 text-slate-400 font-semibold">Company</th>
              <th className="text-left px-4 py-3 text-slate-400 font-semibold">Sector</th>
              <th className="text-left px-4 py-3 text-slate-400 font-semibold">Type</th>
              <th className="text-right px-4 py-3 text-slate-400 font-semibold">EV ($M)</th>
              <th
                className="text-right px-4 py-3 text-slate-400 font-semibold cursor-pointer select-none hover:text-gold-400 transition-colors"
                onClick={toggleSort}
              >
                EV / EBITDA
                <SortIcon active={true} direction={sortDir} />
              </th>
              <th className="text-right px-4 py-3 text-slate-400 font-semibold">Debt / EBITDA</th>
              <th className="text-right px-4 py-3 text-slate-400 font-semibold">Equity %</th>
              <th className="text-left px-4 py-3 text-slate-400 font-semibold">Sponsor</th>
              <th className="text-right px-4 py-3 text-slate-400 font-semibold">Close</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((deal, i) => (
              <motion.tr
                key={deal.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: i * 0.03 }}
                className="border-b border-navy-800 table-row-hover transition-colors"
              >
                <td className="px-4 py-3 font-medium text-white">{deal.company}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${sectorColors[deal.sector] || ''}`}>
                    {deal.sector}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${typeColors[deal.transactionType] || ''}`}>
                    {deal.transactionType}
                  </span>
                </td>
                <td className="px-4 py-3 text-right text-slate-200">${deal.enterpriseValue}M</td>
                <td className="px-4 py-3 text-right font-semibold text-gold-400">{deal.evEbitda.toFixed(1)}x</td>
                <td className="px-4 py-3 text-right text-slate-200">{deal.debtEbitda.toFixed(1)}x</td>
                <td className="px-4 py-3 text-right text-slate-200">{deal.equityContribution}%</td>
                <td className="px-4 py-3 text-slate-300">{deal.sponsor}</td>
                <td className="px-4 py-3 text-right text-slate-400">{formatDate(deal.closeDate)}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-500">No transactions match the selected filters.</div>
        )}
      </div>

      <p className="text-xs text-slate-600">
        Source: Compiled from public transaction announcements, press releases, and industry databases. Deal terms are representative of reported or estimated market data and are for illustrative purposes only.
      </p>
    </div>
  )
}
