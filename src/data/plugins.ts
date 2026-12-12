/**
 * Extensible Plugins & Skills Library for HuGo (hugo.smldev.net).
 * Add new plugins or skills anytime by appending entries to PLUGINS_CATALOG or SKILLS_CATALOG.
 */

export interface PluginItem {
  id: string
  name: string
  version: string
  publisher: string
  tier: 'Official' | 'Reference' | 'Curated Pack'
  verified: boolean
  category: string
  description: string
  includes: {
    connectors: string[]
    skills: string[]
    routines?: string[]
  }
  permissions: string[]
  installCmd: string
  manifestPreview: string
}

export interface SkillItem {
  id: string
  name: string
  source: 'Starter Example' | 'Official' | 'Taught Workflow' | 'Script-Powered'
  category: string
  description: string
  files: string[]
  hasScripts: boolean
  skillMdPreview: string
}

export const PLUGINS_CATALOG: PluginItem[] = [
  {
    id: 'github',
    name: 'github',
    version: '1.0.0',
    publisher: 'hugo-official',
    tier: 'Official',
    verified: true,
    category: 'Engineering',
    description: 'Complete GitHub repository automation: pull request security reviews, CI diagnostics, and commit-pinned skill imports.',
    includes: {
      connectors: ['GitHub MCP (HTTP / Local)'],
      skills: ['pr-security-review', 'ci-failure-triage', 'release-notes-draft'],
      routines: ['stale-pr-digest'],
    },
    permissions: ['Read repos', 'Merge / Push (asks first)', 'GitHub OAuth / Token'],
    installCmd: 'hugo plugin install hugo-official/github@1.0.0',
    manifestPreview: `{
  "name": "github",
  "version": "1.0.0",
  "publisher": "hugo-official",
  "verified_signature": "ed25519",
  "permissions": {
    "actions": ["read", "change (ask)"],
    "secrets": ["GITHUB_TOKEN"]
  }
}`,
  },
  {
    id: 'slack',
    name: 'slack',
    version: '1.0.0',
    publisher: 'hugo-official',
    tier: 'Official',
    verified: true,
    category: 'Communication',
    description: 'Monitor key channels, summarize long threads, coordinate incidents, and deliver approval-gated Slack briefings.',
    includes: {
      connectors: ['Slack Cloud Gateway'],
      skills: ['thread-brief', 'incident-handoff'],
      routines: ['morning-channel-digest'],
    },
    permissions: ['Read channels', 'Post messages (asks first)', 'Slack OAuth'],
    installCmd: 'hugo plugin install hugo-official/slack@1.0.0',
    manifestPreview: `{
  "name": "slack",
  "version": "1.0.0",
  "publisher": "hugo-official",
  "verified_signature": "ed25519",
  "permissions": {
    "actions": ["read", "send (ask)"],
    "routines": ["morning-channel-digest.yaml"]
  }
}`,
  },
  {
    id: 'filesystem',
    name: 'filesystem',
    version: '1.0.0',
    publisher: 'hugo-official',
    tier: 'Official',
    verified: true,
    category: 'Local Workspace',
    description: 'Safely inspect project folders, produce clean diffs, and transform local CSV/Markdown datasets inside a confined sandbox.',
    includes: {
      connectors: ['Confined Local Workspace MCP'],
      skills: ['repo-audit', 'csv-normalizer'],
    },
    permissions: ['Read workspace', 'Write files (asks first)', 'Sandboxed'],
    installCmd: 'hugo plugin install hugo-official/filesystem@1.0.0',
    manifestPreview: `{
  "name": "filesystem",
  "version": "1.0.0",
  "publisher": "hugo-official",
  "verified_signature": "ed25519",
  "permissions": {
    "runs_on": "companion_or_sandbox",
    "actions": ["read", "change (ask)"]
  }
}`,
  },
  {
    id: 'postgres',
    name: 'postgres',
    version: '1.0.0',
    publisher: 'hugo-official',
    tier: 'Official',
    verified: true,
    category: 'Data & SQL',
    description: 'Read-first PostgreSQL schema explorer, slow-query doctor, and migration diff reviewer with destructive DDL blocked.',
    includes: {
      connectors: ['Read-Only Postgres MCP'],
      skills: ['slow-query-doctor', 'schema-diff-brief'],
    },
    permissions: ['Read-only queries', 'Read-Only Connection String'],
    installCmd: 'hugo plugin install hugo-official/postgres@1.0.0',
    manifestPreview: `{
  "name": "postgres",
  "version": "1.0.0",
  "publisher": "hugo-official",
  "verified_signature": "ed25519",
  "permissions": {
    "actions": ["read"],
    "secrets": ["PG_READONLY_DSN"]
  }
}`,
  },
  {
    id: 'social-web',
    name: 'social-web',
    version: '1.0.0',
    publisher: 'hugo-official',
    tier: 'Official',
    verified: true,
    category: 'Growth & Social',
    description: 'Browser-backed social drafting, competitor listening, and LinkedIn/X publishing with mandatory final-preview approval.',
    includes: {
      connectors: ['Playwright Browser Preset'],
      skills: ['linkedin-post', 'x-thread-draft', 'competitor-feed-watch'],
    },
    permissions: ['linkedin.com & x.com', 'Publish (always asks)'],
    installCmd: 'hugo plugin install hugo-official/social-web@1.0.0',
    manifestPreview: `{
  "name": "social-web",
  "version": "1.0.0",
  "publisher": "hugo-official",
  "verified_signature": "ed25519",
  "permissions": {
    "sites": ["www.linkedin.com", "x.com"],
    "actions": ["read", "publish (ask)"]
  }
}`,
  },
  {
    id: 'acme-crm',
    name: 'acme-crm',
    version: '1.4.0',
    publisher: 'acme',
    tier: 'Reference',
    verified: true,
    category: 'Revenue & CRM',
    description: 'Open-source Apache-2.0 reference plugin demonstrating how to bundle a custom CRM API, skills, routines, and safety rules.',
    includes: {
      connectors: ['Acme CRM Streamable HTTP'],
      skills: ['account-dossier', 'pipeline-export'],
      routines: ['weekly-deal-hygiene'],
    },
    permissions: ['Read CRM', 'Update records (asks first)', 'CRM API Key'],
    installCmd: 'hugo plugin install acme/acme-crm@1.4.0',
    manifestPreview: `{
  "name": "acme-crm",
  "version": "1.4.0",
  "description": "Search, update and export Acme CRM records.",
  "author": { "name": "Acme" },
  "license": "Apache-2.0"
}`,
  },
  {
    id: 'finops-stripe-guardian',
    name: 'finops-stripe-guardian',
    version: '0.9.2',
    publisher: 'hugo-official',
    tier: 'Curated Pack',
    verified: true,
    category: 'Finance & Ops',
    description: 'Nightly subscription health monitoring, churn alerts, and invoice reconciliation with zero autonomous payment execution.',
    includes: {
      connectors: ['Stripe Gateway MCP'],
      skills: ['churn-alert-brief', 'invoice-reconcile'],
      routines: ['nightly-mrr-audit'],
    },
    permissions: ['Read billing', 'Charges/Refunds (hard ask)', 'Restricted Stripe Key'],
    installCmd: 'hugo plugin install hugo-official/finops-stripe-guardian@0.9.2',
    manifestPreview: `{
  "name": "finops-stripe-guardian",
  "version": "0.9.2",
  "publisher": "hugo-official",
  "verified_signature": "ed25519",
  "permissions": {
    "actions": ["read", "pay (always ask)"]
  }
}`,
  },
  {
    id: 'deep-research-pack',
    name: 'deep-research-pack',
    version: '1.1.0',
    publisher: 'hugo-official',
    tier: 'Curated Pack',
    verified: true,
    category: 'Research & Briefs',
    description: 'Supercharges Deep Research Mode with SEC EDGAR filings, ArXiv papers, contradiction checking, and polished PDF templates.',
    includes: {
      connectors: ['Research & News MCP', 'Cloud Storage'],
      skills: ['gatherer-executive-brief', 'sec-10k-extractor', 'citation-verifier'],
    },
    permissions: ['Read feeds', 'Sandboxed PDF script (checksum pinned)'],
    installCmd: 'hugo plugin install hugo-official/deep-research-pack@1.1.0',
    manifestPreview: `{
  "name": "deep-research-pack",
  "version": "1.1.0",
  "publisher": "hugo-official",
  "verified_signature": "ed25519",
  "scripts": [
    { "path": "scripts/compile_pdf.py", "runtime": "python3", "checksum_pinned": true }
  ]
}`,
  },
]

