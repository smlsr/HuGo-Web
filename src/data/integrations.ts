export interface LLMEngine {
  id: string
  name: string
  category: 'Managed Cloud' | 'Bring Your Own Key' | 'Local & Air-Gapped' | 'Subscription CLIs'
  namespace: string
  models: string[]
  highlights: string[]
  badge: string
}

export const LLM_ENGINES: LLMEngine[] = [
  {
    id: 'hugo-inference',
    name: 'HuGo Managed Inference (Bifrost + Vertex AI)',
    category: 'Managed Cloud',
    namespace: 'cloud:<provider>/<model>',
    models: ['google/gemini-2.5-pro', 'google/gemini-2.5-flash', 'anthropic/claude-sonnet-4-5', 'openai/gpt-5', 'xai/grok-4'],
    highlights: [
      'Start immediately with zero vendor API keys—routed through per-account encrypted virtual keys',
      'Automatic multi-provider routing, regional failover, and transparent monthly credit budgets',
      'Exact token accounting across uncached input, cached hits, output, and reasoning tokens',
    ],
    badge: 'Zero-Key Start',
  },
  {
    id: 'xai-grok',
    name: 'xAI Grok',
    category: 'Bring Your Own Key',
    namespace: 'cloud:xai/* · local:xai/*',
    models: ['grok-4', 'grok-4-fast-reasoning', 'grok-3-mini', 'grok-2-vision-1212'],
    highlights: [
      'Full tool calling, structured outputs, and adaptive reasoning-effort control out of the box',
      'Vision-capable Grok models plug directly into HuGo’s visual computer-use role',
      'Use your own xAI API key locally or route through managed HuGo Inference',
    ],
    badge: 'First-Class Support',
  },
  {
    id: 'anthropic',
    name: 'Anthropic Claude',
    category: 'Bring Your Own Key',
    namespace: 'local:anthropic/* · cloud:anthropic/*',
    models: ['claude-opus-4-6', 'claude-sonnet-4-5', 'claude-haiku-4-5'],
    highlights: [
      'Native prompt-cache telemetry tracks every cache read and write token per run',
      'Ideal for architecture audits, nuanced writing, and automated policy reviews',
      'Personal API keys stay encrypted in your OS Keychain—never logged or shared',
    ],
    badge: 'Native Driver',
  },
  {
    id: 'openai',
    name: 'OpenAI GPT & Reasoning',
    category: 'Bring Your Own Key',
    namespace: 'local:openai/* · cloud:openai/*',
    models: ['gpt-5', 'gpt-5-mini', 'o3', 'o4-mini'],
    highlights: [
      'Dynamic reasoning effort adapts automatically to task difficulty via smart routing profiles',
      'Full streaming tool calls, vision inputs, and multimodal image/audio support',
      'Zero double-charging: BYOK calls show $0 HuGo Cloud fees alongside estimated provider cost',
    ],
    badge: 'Native Driver',
  },
  {
    id: 'google-gemini',
    name: 'Google Gemini',
    category: 'Bring Your Own Key',
    namespace: 'local:google/* · cloud:google/*',
    models: ['gemini-2.5-pro', 'gemini-2.5-flash', 'gemini-2.5-flash-lite'],
    highlights: [
      'Huge context windows excel at Deep Research synthesis and compiling taught browser skills',
      'Ultra-fast Flash models power instant routing decisions and background memory upkeep',
      'Works with personal API keys or keyless Vertex AI Workload Identity in self-hosted clouds',
    ],
    badge: 'Native Driver',
  },
  {
    id: 'openai-compat',
    name: 'Ollama, vLLM, LM Studio, MLX & OpenRouter',
    category: 'Local & Air-Gapped',
    namespace: 'local:compat/*',
    models: ['ollama/qwen3-coder', 'ollama/llama3.3', 'vllm/deepseek-r1', 'mlx/mistral-large', 'openrouter/*'],
    highlights: [
      'Run 100% offline on Apple Silicon, workstation GPUs, or private corporate clusters',
      'Automatically discovers available models, context windows, and reasoning streams',
      'Clean capability checks warn immediately if a local weight does not support tool calling',
    ],
    badge: '100% Local Ready',
  },
  {
    id: 'acp-clis',
    name: 'Subscription Coding CLIs (ACP)',
    category: 'Subscription CLIs',
    namespace: 'local:acp/*',
    models: ['Claude Code CLI', 'Codex CLI', 'Gemini CLI'],
    highlights: [
      'Bring your existing developer CLI subscriptions into HuGo’s roster, approvals, and mobile control',
      'Runs inside strict Linux sandboxing so engines cannot read each other’s credentials',
      'Opt-in per provider and governed by the exact same fail-closed approval rules',
    ],
    badge: 'Sandboxed Bridge',
  },
]

