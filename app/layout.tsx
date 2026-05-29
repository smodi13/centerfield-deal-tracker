import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Lower Middle Market Deal Tracker | Centerfield Capital Partners',
  description: 'LMM deal activity monitor, interactive LBO model, and Centerfield portfolio map. Built by Sahil Modi.',
  openGraph: {
    title: 'Lower Middle Market Deal Tracker',
    description: 'Built by Sahil Modi for the Analyst/Associate application at Centerfield Capital Partners.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
