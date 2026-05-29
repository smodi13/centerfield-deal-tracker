'use client'

import { motion } from 'framer-motion'

const CONTACT = {
  name: 'Sahil Modi',
  email: 'modi.sahil@gmail.com',
  phone: '(602) 535-7223',
  role: 'Analyst / Associate',
  firm: 'Centerfield Capital Partners',
}

const SKILLS = [
  'LBO Modeling',
  'Credit Analysis',
  'M&A Transaction Screening',
  'Lower Middle Market Deal Flow',
  'Financial Statement Analysis',
  'Portfolio Company Monitoring',
  'Sector Research',
  'Investment Memo Writing',
]

export default function AboutSection() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-navy-800 border border-navy-600 rounded-2xl p-8 text-center"
      >
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold-600 to-gold-400 flex items-center justify-center text-navy-950 text-2xl font-bold mx-auto mb-5">
          SM
        </div>
        <h2 className="text-2xl font-bold text-white mb-1">{CONTACT.name}</h2>
        <p className="text-gold-400 font-medium mb-4">Applying for {CONTACT.role} at {CONTACT.firm}</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href={`mailto:${CONTACT.email}`}
            className="flex items-center gap-2 bg-navy-700 border border-navy-500 hover:border-gold-500/50 text-slate-300 hover:text-white text-sm px-4 py-2 rounded-lg transition-all duration-200"
          >
            <span className="text-gold-400">@</span> {CONTACT.email}
          </a>
          <a
            href={`tel:${CONTACT.phone}`}
            className="flex items-center gap-2 bg-navy-700 border border-navy-500 hover:border-gold-500/50 text-slate-300 hover:text-white text-sm px-4 py-2 rounded-lg transition-all duration-200"
          >
            <span className="text-gold-400">T</span> {CONTACT.phone}
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-navy-800 border border-navy-600 rounded-2xl p-8 space-y-4"
      >
        <h3 className="text-lg font-semibold text-white">About This Project</h3>
        <div className="space-y-3 text-slate-300 leading-relaxed text-sm">
          <p>
            This dashboard was built by Sahil Modi as part of his application for the Analyst / Associate role at Centerfield Capital Partners. Rather than submitting only a resume and cover letter, Sahil built this tool to demonstrate financial modeling ability, command of lower middle market deal mechanics, and genuine interest in how Centerfield deploys capital.
          </p>
          <p>
            The four sections reflect the core work of a PE analyst in this market: tracking live deal activity, building and stress-testing LBO models, understanding a firm's portfolio composition, and communicating findings clearly. All data is stored in structured JSON files to separate logic from content, mirroring how a production deal-tracking tool would be architected.
          </p>
          <p>
            Sahil has studied Centerfield's strategy closely. Centerfield's dual focus on debt and equity financing, its preference for companies with $5M to $30M in EBITDA, and its emphasis on Midwest-headquartered businesses with defensible competitive positions represent exactly the kind of disciplined, thesis-driven investing he wants to learn from and contribute to.
          </p>
          <p>
            Sahil is open to relocating to Indianapolis and is enthusiastic about joining a team where he can develop deep sector expertise and work on transactions from sourcing through exit.
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-navy-800 border border-navy-600 rounded-2xl p-8"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Skills Demonstrated</h3>
        <div className="flex flex-wrap gap-2">
          {SKILLS.map(skill => (
            <span
              key={skill}
              className="text-sm text-gold-300 bg-gold-500/10 border border-gold-500/25 px-3 py-1.5 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-navy-800 border border-navy-600 rounded-2xl p-8 space-y-4"
      >
        <h3 className="text-lg font-semibold text-white">Why Centerfield</h3>
        <ul className="space-y-3 text-sm text-slate-300">
          <li className="flex gap-3">
            <span className="text-gold-400 font-bold mt-0.5">01</span>
            <span>Centerfield's combined debt and equity approach means analysts develop a complete capital structure perspective, not just equity modeling skills. This breadth is rare at firms focused exclusively on buyouts.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-gold-400 font-bold mt-0.5">02</span>
            <span>The LMM focus means smaller, more complex businesses where qualitative judgment on management, competitive positioning, and operational risk matters as much as the spreadsheet. That analytical balance is what Sahil wants to develop.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-gold-400 font-bold mt-0.5">03</span>
            <span>Over $1.5 billion raised across six funds and 25-plus years of operating history in Indianapolis means Centerfield has deep relationships in exactly the industrial and Midwest-centric deal flow where Sahil wants to build expertise.</span>
          </li>
        </ul>
      </motion.div>

      <div className="text-center text-xs text-slate-600 pb-4">
        Built by Sahil Modi. All deal data is for illustrative purposes only. Portfolio data sourced from public records.
      </div>
    </div>
  )
}