export interface InfraIntegration {
  name: string
  group: 'Companion Compute' | 'Browser Backends' | 'Cloud & Data' | 'Identity & Observability'
  summary: string
  specs: string[]
}

export const INFRA_INTEGRATIONS: InfraIntegration[] = [
  {
    name: 'Local Docker Companions',
    group: 'Companion Compute',
    summary: 'Zero-cloud-cost isolated Linux companion containers running directly on your Mac, PC, or home server.',
    specs: ['Isolated Linux + Chromium', 'Persistent per-bot storage', 'Zero cloud VM spend'],
  },
  {
    name: 'Fly Machines',
    group: 'Companion Compute',
    summary: 'Global edge microVMs that wake in seconds, auto-sleep on idle, and take over when your laptop closes.',
    specs: ['Regional edge placement', 'Outbound encrypted tunnel', 'Sub-60s automatic failover'],
  },
  {
    name: 'E2B Sandboxes',
    group: 'Companion Compute',
    summary: 'Fast Firecracker sandboxes tailored for clean code execution, Python scripts, and isolated browser sessions.',
    specs: ['Instant sandbox lifecycle', 'Interactive terminal & files', 'Automatic idle cleanup'],
  },
  {
    name: 'Playwright (Stateless & Persistent)',
    group: 'Browser Backends',
    summary: 'Fast accessibility-tree browsing for public sites plus persistent local browser profiles for logged-in work.',
    specs: ['Semantic element refs', 'Runs locally or in VMs', 'Resilient to layout changes'],
  },
  {
    name: 'Local Chrome DevTools Attach',
    group: 'Browser Backends',
    summary: 'Opt-in connection to your own desktop Chrome over loopback with strict per-tab consent and instant revoke.',
    specs: ['Local machine only', 'One-click revoke all tabs', 'Protected against hijacking'],
  },
  {
    name: 'Browserbase & Kernel Cloud Stealth',
    group: 'Browser Backends',
    summary: 'Managed cloud browsers with sticky regional proxies, reusable sessions, and live human sign-in handoff.',
    specs: ['Bring your own keys or org-managed', 'Live View takeover built in', 'Custom remote CDP supported'],
  },
  {
    name: 'Google Cloud Turnkey Stack',
    group: 'Cloud & Data',
    summary: 'Deploy your own private HuGo control plane on GCP with one bootstrap script—zero manual console clicks.',
    specs: ['GKE Autopilot + Cloud SQL Postgres', 'Redis + Encrypted Cloud Storage', 'Cloud KMS + Managed TLS Edge'],
  },
  {
    name: 'OIDC SSO, SCIM & OpenTelemetry',
    group: 'Identity & Observability',
    summary: 'Enterprise single sign-on, automated group provisioning, role permissions, and open telemetry.',
    specs: ['Okta · Entra ID · Google Workspace', 'Zero static service-account keys', 'OpenTelemetry native export'],
  },
]

export interface DigitalIntegration {
  rank: number
  id: string
  name: string
  category: 'Communication' | 'Engineering' | 'Productivity' | 'Revenue & Support' | 'Security & Web'
  providers: string
  auth: string
  safetyDefault: string
  description: string
}

