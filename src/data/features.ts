export interface FeatureCapability {
  title: string
  summary: string
  categoryLabel: string
  bullets: string[]
}

export interface FeatureGroup {
  slug: string
  indexNum: string
  eyebrow: string
  title: string
  italicWord: string
  shortTitle: string
  tagline: string
  description: string
  workflows: string[]
  stats: { label: string; value: string }[]
  capabilities: FeatureCapability[]
  codeTitle: string
  codeLang: string
  codeSnippet: string
}

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    slug: 'agents-roster',
    indexNum: '01',
    eyebrow: 'Autonomous Teams & Research',
    title: 'Named Teammates That',
    italicWord: 'Collaborate.',
    shortTitle: 'Teams & Research',
    tagline: 'Build a roster of specialist bots that work in shared channels, hand off tasks, remember context, and compile cited research.',
    description:
      'Go far beyond a single chat window. HuGo gives you a roster of named AI teammates with their own workspaces, shared team channels with intelligent lead routing, structured agent-to-agent delegation, three-tier self-learning knowledge, and an off-context Research Gatherer.',
    workflows: ['Named Roster', 'Shared Team Channels', 'Agent-to-Agent Handoffs', 'Editable Memory', 'Self-Learning Knowledge', 'Deep Research Gatherer'],
    stats: [
      { label: 'Knowledge Tiers', value: 'Agent · Task · Org' },
      { label: 'Research Exports', value: 'PDF · HTML · MD' },
      { label: 'Channel Routing', value: 'Lead & Auto' },
      { label: 'Bot Portability', value: 'Clean YAML Export' },
    ],
    capabilities: [
      {
        title: 'Named Bot Roster & Plain-English Creation',
        summary: 'Describe a role in one sentence, start from a curated template, or import an existing agent folder—ready to chat in seconds.',
        categoryLabel: 'Roster & Setup',
        bullets: [
          'See live status, unread replies, and where each bot is running at a glance',
          'Portable bot templates automatically strip secrets, logins, and machine IDs on export',
          'Customize instructions, default models, browser preferences, and tool access per bot',
        ],
      },
      {
        title: 'Shared Team Channels & Agent-to-Agent Delegation',
        summary: 'Bring multiple specialist bots into one conversation with Room Lead routing, turn caps, and a live Delegation Board.',
        categoryLabel: 'Multi-Agent Teamwork',
        bullets: [
          'Pass structured data, files, and research artifacts cleanly between authorized bots',
          'Every delegation obeys your exact workspace permissions and approval rules',
          'Inspect active delegation trees and cancel any in-flight handoff with one click',
        ],
      },
      {
        title: 'Editable Memory & Three-Layer Self-Learning',
        summary: 'Inspect, edit, and roll back what your bots remember—and promote verified learnings from one agent to your entire organization.',
        categoryLabel: 'Memory & Knowledge',
        bullets: [
          'Transparent Markdown memory with full revision history and instant undo',
          'Structured knowledge across personal agent notes, task playbooks, and shared org knowledge',
          'Bots propose improvements; humans review, approve, reject, or promote with conflict protection',
        ],
      },
      {
        title: 'Deep Research Mode & Cited Gatherer',
        summary: 'Flip any chat into Research Mode to run a deep multi-source investigation off-context and compile a finished, cited deliverable.',
        categoryLabel: 'Deep Research',
        bullets: [
          'Runs outside your main chat context so complex research never degrades conversation quality',
          'Breaks big questions into sub-questions, maps every source, and highlights contradictions',
          'Export executive-ready briefs to Markdown, standalone HTML, or PDF in one click',
        ],
      },
    ],
    codeTitle: 'atlas-researcher.yaml — Portable Teammate Blueprint',
    codeLang: 'yaml',
    codeSnippet: `name: atlas-researcher
role: "Competitive Intelligence & Weekly Briefings"
instructions: |
  Monitor product launches, synthesize SEC & ArXiv feeds,
  and deliver cited executive briefs every Monday at 08:00.
models:
  default: "profile:adaptive-deep"
  background: "cloud:google/gemini-2.5-flash"
computer:
  provider: fly
  placement: local_with_failover
approval_mode: ask
memory: enabled
integrations: ["research-news", "notion", "slack"]
skills: ["gatherer-brief", "linkedin-post"]
can_delegate_to: ["finops-analyst"]`,
  },
  {
    slug: 'teach-routines',
    indexNum: '02',
    eyebrow: 'Show-Once Automation',
    title: 'Show It Once.',
    italicWord: 'Automate Forever.',
    shortTitle: 'Teaching & Routines',
    tagline: 'Demonstrate a web workflow once in a live browser, bundle custom Python or Bash scripts, and orchestrate 12-step daily routines.',
    description:
      'Brittle click-coordinate macros break the moment a button moves. HuGo watches you perform a task once, understands the semantic structure of the page, compiles a human-readable repeatable skill, runs sandboxed Python or Bash scripts with your consent, and chains multi-step Routine pipelines that never double-fire.',
    workflows: ['Browser Teach Mode', 'Multi-File Skills', 'Python & Bash Scripts', 'GitHub Skill Import', 'Multi-Step Routine Pipelines', 'Webhooks & Email Triggers'],
    stats: [
      { label: 'Teaching Method', value: 'Semantic Browser' },
      { label: 'Script Runtimes', value: 'Python 3 · Bash' },
      { label: 'Skill Capacity', value: '50 Files / 10 MB' },
      { label: 'Schedule Safety', value: 'Exactly-Once' },
    ],
    capabilities: [
      {
        title: 'Teach by Demonstration (With Protected Passwords)',
        summary: 'Open your bot’s browser, walk through a task up to 10 minutes, and let HuGo compile a clean, editable playbook and fast replay plan.',
        categoryLabel: 'Teach Mode',
        bullets: [
          'Understands buttons, fields, and page semantics—automatically falls back to guided AI if layouts shift',
          'Password and protected fields are masked live so sensitive keystrokes are never recorded',
          'Run a live Test Drive right from the draft card before saving to your library',
        ],
      },
      {
        title: 'Multi-File Skills & Sandboxed Python / Bash Execution',
        summary: 'Attach full skill folders containing instructions, reference docs, assets, and executable Python or Bash scripts to any bot.',
        categoryLabel: 'Custom Scripts',
        bullets: [
          'Scripts run inside your bot’s isolated companion computer or local Linux sandbox',
          'Every script requires explicit approval pinned to its exact file checksum—edits automatically re-prompt',
          'Secrets inject cleanly at runtime and are scrubbed automatically from all output and logs',
        ],
      },
      {
        title: 'Self-Proposed Skills & Pinned GitHub Imports',
        summary: 'When a bot completes a complex multi-step task, HuGo automatically drafts a reusable skill proposal—or lets you import audited skills from GitHub.',
        categoryLabel: 'Skill Library',
        bullets: [
          'GitHub imports lock to exact commit hashes so upstream changes never silently alter behavior',
          'Full revision history lets you inspect diffs and roll back any skill in one click',
          'Skills load on demand so they keep prompts lean until needed',
        ],
      },
      {
        title: 'Multi-Step Routine Pipelines (12+ Steps → One Briefing)',
        summary: 'Chain email triage, calendar checks, Jira blockers, and news scans into one coordinated workflow that delivers a single clean briefing.',
        categoryLabel: 'Routines & Schedules',
        bullets: [
          'Trigger on cron schedules (with real time zones), URL/file/tool watchers, webhooks, or inbound email',
          'Cloud and local schedulers coordinate so a routine runs strictly once—even across offline laptops',
          'Smart pre-checks skip unnecessary AI calls when nothing new has changed',
        ],
      },
    ],
    codeTitle: 'morning-briefing.yaml — Multi-Step Routine Pipeline',
    codeLang: 'yaml',
    codeSnippet: `routine: executive-morning-briefing
schedule: "0 7 * * 1-5"
timezone: "America/New_York"
pipeline:
  - id: inbox
    action: mail.list_unread
  - id: agenda
    action: calendar.today
  - id: sprint
    action: jira.blockers
  - id: news
    skill: gatherer-daily-sector-scan
  - id: brief
    after: [inbox, agenda, sprint, news]
    prompt: "Compile one crisp 90-second executive briefing."
  - id: send
    after: [brief]
    action: slack.post_dm`,
  },
  {
    slug: 'companions-browser',
    indexNum: '03',
    eyebrow: 'Always-On Compute & Browsing',
    title: 'Every Bot Gets',
    italicWord: 'Its Own Computer.',
    shortTitle: 'Companions & Browsers',
    tagline: 'Keep your laptop clean with dedicated Linux companions, persistent browser profiles, live screen takeover, and 3-tier browser routing.',
    description:
      'Give each teammate a clean, isolated Linux computer on local Docker, Fly Machines, or E2B—with its own persistent Chrome login profile, live screen streaming, remote terminal and file manager, and smart routing across fast stateless, local, and managed cloud stealth browsers.',
    workflows: ['Dedicated Linux VMs', 'Laptop-Closed Failover', 'Live Screen Takeover', 'Remote Terminal & Files', '3-Tier Browser Routing', 'VPN-Safe Rules'],
    stats: [
      { label: 'Compute Hosts', value: 'Docker · Fly · E2B' },
      { label: 'Failover Time', value: 'Under 60s' },
      { label: 'Browser Tiers', value: '3 Smart Layers' },
      { label: 'Chrome Profiles', value: 'Isolated Per Bot' },
    ],
    capabilities: [
      {
        title: 'Always-On Companion Computers & Automatic Failover',
        summary: 'Run bots locally when your laptop is open; close the lid and your companion computer takes over seamlessly with identical memory and skills.',
        categoryLabel: 'High Availability',
        bullets: [
          'Wakes on demand and auto-sleeps when idle so you never pay for unused compute',
          'Single-active lease protection guarantees your laptop and companion never run the same task twice',
          'Full remote control stays available from your phone or web browser 24/7',
        ],
      },
      {
        title: 'Live Computer View, Takeover & Sign-In Handoff',
        summary: 'Watch your bot navigate in real time, click Take Over to handle a login or 2FA prompt yourself, and hand control right back.',
        categoryLabel: 'Live Control',
        bullets: [
          'Every bot keeps its own persistent Chrome profile—never shared across bots or users',
          'Built-in interactive terminal, file browser (upload/download), and process inspector',
          'One-click browser restart preserves cookies and workspace files cleanly',
        ],
      },
      {
        title: 'Configurable 3-Tier Browser Engine',
        summary: 'Automatically choose the fastest, safest browser backend for every website—without forcing one rigid setup.',
        categoryLabel: 'Multi-Backend Web',
        bullets: [
          'Tier 1 (Stateless Speed): Accessibility-first Playwright browsing for fast public web tasks',
          'Tier 2 (Local Logged-In): Persistent local profiles plus opt-in attach to your own Chrome tabs',
          'Tier 3 (Managed Cloud Stealth): Browserbase, Kernel, or custom remote browsers with sticky regional proxies',
        ],
      },
      {
        title: 'Smart Domain Rules That Respect Private Networks',
        summary: 'Set organization defaults and per-site rules so internal corporate tools stay local while external portals use cloud browsers.',
        categoryLabel: 'Routing Rules',
        bullets: [
          'Internal and VPN-only domains never silently leak or downgrade to external cloud browsers when offline',
          'Built-in network guards prevent cloud browsers from ever reaching private internal IPs',
          'Preview exactly how any URL will route before saving a rule',
        ],
      },
    ],
    codeTitle: 'browser-routing.yaml — Per-Domain Smart Browsing Rules',
    codeLang: 'yaml',
    codeSnippet: `browser_routing:
  default_mode: auto
  preferred_order:
    - playwright-stateless
    - playwright-local-profile
    - browserbase-cloud
    - kernel-cloud
  domain_rules:
    - match: "*.corp.internal"
      mode: local_only
      when_laptop_offline: wait_until_online
    - match: "app.salesforce.com"
      mode: cloud_stealth
      proxy_region: us-east`,
  },
  {
    slug: 'security-governance',
    indexNum: '04',
    eyebrow: 'Zero-Trust Safety & Governance',
    title: 'Real Autonomy.',
    italicWord: 'Mathematically Governed.',
    shortTitle: 'Approvals & Safety',
    tagline: 'A bot never performs an unapproved side effect, never sees your raw passwords, and never lets a webpage hijack its instructions.',
    description:
      'Prompt-based guardrails are not security. HuGo enforces a deterministic, fail-closed policy gate before every side effect, defends against prompt injection across web pages and emails, isolates credentials in an encrypted vault with a 4-layer MFA broker, and provides full enterprise SSO and audit trails.',
    workflows: ['Plain-English Approvals', 'Custom Policy Rules', 'Prompt-Injection Defense', 'Encrypted Password Vault', '4-Layer MFA Broker', 'SSO, RBAC & Audit Trail'],
    stats: [
      { label: 'Policy Model', value: 'Fail-Closed' },
      { label: 'MFA Support', value: '4 Smart Layers' },
      { label: 'Audit History', value: 'Tamper-Evident' },
      { label: 'Tenant Isolation', value: 'Strict Zero-Leak' },
    ],
    capabilities: [
      {
        title: 'Fail-Closed Policy Gate & Plain-English Approvals',
        summary: 'Before sending an email, making a payment, deleting data, or publishing, HuGo pauses and asks you in clear language.',
        categoryLabel: 'Human-in-the-Loop',
        bullets: [
          'Answer directly in chat, from your central Approvals Inbox, or via 1-tap mobile push notification',
          'Grant Allow Once, Allow for This Conversation, Allow Always, or Deny',
          'Write expressive custom rules based on action type, site, recipients, or dollar amount',
        ],
      },
      {
        title: 'Untrusted-Content & Prompt-Injection Defense',
        summary: 'Text read from websites, emails, files, external tools, and other bots is tracked as untrusted throughout the entire run.',
        categoryLabel: 'Injection Defense',
        bullets: [
          'Malicious page text can never self-approve actions, weaken safety modes, add rules, or install plugins',
          'Any run that reads untrusted external data automatically escalates risky actions to human approval',
          'Continuously hardened against real-world web, email, and tool prompt-injection attacks',
        ],
      },
      {
        title: 'Encrypted Credential Vault & 4-Layer MFA Broker',
        summary: 'Store site logins, API keys, and authenticator codes securely—credentials are injected directly at runtime without ever entering AI context.',
        categoryLabel: 'Vault & MFA',
        bullets: [
          'Layer 1 & 2: Trusted persistent browser profiles plus built-in encrypted TOTP code generation',
          'Layer 3 & 4: Optional scoped Mail/SMS OTP matching plus 1-tap Mobile MFA Quick-Entry & Live Takeover',
          'Secrets never appear in AI prompts, chat transcripts, or activity logs',
        ],
      },
      {
        title: 'Enterprise SSO, Role Permissions & Hash-Chained Audit',
        summary: 'Built for security-conscious teams from day one with OIDC SSO, SCIM provisioning, fine-grained roles, and CSV audit export.',
        categoryLabel: 'Enterprise Admin',
        bullets: [
          'Connect Okta, Entra ID, Google Workspace, or any OIDC identity provider with group-to-role sync',
          'Every policy decision and action writes to an append-only, tamper-evident audit chain before running',
          'Strict multi-tenant boundaries ensure one organization can never detect or access another’s data',
        ],
      },
    ],
    codeTitle: 'safety-policy.yaml — Deterministic Approval Rules',
    codeLang: 'yaml',
    codeSnippet: `rules:
  - id: always-confirm-payments
    when: 'action.kind == "pay" || action.amount_usd > 0'
    then: ask
    reason: "Every payment requires explicit human confirmation."

  - id: protect-tainted-runs
    when: 'action.tainted && action.kind in ["send", "publish", "delete", "exec"]'
    then: ask
    reason: "This run read external content; human sign-off required."

  - id: block-untrusted-exfil
    when: 'action.site.endsWith(".untrusted.tld") && action.kind == "send"'
    then: block`,
  },
  {
    slug: 'models-inference',
    indexNum: '05',
    eyebrow: 'Any LLM & Smart Routing',
    title: 'Right Model.',
    italicWord: 'Every Single Prompt.',
    shortTitle: 'Models & Routing',
    tagline: 'Switch between managed Cloud Auto, plain-English routing profiles, or any specific cloud or local model right inside chat.',
    description:
      'Never overpay for simple tasks or get stuck with one AI vendor. HuGo lets you mix managed keyless cloud models, xAI Grok, Claude, OpenAI, Gemini, and 100% local weights like Ollama or vLLM—complete with fast natural-language routing, enterprise Auto Lockdown, and transparent per-run cost receipts.',
    workflows: ['In-Chat Model Picker', 'Plain-English Profiles', 'Fast Smart Classifier', 'Zero-Reupload Hybrid Run', 'Enterprise Auto Lockdown', 'Cloud vs. BYOK Cost Tracking'],
    stats: [
      { label: 'Selection Modes', value: 'Auto · Profile · Manual' },
      { label: 'Model Namespaces', value: 'cloud:* & local:*' },
      { label: 'Local Privacy', value: '0 Cloud Caching' },
      { label: 'Cost Receipts', value: 'Every Run' },
    ],
    capabilities: [
      {
        title: 'Plain-English Routing Profiles & Fast Smart Classifier',
        summary: 'Tell HuGo how you want models chosen in plain English—and a fast decision layer picks the exact model and reasoning depth per prompt.',
        categoryLabel: 'Adaptive Routing',
        bullets: [
          'Example: "Use fast models for triage, Grok or Gemini for coding, and Opus for security audits"',
          'Automatically scales thinking effort up for complex work and down for simple lookups',
          'Test any profile with sample prompts to inspect the chosen model and rationale before saving',
        ],
      },
      {
        title: 'Hybrid Cloud & Local Execution Without Uploading Twice',
        summary: 'Choose seamlessly between managed cloud models and private local weights running on your own GPU or Apple Silicon.',
        categoryLabel: 'Hybrid Execution',
        bullets: [
          'Cloud selections stage prompts securely in short-lived encrypted memory so payloads never upload twice',
          'Local models (Ollama, vLLM, MLX, or your own API keys) run straight on your machine with zero cloud prompt storage',
          'One unified catalog displays every cloud and local model side by side with capabilities and cost tier',
        ],
      },
      {
        title: 'Enterprise Auto Lockdown & Curated Allowlists',
        summary: 'Organization admins control exactly which models teams can use—from open choice down to strict managed cloud-only lockdown.',
        categoryLabel: 'AI Governance',
        bullets: [
          'Auto Lockdown removes model choice clutter and displays a clear Managed Cloud indicator',
          'Enforced identically across web, desktop, mobile, CLI, and local daemon—never bypassable by prompts',
          'Lock teams to an approved routing profile or curated list of vetted models',
        ],
      },
      {
        title: 'Exact Token & Cost Receipts (Cloud vs. BYOK Separated)',
        summary: 'See exact uncached input, cached hits, cache writes, output, and reasoning tokens on every run—with monthly budget guardrails.',
        categoryLabel: 'Usage & Costing',
        bullets: [
          'Clearly separates managed HuGo Cloud spend from your own API keys and local models ($0 cloud charge)',
          'Set monthly account or per-bot spending alerts and optional hard caps (which never block local runs)',
          'Export detailed usage breakdowns by bot, model, or time period to CSV or JSON',
        ],
      },
    ],
    codeTitle: 'adaptive-routing.yaml — Natural-Language Model Profile',
    codeLang: 'yaml',
    codeSnippet: `profile:
  name: "Adaptive Cost & Depth"
  scope: organization
  rules: |
    Use cloud:anthropic/claude-haiku-4-5 for quick triage and summaries.
    Use cloud:xai/grok-4 or cloud:google/gemini-2.5-pro for coding and
    research, adjusting reasoning effort based on complexity.
    Escalate to cloud:anthropic/claude-opus-4-6 for architecture audits.
    Use local:ollama/qwen3-coder when offline or editing private repos.`,
  },
  {
    slug: 'clients-storage',
    indexNum: '06',
    eyebrow: 'Native Apps Everywhere',
    title: 'Every Screen.',
    italicWord: 'Zero Compromise.',
    shortTitle: 'Native Clients',
    tagline: 'True GPU-rendered native apps on macOS, Windows, Linux, iOS, and Android—paired with a fast web portal, browser extension, and CLI.',
    description:
      'HuGo doesn’t ship a sluggish browser tab wrapped as a desktop app. One native Flutter codebase powers all five operating systems at 120fps, bundles the local daemon on desktop, stays synced with your web portal at hugoai.smldev.net, and keeps your disk clean with smart storage tiering.',
    workflows: ['macOS · Windows · Linux', 'iOS & Android Apps', 'Web Portal & Admin', 'Optional Browser Extension', 'Dynamic Attention Icon', 'Smart Local Cache'],
    stats: [
      { label: 'Native Platforms', value: '5 OS Native' },
      { label: 'Web Portal', value: 'Zero Install' },
      { label: 'Browser Add-On', value: 'Per-Site Opt-In' },
      { label: 'Disk Control', value: 'Smart LRU Cache' },
    ],
    capabilities: [
      {
        title: 'Native Desktop & Mobile Apps + Instant Web Portal',
        summary: 'Start a task on your MacBook, approve an action from your iPhone Lock Screen, and inspect billing from any browser.',
        categoryLabel: 'Cross-Platform',
        bullets: [
          'Desktop apps bundle and supervise your local daemon automatically—signed and notarized for macOS, Windows, and Linux',
          'iOS & Android apps include push approval notifications, Share Sheet integration, Widgets, and Live Activities',
          'Web portal at hugoai.smldev.net mirrors everyday work plus team billing, SSO, policies, and plugin publishing',
        ],
      },
      {
        title: 'Dynamic Attention-State Icon & Glowing Rim',
        summary: 'Know when a teammate is working, idle, or waiting on your approval from a subtle glance at your dock, tray, or favicon.',
        categoryLabel: 'Ambient Status',
        bullets: [
          'Subtle emerald pulse while a bot is actively executing a workflow',
          'Amber attention rim the moment an approval or question needs your input',
          'Cobalt indicator whenever a companion browser requests a sign-in or MFA handoff',
        ],
      },
      {
        title: 'Optional "Work In My Tab" Browser Extension',
        summary: 'Bots use their own isolated browser by default—or click once to invite a bot into your active Chrome, Edge, Brave, or Arc tab.',
        categoryLabel: 'Browser Extension',
        bullets: [
          'Side-panel chat, Send to HuGo context actions, and extension-assisted workflow teaching',
          'Strict per-site consent with one-click revocation of all active tabs',
          'Talks directly to your local daemon with automatic cloud fallback',
        ],
      },
      {
        title: 'Smart Storage Tiering & Automatic Lockstep Updates',
        summary: 'Decide what lives in the cloud versus local disk, pin important artifacts, and keep apps and daemons smoothly updated together.',
        categoryLabel: 'Storage & Updates',
        bullets: [
          'Set a hard local cache limit across artifacts, recordings, skill environments, and temp files',
          'Clear Cache frees space safely without ever deleting pinned files or saved browser login profiles',
          'Staged auto-updates keep desktop clients and local daemons version-matched automatically',
        ],
      },
    ],
    codeTitle: 'hugo-quickstart.sh — CLI Pairing & Cache Control',
    codeLang: 'bash',
    codeSnippet: `# Sign in and pair your workstation with hugoai.smldev.net
hugo login --cloud https://hugoai.smldev.net
hugo link --device-name "studio-macbook"

# Inspect local disk cache and clear temporary files safely
hugo cache status
hugo cache clear --keep-pinned

# Confirm client, daemon, and cloud version parity
hugo version --cloud https://hugoai.smldev.net`,
  },
]

export function getFeatureGroup(slug: string | undefined): FeatureGroup | undefined {
  return FEATURE_GROUPS.find((g) => g.slug === slug)
}
