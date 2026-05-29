'use client'

import { useState, useMemo } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  LineChart, Line, ResponsiveContainer, ReferenceLine
} from 'recharts'
import lboConfig from '@/data/lbo-config.json'

type Params = {
  baseRevenue: number
  ebitdaMargin: number
  entryMultiple: number
  revenueGrowth: number
  debtEbitda: number
  interestRate: number
  exitMultiple: number
  holdPeriod: number
  capexPercent: number
  taxRate: number
}

type YearRow = {
  year: number
  revenue: number
  ebitda: number
  interest: number
  capex: number
  ebt: number
  tax: number
  fcf: number
  debtPaydown: number
  debtBalance: number
  equityValue: number
}

function computeModel(params: Params) {
  const {
    baseRevenue, ebitdaMargin, entryMultiple, revenueGrowth,
    debtEbitda, interestRate, exitMultiple, holdPeriod, capexPercent, taxRate
  } = params

  const entryEbitda = baseRevenue * (ebitdaMargin / 100)
  const entryEV = entryEbitda * entryMultiple
  const entryDebt = entryEbitda * debtEbitda
  const entryEquity = entryEV - entryDebt

  const rows: YearRow[] = []
  let debtBalance = entryDebt

  for (let y = 1; y <= holdPeriod; y++) {
    const revenue = baseRevenue * Math.pow(1 + revenueGrowth / 100, y)
    const ebitda = revenue * (ebitdaMargin / 100)
    const interest = debtBalance * (interestRate / 100)
    const capex = revenue * (capexPercent / 100)
    const ebt = ebitda - interest - capex
    const tax = Math.max(0, ebt) * (taxRate / 100)
    const fcf = ebt - tax
    const debtPaydown = Math.min(Math.max(0, fcf), debtBalance)
    debtBalance = debtBalance - debtPaydown

    const exitEbitdaAtYear = revenue * (ebitdaMargin / 100)
    const equityValue = exitEbitdaAtYear * exitMultiple - debtBalance

    rows.push({
      year: y,
      revenue: parseFloat(revenue.toFixed(1)),
      ebitda: parseFloat(ebitda.toFixed(1)),
      interest: parseFloat(interest.toFixed(1)),
      capex: parseFloat(capex.toFixed(1)),
      ebt: parseFloat(ebt.toFixed(1)),
      tax: parseFloat(tax.toFixed(1)),
      fcf: parseFloat(fcf.toFixed(1)),
      debtPaydown: parseFloat(debtPaydown.toFixed(1)),
      debtBalance: parseFloat(debtBalance.toFixed(1)),
      equityValue: parseFloat(equityValue.toFixed(1)),
    })
  }

  const lastRow = rows[rows.length - 1]
  const exitEV = lastRow.revenue * (ebitdaMargin / 100) * exitMultiple
  const exitEquity = exitEV - lastRow.debtBalance
  const moic = exitEquity / entryEquity
  const irr = Math.pow(exitEquity / entryEquity, 1 / holdPeriod) - 1

  return {
    entryEbitda,
    entryEV,
    entryDebt,
    entryEquity,
    exitEV,
    exitEquity,
    moic,
    irr,
    rows,
  }
}

const CHART_COLORS = lboConfig.chartColors

const customTooltipStyle = {
  backgroundColor: '#0c1c30',
  border: '1px solid #1a3760',
  borderRadius: '8px',
  color: '#e2e8f0',
  fontSize: '12px',
}

function SliderInput({
  label, value, onChange, min, max, step, format
}: {
  label: string
  value: number
  onChange: (v: number) => void
  min: number
  max: number
  step: number
  format: (v: number) => string
}) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <label className="text-xs text-slate-400 font-medium">{label}</label>
        <span className="text-sm font-bold text-gold-400">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        className="w-full"
      />
      <div className="flex justify-between text-xs text-navy-500 text-slate-600">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  )
}

function MetricCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="bg-navy-800 border border-navy-600 rounded-xl p-4">
      <div className="text-xs text-slate-400 mb-1">{label}</div>
      <div className="text-2xl font-bold text-gold-400">{value}</div>
      {sub && <div className="text-xs text-slate-500 mt-1">{sub}</div>}
    </div>
  )
}