export const TOP20_INTEGRATIONS: DigitalIntegration[] = [
  { rank: 1, id: 'mail', name: 'Email', category: 'Communication', providers: 'Gmail, Microsoft 365 Mail, IMAP/SMTP', auth: 'OAuth 2.1 / App Creds', safetyDefault: 'Read allowed · Sending asks', description: 'Triage inboxes, draft replies, trigger routines from incoming mail, and match scoped verification codes when opted in.' },
  { rank: 2, id: 'web', name: 'Web & Smart Browser', category: 'Security & Web', providers: 'Web Search + 3-Tier Browser Engine', auth: 'Built-in / API Key', safetyDefault: 'Browsing allowed · Submitting asks', description: 'Unified search and policy-routed browsing across Playwright, local Chrome, Browserbase, and Kernel.' },
  { rank: 3, id: 'calendar', name: 'Calendar', category: 'Productivity', providers: 'Google Calendar, Outlook, CalDAV', auth: 'OAuth 2.1', safetyDefault: 'Read allowed · Invites ask', description: 'Pull daily schedules into morning briefings, spot conflicts, and send meeting invites after your sign-off.' },
  { rank: 4, id: 'slack', name: 'Slack', category: 'Communication', providers: 'Channels, Threads & Direct Messages', auth: 'OAuth 2.1', safetyDefault: 'Read allowed · Posting asks', description: 'Summarize active threads, monitor incident channels, and deliver consolidated daily briefings.' },
  { rank: 5, id: 'teams', name: 'Microsoft Teams', category: 'Communication', providers: 'Chats, Channels & Meetings', auth: 'OAuth 2.1 (Microsoft Graph)', safetyDefault: 'Read allowed · Sending asks', description: 'Connect Microsoft 365 workspaces for team summaries, meeting follow-ups, and governed posting.' },
  { rank: 6, id: 'github', name: 'GitHub', category: 'Engineering', providers: 'Repos, Pull Requests, Issues & Actions', auth: 'OAuth 2.1 / Token', safetyDefault: 'Read allowed · Merge/Push asks', description: 'Review pull requests, diagnose CI failures, import audited skills by commit hash, and draft release notes.' },
  { rank: 7, id: 'jira', name: 'Atlassian Jira', category: 'Engineering', providers: 'Issues, Sprints, Boards & JQL', auth: 'OAuth 2.1', safetyDefault: 'Search allowed · Updates ask', description: 'Surface sprint blockers in morning briefings, file detailed bug tickets, and keep boards synced.' },
  { rank: 8, id: 'confluence', name: 'Atlassian Confluence', category: 'Productivity', providers: 'Pages, Spaces & Search', auth: 'OAuth 2.1', safetyDefault: 'Read allowed · Publishing asks', description: 'Feed internal runbooks into Deep Research and draft updated engineering docs for review.' },
  { rank: 9, id: 'linear', name: 'Linear', category: 'Engineering', providers: 'Issues, Projects, Cycles & Roadmaps', auth: 'OAuth 2.1 / API Key', safetyDefault: 'Read allowed · Changes ask', description: 'Automate issue triage, track cycle velocity, and bridge product feedback from Slack and GitHub.' },
  { rank: 10, id: 'notion', name: 'Notion', category: 'Productivity', providers: 'Pages, Databases & Workspace Search', auth: 'OAuth 2.1', safetyDefault: 'Read allowed · Edits ask', description: 'Query structured trackers and publish compiled Deep Research briefs directly into Notion.' },
  { rank: 11, id: 'google-workspace', name: 'Google Workspace', category: 'Productivity', providers: 'Drive, Docs, Sheets & Slides', auth: 'OAuth 2.1', safetyDefault: 'Read allowed · Sharing asks', description: 'Analyze spreadsheets, draft Docs, and organize Drive assets under least-privilege OAuth scopes.' },
  { rank: 12, id: 'microsoft-365', name: 'Microsoft 365', category: 'Productivity', providers: 'OneDrive, SharePoint, Excel & Word', auth: 'OAuth 2.1 (Microsoft Graph)', safetyDefault: 'Read allowed · Writes ask', description: 'Work seamlessly across enterprise SharePoint libraries, Word specs, and Excel models.' },
  { rank: 13, id: 'crm', name: 'CRM (HubSpot & Salesforce)', category: 'Revenue & Support', providers: 'Contacts, Deals, Accounts & Notes', auth: 'OAuth 2.1', safetyDefault: 'Read allowed · Deal edits ask', description: 'Enrich leads, log call takeaways, and prepare pre-meeting executive dossiers automatically.' },
  { rank: 14, id: 'zendesk', name: 'Zendesk Support', category: 'Revenue & Support', providers: 'Tickets, Macros, Orgs & Queues', auth: 'OAuth 2.1 / Token', safetyDefault: 'Read allowed · Replies ask', description: 'Triage incoming support queues, match known resolutions, and stage replies for agent approval.' },
  { rank: 15, id: 'stripe', name: 'Stripe', category: 'Revenue & Support', providers: 'Customers, Invoices & Subscriptions', auth: 'Restricted API Key', safetyDefault: 'Read-first · Payments ALWAYS ask', description: 'Track revenue metrics and flag billing anomalies while strictly requiring human approval for any charge or refund.' },
  { rank: 16, id: 'meetings', name: 'Meetings (Zoom & Meet)', category: 'Communication', providers: 'Recordings, Transcripts & Joins', auth: 'OAuth 2.1', safetyDefault: 'Read allowed · Joining asks', description: 'Pull meeting transcripts into bot memory, extract owners and deadlines, and file action items.' },
  { rank: 17, id: 'discord', name: 'Discord', category: 'Communication', providers: 'Servers, Channels & Webhooks', auth: 'Bot Token / OAuth', safetyDefault: 'Read allowed · Posting asks', description: 'Monitor community rooms, route bug reports into Linear, and announce approved releases.' },
  { rank: 18, id: 'cloud-storage', name: 'Cloud Storage', category: 'Security & Web', providers: 'Google Cloud Storage, AWS S3 & Dropbox', auth: 'OAuth 2.1 / Workload Identity', safetyDefault: 'Read allowed · Deletes ask', description: 'Archive taught recordings, large datasets, and finished Deep Research PDF bundles.' },
  { rank: 19, id: 'vault-mfa', name: 'Password Vault & MFA', category: 'Security & Web', providers: 'HuGo Encrypted Vault, TOTP, 1Password & Bitwarden', auth: 'Encrypted Local Vault', safetyDefault: 'Zero plaintext to AI models', description: 'Authenticate bots into real tools and generate 2FA codes without ever revealing raw passwords to the model.' },
  { rank: 20, id: 'research-news', name: 'Research & News Feeds', category: 'Security & Web', providers: 'ArXiv, SEC Filings, Academic & RSS', auth: 'Built-in / API Key', safetyDefault: 'Read-only · Taint tracked', description: 'Curated real-time research and financial feeds built straight into HuGo’s Deep Research Mode.' },
]

export const DISCOVERY_PROTOCOLS = [
  {
    name: 'Verified Cloud Directory',
    mechanism: 'Cryptographically signed catalog of trusted vendor & community MCP servers',
    security: 'Verified trust tiers and checksum validation before any server is suggested.',
  },
  {
    name: 'DNS Auto-Discovery',
    mechanism: 'Automatic lookup of _mcp, _poppy, and _agent DNS records for any domain',
    security: 'HTTPS-only, strict origin matching, and private-network protection built in.',
  },
  {
    name: 'Well-Known & HTTP Link',
    mechanism: 'Checks /.well-known/mcp.json, agent manifests, and HTTP Link discovery headers',
    security: 'Never auto-installs silently—every discovered server requires explicit user consent.',
  },
]