export const SKILLS_CATALOG: SkillItem[] = [
  {
    id: 'linkedin-post',
    name: 'linkedin-post',
    source: 'Starter Example',
    category: 'Browser & Publishing',
    description: 'Draft and publish a text or image post on LinkedIn using semantic page steps and a mandatory preview-before-post approval card.',
    files: ['SKILL.md', 'manifest.json', 'replay.yaml'],
    hasScripts: false,
    skillMdPreview: `---
name: linkedin-post
description: Publish a text post, optionally with one image, to the signed-in LinkedIn account.
---

# Post to LinkedIn

## Steps
1. Open https://www.linkedin.com/feed/. If sign-in is required, hand off to the user and wait.
2. Snapshot the page and click "Start a post".
3. Type the post body and attach media if provided.
4. Pause for human approval showing the final text and image.
5. After approval, click "Post". Never auto-retry after clicking Post.`,
  },
  {
    id: 'gatherer-brief',
    name: 'gatherer-executive-brief',
    source: 'Script-Powered',
    category: 'Research & Synthesis',
    description: 'Breaks complex topics into orthogonal sub-questions, flags conflicting sources, and renders cited PDF/HTML executive briefs.',
    files: ['SKILL.md', 'manifest.json', 'scripts/render_report.py', 'assets/brief-template.html'],
    hasScripts: true,
    skillMdPreview: `---
name: gatherer-executive-brief
description: Compile a multi-source cited report with contradiction tracking off-context.
---

# Gatherer Executive Brief

## Steps
1. Break the research brief into 4–8 independent sub-questions.
2. Query Research & News connectors and public web pages in parallel.
3. Highlight any conflicting claims with dates and source citations.
4. Run scripts/render_report.py inside the companion sandbox to compile HTML/PDF.
5. Save to Cloud Storage and return an executive summary + download links.`,
  },
  {
    id: 'morning-dag-brief',
    name: 'morning-routine-briefing',
    source: 'Official',
    category: 'Routines & Productivity',
    description: '12-step Morning Routine aggregating unread priority mail, today’s calendar, Jira blockers, and industry news into one clean brief.',
    files: ['SKILL.md', 'manifest.json', 'references/priority-rubric.md'],
    hasScripts: false,
    skillMdPreview: `---
name: morning-routine-briefing
description: Consolidate overnight email, meetings, sprint blockers, and alerts into one 90-second brief.
---

# Morning Briefing

## Steps
1. Collect unread priority email, today's agenda, and active sprint blockers.
2. Skip items already covered in yesterday's briefing.
3. Rank the top 5 decisions needing your attention today.
4. Deliver one clean summary to Slack DM or email.`,
  },
  {
    id: 'expense-portal-replay',
    name: 'expense-portal-submit',
    source: 'Taught Workflow',
    category: 'Finance & Browser',
    description: 'Recorded via Teach Mode: extracts receipt totals using Python, fills your expense portal cleanly, and pauses before submission.',
    files: ['SKILL.md', 'manifest.json', 'replay.yaml', 'scripts/parse_receipt.py'],
    hasScripts: true,
    skillMdPreview: `---
name: expense-portal-submit
description: Parse receipt PDFs in Python and populate expense portal line items via semantic replay.
---

# Expense Portal Submission

## Safety Rules
- Uses resilient semantic element locators with guided fallback.
- Passwords are never recorded; sign-in uses your Encrypted Vault or Live Takeover.
- Always pauses on a clear Approval Card before clicking "Submit Expense Report".`,
  },
  {
    id: 'pr-security-gate',
    name: 'pr-security-review',
    source: 'Official',
    category: 'Engineering & Security',
    description: 'Reviews GitHub pull requests for accidental secret leaks, missing authorization checks, and injection regressions.',
    files: ['SKILL.md', 'manifest.json', 'scripts/diff_scanner.py', 'references/security-checklist.md'],
    hasScripts: true,
    skillMdPreview: `---
name: pr-security-review
description: Automated security audit on pull requests using sandboxed diff checks.
---

# PR Security Review

## Steps
1. Fetch pull request diff via GitHub connector (treated as untrusted external content).
2. Run sandboxed scripts/diff_scanner.py inside the companion computer.
3. Return clear findings with exact file and line citations.
4. Ask for approval before posting review comments on GitHub.`,
  },
  {
    id: 'incident-war-room',
    name: 'incident-triage-coordinator',
    source: 'Official',
    category: 'Operations & SRE',
    description: 'Inspects service status, checks recent deployments, delegates log lookups to specialist teammates, and drafts incident updates.',
    files: ['SKILL.md', 'manifest.json', 'references/runbook-matrix.md'],
    hasScripts: false,
    skillMdPreview: `---
name: incident-triage-coordinator
description: Triage service alerts by checking version parity, recent deploys, and delegating log checks.
---

# Incident Triage Coordinator

## Steps
1. Check live service health and identify any unhealthy or out-of-sync components.
2. Delegate log inspection to @infra-bot via authorized agent-to-agent handoff.
3. Compile a clean incident timeline with rollback options.
4. Ask approval before posting an update to #ops-alerts.`,
  },
]
