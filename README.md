# Lower Middle Market Deal Tracker

A professional investment research dashboard built by **Sahil Modi** as part of his application for the Analyst / Associate role at **Centerfield Capital Partners**.

## Overview

This dashboard demonstrates financial modeling ability and understanding of the lower middle market private equity space. It is organized into four sections:

1. **LMM Deal Activity Monitor** - A filterable, sortable table of 28 recent lower middle market M&A transactions from 2024 and 2025, covering Manufacturing, Business Services, Healthcare Services, Distribution, and Consumer sectors.

2. **Sample LBO Model** - An interactive leveraged buyout model built for a fictional company called Midwest Precision Components. All parameters are configurable via sliders, with real-time updates to IRR, MOIC, and year-by-year cash flow tables.

3. **Centerfield Portfolio Sector Map** - A visual breakdown of Centerfield Capital Partners' publicly confirmed portfolio companies organized by sector. Data sourced from public website and verified press releases.

4. **About This Project** - Background on why this was built and contact information.

## Tech Stack

- **Next.js 14** with App Router and TypeScript
- **Recharts** for all charts and data visualizations
- **Framer Motion** for animations and card reveals
- **Tailwind CSS** for layout and styling
- All deal, portfolio, and configuration data stored in JSON files under `/data`

## Data Files

| File | Contents |
|------|----------|
| `data/deals.json` | 28 LMM M&A transactions with company, sector, type, EV, multiples, sponsor, and date |
| `data/portfolio.json` | 17 confirmed Centerfield portfolio companies with sector and description |
| `data/lbo-config.json` | Default parameters, input ranges, and labels for the LBO model |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Notes

- Deal data is compiled from public transaction announcements and industry databases. Terms are representative and for illustrative purposes.
- Portfolio data is sourced from Centerfield Capital Partners' public website and verified press releases.
- The LBO model is simplified for demonstration. It assumes constant margins, no working capital changes, and mandatory debt sweep equal to free cash flow.

## Contact

**Sahil Modi**
- Email: modi.sahil@gmail.com
- Phone: (602) 535-7223
- Open to relocating to Indianapolis, IN
