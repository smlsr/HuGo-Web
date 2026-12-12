export interface HowToStep {
  stepTitle: string
  detail: string
  code?: string
  lang?: string
}

export interface HowToGuide {
  id: string
  title: string
  category: string
  duration: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  summary: string
  steps: HowToStep[]
}

export const HOWTO_GUIDES: HowToGuide[] = [
  {
    id: 'first-bot',
    title: 'Create Your First Teammate & Pair Your Laptop',
    category: 'Getting Started',
    duration: '3 min',
    difficulty: 'Beginner',
    summary: 'Sign in on hugoai.smldev.net, link your desktop app or CLI with a QR code, and launch your first governed bot.',
    steps: [
      {
        stepTitle: '1. Sign in and pair your machine',
        detail: 'Install the HuGo desktop app (which runs your local daemon automatically) or sign in directly via the CLI.',
        code: `hugo login --cloud https://hugoai.smldev.net
hugo link --device-name "workstation-mac"`,
        lang: 'bash',
      },
      {
        stepTitle: '2. Approve the link from your phone or browser',
        detail: 'Scan the QR code in the HuGo mobile app or confirm the pairing code on hugoai.smldev.net. Your machine dials out over an encrypted tunnel—no firewall ports to open.',
      },
      {
        stepTitle: '3. Describe the job in plain English',
        detail: 'Open Create a Bot, type what you want your teammate to handle (like "Triage GitHub PRs and send a 7:30 AM Slack brief"), review the proposed setup, and start chatting.',
      },
    ],
  },
  {
    id: 'teach-browser-task',
    title: 'Teach a Bot Any Web Workflow in 60 Seconds',
    category: 'Teaching & Skills',
    duration: '4 min',
    difficulty: 'Beginner',
    summary: 'Walk through a multi-step browser task once and let HuGo turn it into a reliable, editable skill.',
    steps: [
      {
        stepTitle: '1. Start a Teach session from your bot’s workspace',
        detail: 'Click Teach a Task. HuGo launches your bot’s isolated browser profile with a live recording bar.',
      },
      {
        stepTitle: '2. Perform the workflow normally (passwords stay hidden)',
        detail: 'Click and type just as you normally do. Toggle Protected Input on password or 2FA fields so sensitive keystrokes are never stored.',
      },
      {
        stepTitle: '3. Review the compiled skill and run a Test Drive',
        detail: 'Stop recording to inspect the generated SKILL.md and semantic replay steps. Click Test Skill to watch your bot repeat it cleanly before saving.',
        code: `version: 1
start_url: "https://www.linkedin.com/feed/"
steps:
  - id: open_composer
    do: click
    find: ["button:Start a post"]
  - id: pause_for_review
    do: approve
    when: "before_publish"`,
        lang: 'yaml',
      },
    ],
  },
  {
    id: 'paste-mcp-server',
    title: 'Paste-to-Add Any MCP Tool & Lock Permissions',
    category: 'Apps & MCP',
    duration: '3 min',
    difficulty: 'Beginner',
    summary: 'Connect any external MCP server by pasting a JSON snippet, CLI command, or URL—then control exactly which actions require approval.',
    steps: [
      {
        stepTitle: '1. Paste any config or URL into Integrations → MCP',
        detail: 'Drop a JSON block, npx/uvx command, or HTTPS endpoint into Paste-to-Add. HuGo parses transports, headers, and required credentials automatically.',
        code: `{
  "mcpServers": {
    "linear": {
      "type": "streamable-http",
      "url": "https://mcp.linear.app/mcp"
    }
  }
}`,
        lang: 'json',
      },
      {
        stepTitle: '2. Test the connection and finish OAuth',
        detail: 'Click Test Server to verify connectivity and inspect every available tool. OAuth 2.1 sign-in opens automatically when required.',
      },
      {
        stepTitle: '3. Set per-tool rules (Allow / Ask / Block)',
        detail: 'Leave read-only lookups on Allow while keeping writes, sends, deletes, and payments on Ask.',
      },
    ],
  },
  {
    id: 'morning-routine-dag',
    title: 'Build a 12-Step Morning Briefing Routine',
    category: 'Routines',
    duration: '5 min',
    difficulty: 'Intermediate',
    summary: 'Combine Email, Calendar, Jira, Slack, and industry news into one single, zero-duplicate morning briefing.',
    steps: [
      {
        stepTitle: '1. Create a pipeline routine on your schedule',
        detail: 'Open Routines, enable Pipeline Mode, and set a cron schedule with your exact local time zone.',
      },
      {
        stepTitle: '2. Fan out gather steps into one final briefing',
        detail: 'Add parallel upstream steps (Inbox, Calendar, Sprint Blockers, Sector News) and feed all four into one synthesis step so you get one crisp brief instead of 12 noisy messages.',
      },
      {
        stepTitle: '3. Enjoy guaranteed single-fire execution',
        detail: 'Even if both your laptop and cloud companion are active, HuGo claims each scheduled run strictly once—zero duplicate briefings.',
      },
    ],
  },
  {
    id: 'jev-model-profiles',
    title: 'Write Plain-English Model Profiles & Lock Down Teams',
    category: 'Models & Cost Control',
    duration: '4 min',
    difficulty: 'Intermediate',
    summary: 'Route simple tasks to fast models, deep work to flagship reasoning models, and private code to local weights automatically.',
    steps: [
      {
        stepTitle: '1. Create a reusable routing profile in Models',
        detail: 'Describe your routing preferences in natural language—referencing cloud models, local weights, and thinking depth.',
        code: `"Use haiku for quick summaries and classification.
Use grok-4 or gemini-2.5-pro for coding and deep analysis, scaling reasoning effort with complexity.
Escalate to claude-opus-4-6 for architecture or security reviews.
Use local:ollama/qwen3-coder when working offline."`,
        lang: 'text',
      },
      {
        stepTitle: '2. Dry-run sample prompts before rolling out',
        detail: 'Click Test Profile with real prompts to see the exact resolved model, reasoning effort, and short explanation.',
      },
      {
        stepTitle: '3. Optional: Enable Organization Auto Lockdown',
        detail: 'Admins can lock an entire organization to Managed Cloud Auto or an approved profile—enforced across desktop, mobile, web, and CLI.',
      },
    ],
  },
  {
    id: 'always-on-failover',
    title: 'Set Up Laptop + Companion Always-On Failover',
    category: 'Companions & HA',
    duration: '5 min',
    difficulty: 'Intermediate',
    summary: 'Run bots locally while you work and let a Fly Machine or E2B companion pick up seamlessly the moment your laptop closes.',
    steps: [
      {
        stepTitle: '1. Provision a companion computer',
        detail: 'Choose Docker (local), Fly Machines, or E2B in Companions, select your region and size, and boot a dedicated Linux workspace.',
      },
      {
        stepTitle: '2. Enable Local + Failover placement on your bot',
        detail: 'Bind your laptop as the primary host and your companion computer as the failover standby.',
      },
      {
        stepTitle: '3. Close your laptop without interrupting active work',
        detail: 'If your laptop disconnects, HuGo promotes your companion within 60 seconds with synced memory, skills, and browser profiles.',
      },
    ],
  },
  {
    id: 'deep-research-gatherer',
    title: 'Run Deep Multi-Source Research & Export PDF Briefs',
    category: 'Deep Research',
    duration: '3 min',
    difficulty: 'Beginner',
    summary: 'Investigate complex topics off-context with automatic source trees, contradiction checks, and executive exports.',
    steps: [
      {
        stepTitle: '1. Toggle Research Mode in your chat composer',
        detail: 'Flip on Research Mode and describe the question, scope, or companies you want investigated.',
      },
      {
        stepTitle: '2. Track sub-questions and contradiction flags live',
        detail: 'Watch the Gatherer resolve parallel sub-questions across academic, SEC, news, and web sources—automatically surfacing conflicting claims.',
      },
      {
        stepTitle: '3. Export as Markdown, HTML, or PDF',
        detail: 'Download the finished cited brief in one click or save it directly to Notion or Cloud Storage.',
      },
    ],
  },
  {
    id: 'author-sign-plugin',
    title: 'Package, Sign & Publish Your Own HuGo Plugin',
    category: 'Developers',
    duration: '6 min',
    difficulty: 'Advanced',
    summary: 'Bundle MCP connectors, skills, routines, and safety policies into a signed archive your team or community can install safely.',
    steps: [
      {
        stepTitle: '1. Scaffold and validate a clean bundle',
        detail: 'Generate a ready-to-use plugin directory and verify all manifests, skills, and safety policies offline.',
        code: `hugo plugin init acme-ops
cd acme-ops
hugo plugin validate`,
        lang: 'bash',
      },
      {
        stepTitle: '2. Pack and cryptographically sign',
        detail: 'Create a deterministic compressed archive paired with an Ed25519 signature over every file checksum.',
        code: `hugo plugin pack
# Outputs: acme-ops-0.1.0.hugoplugin + acme-ops-0.1.0.hugoplugin.sig`,
        lang: 'bash',
      },
      {
        stepTitle: '3. Register your publisher key and publish',
        detail: 'Claim your publisher namespace in the Web Portal, register your public key, and publish to the public or private org registry.',
        code: `hugo plugin key add --pub ./publisher.pub
hugo plugin publish ./acme-ops-0.1.0.hugoplugin`,
        lang: 'bash',
      },
    ],
  },
]
