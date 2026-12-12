export interface RealWorldScenario {
  id: string
  realm: 'At Home' | 'At Work' | 'For Builders' | 'For Founders'
  timeTag: string
  headline: string
  ask: string
  whatHugoDoes: string[]
  humanControl: string
  outcome: string
  toolsUsed: string[]
}

export const REAL_WORLD_SCENARIOS: RealWorldScenario[] = [
  {
    id: 'home-morning',
    realm: 'At Home',
    timeTag: '6:45 AM · Laptop Closed',
    headline: 'Your Family & Life Chief of Staff',
    ask: '"Every weekday at 6:45 AM, check my Gmail, family calendar, kids’ school emails, traffic, and any bills due this week — and send me one 60-second briefing."',
    whatHugoDoes: [
      'Your always-on companion wakes up automatically while your laptop is still asleep in your bag.',
      'Reads overnight school newsletters, pulls soccer practice time changes, checks credit card due dates, and spots a calendar conflict at 4:00 PM.',
      'Ignores junk and items already covered yesterday so you never get spam.',
    ],
    humanControl: 'Only reads your accounts — asks your permission before replying to the coach or moving a calendar invite.',
    outcome: 'One crisp morning brief waiting on your phone before your coffee finishes brewing.',
    toolsUsed: ['Email', 'Calendar', 'Morning Pipeline', 'Always-On Companion'],
  },
  {
    id: 'home-travel',
    realm: 'At Home',
    timeTag: 'Weekend Planning',
    headline: 'Show It Once: Travel, Errands & Price Drops',
    ask: '"Watch Delta and Marriott for our July Italy trip. If nonstop flights drop below $780 or our preferred hotel opens up, prep the booking and ping me."',
    whatHugoDoes: [
      'Uses a browser workflow you showed HuGo once — checking live airline & hotel portals on schedule without breaking when pages change.',
      'Logs into your loyalty portal safely using your encrypted vault (AI never sees your password).',
      'Fills out passenger details and holds right before the final payment screen.',
    ],
    humanControl: 'Payments ALWAYS pause. Your phone buzzes with the exact price and itinerary — tap Approve or Deny.',
    outcome: 'You snag a $340 flight drop at 2:14 AM without refreshing a single tab.',
    toolsUsed: ['Teach Mode', 'Smart Browser', 'Encrypted Vault', '1-Tap Mobile Approval'],
  },
  {
    id: 'home-finances',
    realm: 'At Home',
    timeTag: '100% Private Local',
    headline: 'Private Household Taxes & Document Organizer',
    ask: '"Sort every PDF receipt and W-2 in my Downloads folder into tax categories, build a clean spreadsheet, and keep every file strictly on my Mac."',
    whatHugoDoes: [
      'Runs 100% locally on your computer using local Ollama weights — zero cloud upload, zero external servers.',
      'Executes a sandboxed Python script to extract dates, vendors, and totals from 140 scanned PDFs.',
      'Outputs a categorized tax workbook and flags 3 duplicate subscriptions costing you $64/month.',
    ],
    humanControl: 'Runs strictly offline on your own hardware; script execution is checksum-approved by you first.',
    outcome: 'Hours of tax-season dread finished in 90 seconds with complete privacy.',
    toolsUsed: ['Local Only Mode', 'Local Ollama', 'Sandboxed Python', 'File Workspace'],
  },
  {
    id: 'work-sales-dossier',
    realm: 'At Work',
    timeTag: '15 Min Before Every Call',
    headline: 'Automatic Pre-Meeting Client Dossiers',
    ask: '"Before any external meeting on my calendar, research the company, pull our HubSpot deal history, check open Zendesk tickets, and drop a 1-page brief in Slack."',
    whatHugoDoes: [
      'Triggers automatically 15 minutes before every external call on Google or Outlook Calendar.',
      'Cross-references HubSpot deals, recent Zoom transcripts, open support tickets, and fresh company press releases.',
      'Highlights the 3 talking points that actually matter — including an unresolved support ticket so you aren’t blindsided.',
    ],
    humanControl: 'Reads CRM and tickets silently; asks before logging notes or sending follow-up emails to prospects.',
    outcome: 'You walk into every client call looking like you have a dedicated research analyst.',
    toolsUsed: ['Calendar', 'HubSpot / Salesforce', 'Zendesk', 'Slack'],
  },
  {
    id: 'work-research-pdf',
    realm: 'At Work',
    timeTag: 'Deep Research Mode',
    headline: 'Board-Ready Competitive Reports in Minutes',
    ask: '"Compare the top 6 enterprise security vendors — pricing tiers, SOC 2 posture, real customer complaints, and recent acquisitions — and export a cited PDF."',
    whatHugoDoes: [
      'Launches HuGo’s off-context Deep Research Gatherer so your main chat stays fast and clean.',
      'Fans out across 40+ web pages, SEC filings, and news feeds in parallel — explicitly flagging conflicting claims.',
      'Compiles a polished, fully cited executive report and exports ready-to-share PDF, HTML, and Markdown files.',
    ],
    humanControl: 'Every claim links back to its exact source URL so you can verify facts before sharing with leadership.',
    outcome: 'Two days of analyst legwork delivered in 4 minutes as a boardroom-ready PDF.',
    toolsUsed: ['Deep Research Mode', 'Research & News', 'Smart Browser', 'PDF Export'],
  },
  {
    id: 'work-expenses',
    realm: 'At Work',
    timeTag: 'Every Friday · 4:00 PM',
    headline: 'Hands-Free Expense & Portal Paperwork',
    ask: '"Take every receipt emailed to me this week, log into our legacy expense portal, fill out every line item, and ask me before clicking Submit."',
    whatHugoDoes: [
      'Pulls airline, Uber, and hotel receipts from Gmail and extracts line-item totals automatically.',
      'Opens the corporate expense portal in its own persistent browser — even when the vendor has no API.',
      'If 2FA pops up, uses your 4-layer MFA broker or pings your phone for a 1-tap verification handoff.',
    ],
    humanControl: 'Stops right at the Submit button with a screenshot and summary card for your final tap.',
    outcome: 'Never spend another Friday afternoon clicking through slow enterprise portals.',
    toolsUsed: ['Email', 'Teach Replay', '4-Layer MFA', 'Live Takeover'],
  },
  {
    id: 'builder-pr-squad',
    realm: 'For Builders',
    timeTag: 'Overnight Engineering',
    headline: 'An Autonomous PR & Incident Squad',
    ask: '"Watch our GitHub repos overnight. Review new PRs for security bugs, triage failing CI runs, and delegate database checks to @db-bot."',
    whatHugoDoes: [
      'Specialist bots collaborate inside one shared Engineering channel, delegating schema checks and log inspections cleanly.',
      'Uses Smart Model Routing: cheap fast models triage notifications, Grok-4 / Gemini review diffs, and Opus audits security-critical code.',
      'Treats every PR comment and external webpage as untrusted so prompt injections can never hijack your repo.',
    ],
    humanControl: 'Never merges code or deploys without your explicit approval on desktop or iPhone.',
    outcome: 'Wake up to clean security reviews, diagnosed CI failures, and drafted fixes ready for one-click sign-off.',
    toolsUsed: ['GitHub', 'Team Channels', 'Smart Model Routing', 'Prompt-Injection Defense'],
  },
  {
    id: 'founder-ops',
    realm: 'For Founders',
    timeTag: '24/7 Business Pulse',
    headline: 'Revenue Guardian & Content Engine',
    ask: '"Track Stripe churn and failed invoices nightly, watch competitor launches, and draft our weekly LinkedIn product update for my review."',
    whatHugoDoes: [
      'Monitors Stripe subscriptions and alerts you immediately if an enterprise payment fails or churn spikes.',
      'Compiles competitor feature announcements and drafts a sharp LinkedIn post with visuals using your voice.',
      'Logs exact cloud vs. personal API token spend per bot so you always know your ROI.',
    ],
    humanControl: 'Stripe charges/refunds and public LinkedIn posts ALWAYS wait for your explicit approval.',
    outcome: 'Run a 10-person operation with a lean team and zero unapproved surprises.',
    toolsUsed: ['Stripe', 'LinkedIn Skill', 'Cost Receipts', 'Always-On Routines'],
  },
]