export default function LBOModel() {
  const cfg = lboConfig
  const def = cfg.defaults
  const ranges = cfg.ranges

  const [params, setParams] = useState<Params>({
    baseRevenue: def.baseRevenue,
    ebitdaMargin: def.ebitdaMargin,
    entryMultiple: def.entryMultiple,
    revenueGrowth: def.revenueGrowth,
    debtEbitda: def.debtEbitda,
    interestRate: def.interestRate,
    exitMultiple: def.exitMultiple,
    holdPeriod: def.holdPeriod,
    capexPercent: def.capexPercent,
    taxRate: def.taxRate,
  })

  function set(key: keyof Params) {
    return (v: number) => setParams(prev => ({ ...prev, [key]: v }))
  }

  const result = useMemo(() => computeModel(params), [params])

  const irrPct = (result.irr * 100).toFixed(1)
  const moicStr = result.moic.toFixed(2)

  const returnsBridge = [
    { name: 'Entry Equity', value: parseFloat(result.entryEquity.toFixed(1)), fill: '#1a3760' },
    { name: 'Debt Paydown', value: parseFloat((result.entryDebt - result.rows[result.rows.length - 1].debtBalance).toFixed(1)), fill: '#22c55e' },
    { name: 'EBITDA Growth', value: parseFloat((result.exitEV - result.entryEV).toFixed(1)), fill: '#c9a84c' },
    { name: 'Exit Equity', value: parseFloat(result.exitEquity.toFixed(1)), fill: '#c9a84c' },
  ]

  const debtPaydownData = [
    { year: 'Entry', debt: parseFloat(result.entryDebt.toFixed(1)), equity: parseFloat(result.entryEquity.toFixed(1)) },
    ...result.rows.map(r => ({
      year: `Year ${r.year}`,
      debt: r.debtBalance,
      equity: r.equityValue,
    })),
  ]

  function resetDefaults() {
    setParams({
      baseRevenue: def.baseRevenue,
      ebitdaMargin: def.ebitdaMargin,
      entryMultiple: def.entryMultiple,
      revenueGrowth: def.revenueGrowth,
      debtEbitda: def.debtEbitda,
      interestRate: def.interestRate,
      exitMultiple: def.exitMultiple,
      holdPeriod: def.holdPeriod,
      capexPercent: def.capexPercent,
      taxRate: def.taxRate,
    })
  }

  return (
    <div className="space-y-8">
      <div className="bg-navy-800/60 border border-navy-600 rounded-xl p-4 text-sm text-slate-400">
        <span className="text-gold-400 font-semibold">{cfg.company.name}.</span>{' '}
        {cfg.company.description}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard label="Entry Equity" value={`$${result.entryEquity.toFixed(1)}M`} sub={`EV: $${result.entryEV.toFixed(1)}M`} />
        <MetricCard label="Exit Equity" value={`$${result.exitEquity.toFixed(1)}M`} sub={`EV: $${result.exitEV.toFixed(1)}M`} />
        <MetricCard
          label="IRR"
          value={`${irrPct}%`}
          sub={parseFloat(irrPct) >= 20 ? 'Exceeds typical PE hurdle' : 'Below typical 20% hurdle'}
        />
        <MetricCard label="MOIC" value={`${moicStr}x`} sub={`Over ${params.holdPeriod}-year hold`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-navy-800 border border-navy-700 rounded-xl p-5 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-white">Model Inputs</h3>
            <button
              onClick={resetDefaults}
              className="text-xs text-slate-500 hover:text-gold-400 transition-colors border border-navy-600 px-2 py-1 rounded"
            >
              Reset
            </button>
          </div>

          <SliderInput
            label="Entry EV / EBITDA (x)"
            value={params.entryMultiple}
            onChange={set('entryMultiple')}
            min={ranges.entryMultiple.min}
            max={ranges.entryMultiple.max}
            step={ranges.entryMultiple.step}
            format={v => `${v.toFixed(1)}x`}
          />
          <SliderInput
            label="Revenue Growth Rate (%)"
            value={params.revenueGrowth}
            onChange={set('revenueGrowth')}
            min={ranges.revenueGrowth.min}
            max={ranges.revenueGrowth.max}
            step={ranges.revenueGrowth.step}
            format={v => `${v}%`}
          />
          <SliderInput
            label="EBITDA Margin (%)"
            value={params.ebitdaMargin}
            onChange={set('ebitdaMargin')}
            min={ranges.ebitdaMargin.min}
            max={ranges.ebitdaMargin.max}
            step={ranges.ebitdaMargin.step}
            format={v => `${v}%`}
          />
          <SliderInput
            label="Debt / EBITDA at Entry (x)"
            value={params.debtEbitda}
            onChange={set('debtEbitda')}
            min={ranges.debtEbitda.min}
            max={ranges.debtEbitda.max}
            step={ranges.debtEbitda.step}
            format={v => `${v.toFixed(1)}x`}
          />
          <SliderInput
            label="Interest Rate (%)"
            value={params.interestRate}
            onChange={set('interestRate')}
            min={ranges.interestRate.min}
            max={ranges.interestRate.max}
            step={ranges.interestRate.step}
            format={v => `${v.toFixed(1)}%`}
          />
          <SliderInput
            label="Exit EV / EBITDA (x)"
            value={params.exitMultiple}
            onChange={set('exitMultiple')}
            min={ranges.exitMultiple.min}
            max={ranges.exitMultiple.max}
            step={ranges.exitMultiple.step}
            format={v => `${v.toFixed(1)}x`}
          />
          <SliderInput
            label="Hold Period (Years)"
            value={params.holdPeriod}
            onChange={set('holdPeriod')}
            min={ranges.holdPeriod.min}
            max={ranges.holdPeriod.max}
            step={ranges.holdPeriod.step}
            format={v => `${v} yr`}
          />
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
            <h3 className="font-semibold text-white mb-4">Returns Bridge</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={returnsBridge} margin={{ top: 4, right: 8, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a3760" />
                <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}M`} />
                <Tooltip
                  contentStyle={customTooltipStyle}
                  formatter={(v: number) => [`$${v.toFixed(1)}M`, '']}
                />
                <Bar dataKey="value" fill={CHART_COLORS.equity} radius={[4, 4, 0, 0]}>
                  {returnsBridge.map((entry, i) => (
                    <rect key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
            <h3 className="font-semibold text-white mb-4">Debt Paydown Schedule</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={debtPaydownData} margin={{ top: 4, right: 8, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a3760" />
                <XAxis dataKey="year" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}M`} />
                <Tooltip
                  contentStyle={customTooltipStyle}
                  formatter={(v: number, name: string) => [`$${v.toFixed(1)}M`, name === 'debt' ? 'Debt Balance' : 'Equity Value']}
                />
                <Legend
                  formatter={(value) => value === 'debt' ? 'Debt Balance' : 'Equity Value'}
                  wrapperStyle={{ color: '#94a3b8', fontSize: '12px' }}
                />
                <Line type="monotone" dataKey="debt" stroke={CHART_COLORS.debt} strokeWidth={2.5} dot={{ fill: CHART_COLORS.debt, r: 4 }} />
                <Line type="monotone" dataKey="equity" stroke={CHART_COLORS.equity} strokeWidth={2.5} dot={{ fill: CHART_COLORS.equity, r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-navy-800 border border-navy-700 rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-navy-700">
          <h3 className="font-semibold text-white">Year-by-Year Cash Flow Summary ($M)</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-navy-900/50">
                <th className="text-left px-4 py-2.5 text-slate-400 font-medium">Year</th>
                <th className="text-right px-4 py-2.5 text-slate-400 font-medium">Revenue</th>
                <th className="text-right px-4 py-2.5 text-slate-400 font-medium">EBITDA</th>
                <th className="text-right px-4 py-2.5 text-slate-400 font-medium">Interest</th>
                <th className="text-right px-4 py-2.5 text-slate-400 font-medium">CapEx</th>
                <th className="text-right px-4 py-2.5 text-slate-400 font-medium">FCF</th>
                <th className="text-right px-4 py-2.5 text-slate-400 font-medium">Debt Paydown</th>
                <th className="text-right px-4 py-2.5 text-slate-400 font-medium">Debt Balance</th>
              </tr>
            </thead>
            <tbody>
              {result.rows.map(row => (
                <tr key={row.year} className="border-t border-navy-800 hover:bg-navy-800/40 transition-colors">
                  <td className="px-4 py-2.5 font-medium text-white">Year {row.year}</td>
                  <td className="px-4 py-2.5 text-right text-slate-200">${row.revenue.toFixed(1)}</td>
                  <td className="px-4 py-2.5 text-right text-gold-400 font-medium">${row.ebitda.toFixed(1)}</td>
                  <td className="px-4 py-2.5 text-right text-slate-400">(${row.interest.toFixed(1)})</td>
                  <td className="px-4 py-2.5 text-right text-slate-400">(${row.capex.toFixed(1)})</td>
                  <td className={`px-4 py-2.5 text-right font-medium ${row.fcf >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    ${row.fcf.toFixed(1)}
                  </td>
                  <td className="px-4 py-2.5 text-right text-green-400">${row.debtPaydown.toFixed(1)}</td>
                  <td className="px-4 py-2.5 text-right text-slate-300">${row.debtBalance.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-slate-600">
        This model is simplified and for illustrative purposes only. It assumes constant EBITDA margins, no working capital changes, mandatory debt sweep equal to free cash flow, and no transaction fees or management fees. Entry revenue assumption: ${params.baseRevenue}M.
      </p>
    </div>
  )
}
