import { SupportSection } from '../../types/study';

export const PART_2_SECTIONS: SupportSection[] = [
  {
    id: 'claude-cowork',
    indexLabel: '05',
    title: 'Claude Cowork',
    description:
      'Asynchronous agentic workspace on support.claude.com/en/: Getting started, Safety & Egress, Built-in Browser & Scheduled Tasks, and Local Computer Use & Projects.',
    supportUrl: 'https://support.claude.com/en/',
    collections: [
      {
        id: 'cowork-getting-started',
        sectionId: 'claude-cowork',
        title: 'Getting started with Claude Cowork',
        supportHeader: 'Claude Cowork · Getting started',
        summary:
          'Unified home interface on Pro, Max, Ultra, Team, and Enterprise plans for delegating long-running, multi-step asynchronous tasks across files and tools.',
        studyMinutes: 6,
        tracks: ['associate', 'developer', 'architect'],
        articles: [
          {
            title: 'Asynchronous Cloud Execution vs. Standard Chat',
            body: 'Claude Cowork runs multi-step agentic workflows remotely in an isolated cloud container rather than waiting synchronously on single-turn replies—sharing a unified home screen with standard chat on eligible paid plans.',
          },
          {
            title: 'Web, Desktop & Mobile Continuity',
            body: 'Tasks started in Cowork persist in the background and report completion across web, Desktop, and mobile apps.',
          },
        ],
        keyConcepts: [
          'Cowork is designed for asynchronous multi-step deliverables across files, connectors, and browser tasks.',
        ],
        examFocus:
          'Choose Cowork for background multi-step file/app orchestration versus single-turn chat or local terminal Claude Code.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'cowork-safety-egress',
        sectionId: 'claude-cowork',
        title: 'Using Cowork Safely, Network Egress & Admin Controls',
        supportHeader: 'Claude Cowork · Safety & Team/Enterprise Config',
        summary:
          'Managing cloud container network egress permissions, Team/Enterprise admin toggles, prompt injection classifiers, and HIPAA BAA boundaries.',
        studyMinutes: 7,
        tracks: ['associate', 'architect'],
        articles: [
          {
            title: 'Network Egress & Connector Governance',
            body: 'Organization admins control whether cloud Cowork is enabled, restrict which Connectors Cowork can invoke, and configure network egress permissions to prevent unapproved data exfiltration.',
          },
          {
            title: 'Cloud Cowork vs. Local Mode Compliance',
            body: 'Cloud-based Cowork is explicitly excluded from Anthropic’s HIPAA BAA coverage; local-mode Cowork requires separate Primary Owner HIPAA configuration.',
          },
        ],
        keyConcepts: [
          'Team/Enterprise admins govern Cowork enablement and outbound network egress centrally.',
          'Never process HIPAA PHI inside cloud-based Cowork.',
        ],
        examFocus:
          'Architect questions test Cowork network egress controls and knowing cloud Cowork is excluded from HIPAA BAAs.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'cowork-browser-tasks',
        sectionId: 'claude-cowork',
        title: 'Built-in Browser, Live Artifacts & Scheduled Tasks',
        supportHeader: 'Claude Cowork · Browser, Live Artifacts & Scheduling',
        summary:
          'Running browser automation inside Cowork, iterating on live Artifacts, and scheduling recurring background tasks.',
        studyMinutes: 6,
        tracks: ['associate', 'architect'],
        articles: [
          {
            title: 'Built-in Browser & Live Artifacts',
            body: 'Cowork pairs an integrated browser runtime with live Artifacts so Claude can gather web data, synthesize reports, and render interactive outputs asynchronously.',
          },
          {
            title: 'Scheduled Recurring Tasks',
            body: 'Users can schedule recurring background jobs (e.g., weekly competitor digests or daily inbox summaries) that execute automatically using configured Connectors.',
          },
        ],
        keyConcepts: [
          'Scheduled Cowork tasks inherit the user’s Connector permission settings (`Always allow` vs. `Always ask`).',
        ],
        examFocus:
          'Know how scheduled tasks interact with Connector permissions and safety classifiers.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'cowork-local-projects',
        sectionId: 'claude-cowork',
        title: 'Organizing Tasks with Projects & Local Computer Use',
        supportHeader: 'Claude Cowork · Projects & Local Computer Use',
        summary:
          'Grouping Cowork runs inside Projects for shared context and granting controlled local computer-use access when needed.',
        studyMinutes: 5,
        tracks: ['associate', 'developer'],
        articles: [
          {
            title: 'Projects Integration & Local Computer Use',
            body: 'Binding Cowork tasks to a Project supplies persistent custom instructions and 10x RAG reference docs, while local computer use lets Claude operate local desktop apps under explicit user oversight.',
          },
        ],
        keyConcepts: [
          'Combine Projects + Cowork to ground recurring background deliverables in stable organizational instructions.',
        ],
        examFocus:
          'Distinguish cloud Cowork containers from local Desktop/Computer Use permissions.',
        officialUrl: 'https://support.claude.com/en/',
      },
    ],
  },
  {
    id: 'claude-code',
    indexLabel: '06',
    title: 'Claude Code',
    description:
      'Terminal coding agent on support.claude.com/en/: System Setup & Auth, CLAUDE.md & Permissions, Subagents & Hooks, and Headless CI & Chrome Debugging.',
    supportUrl: 'https://support.claude.com/en/',
    collections: [
      {
        id: 'code-setup-auth',
        sectionId: 'claude-code',
        title: 'System Requirements, Installation & Login',
        supportHeader: 'Claude Code · Installation & Authentication',
        summary:
          'OS prerequisites (macOS 13+, Windows 10+/WSL, Linux), native script / Homebrew / npm installs, Desktop Code tab onboarding, and `/login` vs. `ANTHROPIC_API_KEY`.',
        studyMinutes: 7,
        tracks: ['developer', 'architect'],
        articles: [
          {
            title: 'Requirements & Install Paths',
            body: 'Requires 4 GB+ RAM, x64/ARM64 CPU, bundled ripgrep, and Git 2.31+ recommended. Install via native script (`curl -fsSL https://claude.ai/install.sh | bash` or `irm https://claude.ai/install.ps1 | iex`), `brew install --cask claude-code`, `npm install -g @anthropic-ai/claude-code`, or the Desktop "Code" tab.',
          },
          {
            title: 'Authentication Modes',
            body: 'Run `claude` and `/login` to authenticate with Pro, Max, Ultra, Team, or Enterprise SSO seats—or set `ANTHROPIC_API_KEY` for pay-as-you-go API Console and CI runners.',
          },
        ],
        codeOrConfig: {
          label: 'Install & Login Commands',
          snippet: `# Native macOS / Linux / WSL install\ncurl -fsSL https://claude.ai/install.sh | bash\n\n# Interactive seat login or headless API key\nclaude /login\nexport ANTHROPIC_API_KEY="sk-ant-..."`,
        },
        keyConcepts: [
          'Seat-based `/login` bills against Pro/Max/Ultra/Team/Enterprise quotas; `ANTHROPIC_API_KEY` bills pay-as-you-go Console tokens.',
        ],
        examFocus:
          'Know both authentication paths (`/login` for seat plans vs. `ANTHROPIC_API_KEY` for headless CI/API billing).',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'code-claude-md',
        sectionId: 'claude-code',
        title: 'CLAUDE.md Hierarchy & .claude/settings.json',
        supportHeader: 'Claude Code · CLAUDE.md & Permissions',
        summary:
          'Structuring global, repo-root, and subdirectory CLAUDE.md instructions alongside allow/deny rules in `.claude/settings.json`.',
        studyMinutes: 8,
        tracks: ['developer', 'architect'],
        articles: [
          {
            title: 'Three-Tier CLAUDE.md Scoping',
            body: 'Claude Code automatically loads `~/.claude/CLAUDE.md` (user global), `./CLAUDE.md` (shared repo rules, build/test commands), and nested package `CLAUDE.md` files when working in subdirectories.',
          },
          {
            title: 'Deterministic Allow & Deny Rules',
            body: '`.claude/settings.json` governs which Bash commands and file operations run automatically vs. require approval vs. are strictly denied (such as blocking `.env*` reads or `rm -rf`).',
          },
        ],
        codeOrConfig: {
          label: '.claude/settings.json Permissions',
          snippet: `{\n  "permissions": {\n    "allow": ["Bash(npm test)", "Bash(npm run lint)", "Read(*)"],\n    "deny": ["Bash(rm -rf *)", "Read(.env*)"]\n  }\n}`,
        },
        keyConcepts: [
          'Commit `./CLAUDE.md` and `.claude/settings.json` to git so every engineer shares identical guardrails.',
        ],
        examFocus:
          '20% of Architect exam covers Claude Code config: know CLAUDE.md hierarchy and allow/deny permissions.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'code-subagents-hooks',
        sectionId: 'claude-code',
        title: 'Subagents, Skills, Hooks & Slash Commands',
        supportHeader: 'Claude Code · Subagents, Hooks & Setup',
        summary:
          'Isolating noisy exploration with Explorer/Plan subagents, parallel execution, deterministic Hooks, and custom slash command macros.',
        studyMinutes: 8,
        tracks: ['developer', 'architect'],
        articles: [
          {
            title: 'Context Isolation with Built-in Subagents',
            body: 'Explorer, Plan, and General-Purpose subagents execute heavy codebase grep searches or verbose test runs in isolated context windows, returning only concise summaries to the parent session.',
          },
          {
            title: 'Hooks, Skills & Automated Setup',
            body: 'Hooks trigger deterministic shell commands on lifecycle events (e.g., running Prettier/typecheck after file edits), while Skills and slash commands standardize recurring team workflows.',
          },
        ],
        keyConcepts: [
          'Delegate verbose test or log triage to subagents to prevent context rot in the main thread.',
          'Use Hooks for deterministic post-edit checks (linting, formatting, security checks) instead of relying on prompt reminders.',
        ],
        examFocus:
          'Architect exams reward deterministic Hooks and subagent context isolation over stuffing everything into one conversation.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'code-ci-chrome',
        sectionId: 'claude-code',
        title: 'Headless CI Mode & Claude in Chrome Debugging',
        supportHeader: 'Claude Code · CI/CD & Live Browser Verification',
        summary:
          'Running non-interactive pipelines via `claude -p --output-format json` and pairing Claude Code with Claude in Chrome to trace console errors and verify live UIs.',
        studyMinutes: 7,
        tracks: ['developer', 'architect'],
        articles: [
          {
            title: 'Headless CI/CD Execution',
            body: 'Passing `-p` (`--print`) with `--output-format json` runs Claude Code non-interactively in GitHub Actions or GitLab CI for automated PR reviews, diff audits, and test failure triage.',
          },
          {
            title: 'Live Browser Verification with Claude in Chrome',
            body: 'Developers link Claude Code directly to Claude in Chrome to open local/staging URLs, inspect browser console logs/DOM state, and verify UI fixes end-to-end.',
          },
        ],
        codeOrConfig: {
          label: 'Headless CI Invocation',
          snippet: `claude -p "Audit git diff for auth regressions" --output-format json`,
        },
        keyConcepts: [
          'Headless `-p` avoids interactive prompts inside CI runners.',
        ],
        examFocus:
          'Know `claude -p --output-format json` for CI/CD automation and Claude Code + Chrome pairing for live DOM/console verification.',
        officialUrl: 'https://support.claude.com/en/',
      },
    ],
  },
  {
    id: 'claude-desktop',
    indexLabel: '07',
    title: 'Claude Desktop',
    description:
      'Native desktop application on support.claude.com/en/: Download & OS Support, Quick-Entry Shortcuts & Code Tab, and Local Stdio MCP Extensions.',
    supportUrl: 'https://support.claude.com/en/',
    collections: [
      {
        id: 'desktop-install',
        sectionId: 'claude-desktop',
        title: 'Download, System Requirements & OS Support',
        supportHeader: 'Claude Desktop · Installation & Requirements',
        summary:
          'Installing and updating the native Claude app on macOS, Windows, and Linux (beta) from claude.com/download.',
        studyMinutes: 4,
        tracks: ['associate'],
        articles: [
          {
            title: 'Native Platforms & Auto-Updates',
            body: 'Claude Desktop supports macOS, Windows, and Linux (beta), keeping chats, Projects, and Artifacts synchronized with web and mobile.',
          },
        ],
        keyConcepts: [
          'Always download Claude Desktop exclusively from official claude.com/download channels.',
        ],
        examFocus:
          'Associate awareness of supported OS platforms and workspace sync.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'desktop-shortcuts-code',
        sectionId: 'claude-desktop',
        title: 'Quick-Entry Shortcuts, Local Files & Built-in Code Tab',
        supportHeader: 'Claude Desktop · Shortcuts & Code Tab',
        summary:
          'Global keyboard quick-entry overlays, native local file drag-and-drop workflows, and launching Claude Code directly inside the Desktop "Code" tab.',
        studyMinutes: 5,
        tracks: ['associate', 'developer'],
        articles: [
          {
            title: 'OS Integration & Desktop Code Tab',
            body: 'Desktop adds system-wide quick-entry hotkeys and a dedicated "Code" tab that onboards Pro/Max/Ultra/Team/Enterprise users into Claude Code without manual CLI auth setup.',
          },
        ],
        keyConcepts: [
          'The built-in Desktop Code tab provides seamless authentication for terminal/IDE coding workflows.',
        ],
        examFocus:
          'Recognize Desktop’s built-in Code tab as an official onboarding path for Claude Code.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'desktop-local-mcp',
        sectionId: 'claude-desktop',
        title: 'Desktop Extensions & Local Stdio MCP Servers',
        supportHeader: 'Claude Desktop · Extensions & Local MCP',
        summary:
          'Configuring `claude_desktop_config.json` to connect local stdio MCP servers, databases, and filesystem tools without public internet exposure.',
        studyMinutes: 6,
        tracks: ['developer', 'architect'],
        articles: [
          {
            title: 'Local Stdio MCP Architecture',
            body: 'Unlike sandboxed web browsers, Claude Desktop launches local stdio Model Context Protocol processes declared in `claude_desktop_config.json`, bridging localhost SQLite/Postgres databases and local tools securely.',
          },
        ],
        codeOrConfig: {
          label: 'claude_desktop_config.json',
          snippet: `{\n  "mcpServers": {\n    "local-sqlite": {\n      "command": "npx",\n      "args": ["-y", "@modelcontextprotocol/server-sqlite", "--db-path", "./app.db"]\n    }\n  }\n}`,
        },
        keyConcepts: [
          'Local stdio MCP servers run directly on the user workstation via Desktop or Claude Code.',
        ],
        examFocus:
          'Contrast local stdio MCP (Desktop/Code) against cloud OAuth Connectors (claude.ai).',
        officialUrl: 'https://support.claude.com/en/',
      },
    ],
  },
  {
    id: 'claude-mobile',
    indexLabel: '08',
    title: 'Claude Mobile apps',
    description:
      'iOS and Android apps on support.claude.com/en/: App Setup & Sync, Voice/Vision/Integrations, and Mobile Store Subscriptions.',
    supportUrl: 'https://support.claude.com/en/',
    collections: [
      {
        id: 'mobile-setup-sync',
        sectionId: 'claude-mobile',
        title: 'iOS & Android Installation and Cross-Device Sync',
        supportHeader: 'Claude Mobile apps · Setup & Sync',
        summary:
          'Installing official iOS and Android apps and keeping conversations, memory, Projects, and Artifacts synchronized in real time.',
        studyMinutes: 4,
        tracks: ['associate'],
        articles: [
          {
            title: 'Continuous Workspace Continuity',
            body: 'Conversations, Projects, and memory sync automatically across iOS, Android, Desktop, and claude.ai when signed into the same workspace.',
          },
        ],
        keyConcepts: [
          'Ensure mobile sign-in matches your corporate SSO or personal workspace.',
        ],
        examFocus:
          'Know that workspace selection applies identically on mobile apps.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'mobile-voice-vision',
        sectionId: 'claude-mobile',
        title: 'Voice Dictation, Camera Vision & Mobile Integrations',
        supportHeader: 'Claude Mobile apps · Voice, Vision & Integrations',
        summary:
          'Using mobile camera capture for whiteboards/documents, voice input, mobile app integrations (Maps, messaging), and remote task monitoring.',
        studyMinutes: 4,
        tracks: ['associate'],
        articles: [
          {
            title: 'On-the-Go Multimodal Prompts',
            body: 'Capture photos of whiteboards, printed specs, or hardware directly inside chat, dictate voice prompts, and monitor asynchronous Cowork tasks remotely.',
          },
        ],
        keyConcepts: [
          'Mobile vision works seamlessly with Projects and Artifacts on the go.',
        ],
        examFocus:
          'Associate awareness of mobile multimodal capabilities.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'mobile-billing',
        sectionId: 'claude-mobile',
        title: 'Managing Apple App Store & Google Play Subscriptions',
        supportHeader: 'Claude Mobile apps · App Store Billing',
        summary:
          'How subscriptions purchased inside iOS or Android apps are billed, upgraded, refunded, and canceled exclusively through Apple or Google.',
        studyMinutes: 4,
        tracks: ['associate'],
        articles: [
          {
            title: 'Store-Managed Billing Rules',
            body: 'If you subscribe to Claude Pro or Max inside the iOS or Android app, Anthropic web billing cannot cancel or refund it—you must manage renewal through Apple Subscriptions or Google Play.',
          },
        ],
        keyConcepts: [
          'Apple/Google app-store billing is independent from claude.ai Stripe web billing.',
        ],
        examFocus:
          'Frequently tested Associate support question: directing iOS subscribers to Apple Subscription settings.',
        officialUrl: 'https://support.claude.com/en/',
      },
    ],
  },
  {
    id: 'connectors',
    indexLabel: '10',
    title: 'Connectors',
    description:
      'MCP integrations on support.claude.com/en/: General & Permission States, Pre-Built Workplace Connectors, and Custom MCP Connectors.',
    supportUrl: 'https://support.claude.com/en/',
    collections: [
      {
        id: 'connectors-general',
        sectionId: 'connectors',
        title: 'General & Granular Tool Permissions',
        supportHeader: 'Connectors · General & Permissions',
        summary:
          'How MCP Connector sync works plus the three per-tool states: Always allow, Always ask (formerly Needs approval), and Blocked—with Owner policy precedence.',
        studyMinutes: 8,
        tracks: ['associate', 'developer', 'architect'],
        articles: [
          {
            title: 'Three Tool Permission States',
            body: 'Every Connector tool can be set individually to Always allow (runs silently), Always ask (pauses for user confirmation with arguments shown), or Blocked (disabled and unavailable to Claude).',
          },
          {
            title: 'Admin Precedence on Team & Enterprise',
            body: 'If an Organization Owner sets a Connector or write/delete tool to Blocked or Always ask, individual members cannot override it to a looser setting.',
          },
        ],
        specs: [
          { label: 'Always allow', value: 'Auto-Run', detail: 'Recommended for safe read-only search and lookup tools' },
          { label: 'Always ask', value: 'Confirm First', detail: 'Recommended for sending emails, posting, or editing records' },
          { label: 'Blocked', value: 'Disabled', detail: 'Unavailable; org Owner blocks cannot be bypassed by users' },
        ],
        keyConcepts: [
          'Separate read-only verbs (Always allow) from state-mutating/delete verbs (Always ask or Blocked).',
        ],
        examFocus:
          '18% of Architect exam covers Tool Design & MCP: granular permissions, least-privilege OAuth, and admin precedence.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'connectors-prebuilt',
        sectionId: 'connectors',
        title: 'Pre-Built Workplace Connectors',
        supportHeader: 'Connectors · Pre-Built Connectors',
        summary:
          'Connecting Google Workspace (Gmail, Calendar, Drive), Microsoft 365, Slack, GitHub, and Linear via per-user OAuth with read-only defaults.',
        studyMinutes: 6,
        tracks: ['associate', 'architect'],
        articles: [
          {
            title: 'Per-User OAuth & Read-Only Defaults',
            body: 'Pre-built connectors authenticate via per-user OAuth so Claude only accesses files and channels the signed-in user can already view. Many enterprise connectors default to read-only until write actions are explicitly opted in.',
          },
        ],
        keyConcepts: [
          'Connectors respect existing source-system ACLs through per-user OAuth.',
        ],
        examFocus:
          'Know that OAuth Connectors enforce per-user access boundaries rather than granting blanket service-account access.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'connectors-custom',
        sectionId: 'connectors',
        title: 'Custom Connectors & MCP Server Design',
        supportHeader: 'Connectors · Custom Connectors',
        summary:
          'Building, registering, and governing custom Model Context Protocol (MCP) connectors with unambiguous schemas and actionable error payloads.',
        studyMinutes: 8,
        tracks: ['developer', 'architect'],
        articles: [
          {
            title: 'Designing Unambiguous MCP Tools',
            body: 'Avoid exposing overlapping tool names (like `search_docs` vs `find_kb_article`). Give each custom MCP tool a distinct scope, strict JSON Schema parameter constraints, and helpful error strings so Claude can self-recover.',
          },
        ],
        keyConcepts: [
          'Clear descriptions and strict schemas eliminate tool misrouting far better than adding extra prompt warnings.',
        ],
        examFocus:
          'Architect exams test consolidating overlapping MCP tools and returning structured recoverable error hints.',
        officialUrl: 'https://support.claude.com/en/',
      },
    ],
  },
  {
    id: 'claude-chrome',
    indexLabel: '11',
    title: 'Claude in Chrome',
    description:
      'Browser extension on support.claude.com/en/: Getting Started, Workflow & Code Debugging, Scheduled Tasks & Saved Sessions, and Safety & Admin Controls.',
    supportUrl: 'https://support.claude.com/en/',
    collections: [
      {
        id: 'chrome-getting-started',
        sectionId: 'claude-chrome',
        title: 'Getting Started & Paid Plan Availability',
        supportHeader: 'Claude in Chrome · Getting Started',
        summary:
          'Installing the Chrome extension across Pro, Max, Ultra, Team, and Enterprise plans and launching tasks from the Cowork side panel.',
        studyMinutes: 5,
        tracks: ['associate'],
        articles: [
          {
            title: 'Side-Panel Browser Assistance',
            body: 'Claude in Chrome opens a Cowork side panel inside Google Chrome to read live tabs, click buttons, navigate workflows, and fill forms without Selenium or Playwright scripts.',
          },
        ],
        keyConcepts: [
          'Requires a paid plan (Pro, Max, Ultra, Team, or Enterprise).',
        ],
        examFocus:
          'Know plan eligibility and that the Chrome side panel runs as a Cowork session.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'chrome-workflows-code',
        sectionId: 'claude-chrome',
        title: 'Multi-Tab Workflows & Claude Code Live Debugging',
        supportHeader: 'Claude in Chrome · Workflow Integrations',
        summary:
          'Executing cross-tab research/form workflows and integrating directly with Claude Code to inspect console logs, DOM state, and live UI builds.',
        studyMinutes: 6,
        tracks: ['developer', 'architect'],
        articles: [
          {
            title: 'Developer Debugging Loop with Claude Code',
            body: 'When paired with Claude Code, Claude in Chrome verifies staging/localhost builds directly in the browser—reading console errors, inspecting rendered DOM state, and confirming visual fixes.',
          },
        ],
        keyConcepts: [
          'Pairing Claude Code + Chrome replaces brittle custom browser test scripts during rapid UI debugging.',
        ],
        examFocus:
          'Recognize the Claude Code + Chrome integration for live console/DOM verification.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'chrome-scheduled-sessions',
        sectionId: 'claude-chrome',
        title: 'Scheduled Browser Tasks & Saved Sessions',
        supportHeader: 'Claude in Chrome · Advanced Features',
        summary:
          'Saving multi-step browser workflows and scheduling recurring automated browser tasks across trusted sites.',
        studyMinutes: 5,
        tracks: ['associate', 'architect'],
        articles: [
          {
            title: 'Repeatable Browser Workflows',
            body: 'Users can save recurring navigation/extraction steps as reusable sessions and schedule browser tasks while retaining classifier safeguards.',
          },
        ],
        keyConcepts: [
          'Saved sessions standardize repeatable cross-tab data entry and checks.',
        ],
        examFocus:
          'Understand when browser automation fits vs. server-side API/MCP Connectors (prefer APIs/MCP when available for stability).',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'chrome-safety-admin',
        sectionId: 'claude-chrome',
        title: 'Safety Modes (Manual / Auto / Skip) & Admin Controls',
        supportHeader: 'Claude in Chrome · Safety and Administration',
        summary:
          'Manual vs. Auto (classifier-screened default) vs. Skip modes, dual-layer prompt injection defense, and Team/Enterprise allowlists/blocklists.',
        studyMinutes: 8,
        tracks: ['associate', 'architect'],
        articles: [
          {
            title: 'Permission Modes & Prompt Injection Defense',
            body: 'Manual confirms every click; Auto (the Cowork default) runs continuously while dual-layer safety classifiers intercept hidden prompt injections or risky actions; Skip bypasses prompts for trusted workflows only.',
          },
          {
            title: 'Enterprise Allowlists & Blocklists',
            body: 'Team and Enterprise admins can disable Claude in Chrome org-wide or enforce domain allowlists/blocklists restricting which websites Claude may interact with.',
          },
        ],
        specs: [
          { label: 'Manual', value: 'Every Action', detail: 'Pauses for explicit confirmation before each click or form fill' },
          { label: 'Auto (Default)', value: 'Classifier-Gated', detail: 'Runs continuously; safety classifiers pause risky/injected pages' },
          { label: 'Skip', value: 'Trusted Only', detail: 'Bypasses confirmation prompts; never use on untrusted sites' },
        ],
        keyConcepts: [
          'Auto mode still stops on high-risk actions or suspected prompt injections via dual-layer classifiers.',
          'Enterprise admins govern extension availability and domain allowlists/blocklists.',
        ],
        examFocus:
          'High-frequency exam question: identify Auto as the default and explain how safety classifiers defend against hidden DOM prompt injections.',
        officialUrl: 'https://support.claude.com/en/',
      },
    ],
  },
];
