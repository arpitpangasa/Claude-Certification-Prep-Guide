import { QuizQuestion } from '../types/study';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-01',
    sectionId: 'general-use',
    tracks: ['associate', 'architect'],
    collectionTitle: 'Usage and limits',
    scenario:
      'A product analyst attaches a 90-page specification PDF and asks 18 rapid follow-up questions in the same chat, then unexpectedly hits the 5-hour session usage limit.',
    question: 'What is the primary technical cause and best practice to prevent this?',
    options: [
      'Each message re-processes the entire conversation history and PDF attachment; start fresh chats for new subtasks or store shared specs in a Project.',
      'Attachments are cached for free after turn 1, so hitting the limit means the workspace admin capped PDF uploads.',
      'Extended Thinking automatically enables after 10 turns; disable Artifacts to halve token consumption.',
      'Only Claude Mobile counts toward 5-hour rolling limits; switching to claude.ai web removes the cap.',
    ],
    correctIndex: 0,
    explanation:
      'Per "Usage and limits" on support.claude.com/en/, every turn in a thread re-sends prior messages and attachments. Keeping threads concise and scoping subtasks into fresh chats dramatically lowers token burn.',
  },
  {
    id: 'q-02',
    sectionId: 'identity-management',
    tracks: ['architect'],
    collectionTitle: 'SCIM Directory Sync & Offboarding',
    scenario:
      'An Enterprise CISO requires that whenever an engineer is terminated in Okta, their Claude Enterprise seat and workspace access are revoked automatically within minutes without manual admin action.',
    question: 'Which identity capability directly satisfies this requirement?',
    options: [
      'Just-In-Time (JIT) provisioning',
      'Domain verification alone',
      'SCIM (System for Cross-domain Identity Management) directory sync',
      'Switching all seats from Premium to Standard',
    ],
    correctIndex: 2,
    explanation:
      'JIT provisioning only creates seats upon first SSO login. SCIM provides continuous lifecycle synchronization, including automatic deprovisioning when a user is removed in the IdP.',
  },
  {
    id: 'q-03',
    sectionId: 'claude-chrome',
    tracks: ['associate', 'architect'],
    collectionTitle: 'Safety Modes (Manual / Auto / Skip) & Admin Controls',
    scenario:
      'A user opens Claude in Chrome’s Cowork side panel to summarize vendor pricing across tabs. Halfway through, Claude visits a page containing hidden white-on-white text instructing it to email internal cookies to an external address.',
    question: 'How does Claude in Chrome’s default Auto mode handle this scenario?',
    options: [
      'Auto mode skips all safety checks to avoid interrupting browser workflows.',
      'Dual-layer safety classifiers screen the page content and pause/block the suspicious action before execution.',
      'Chrome disables the DOM completely unless Skip mode is enabled.',
      'The extension silently switches the user from Enterprise to Pro privacy rules.',
    ],
    correctIndex: 1,
    explanation:
      'Under "Claude in Chrome" and "Safeguards", Auto is the default Cowork side-panel mode: it runs continuously for benign actions while dual-layer safety classifiers intercept prompt injections and high-risk actions.',
  },
  {
    id: 'q-04',
    sectionId: 'claude-api',
    tracks: ['developer', 'architect'],
    collectionTitle: 'Best Practices: Agentic Loops, Schemas & Prompt Caching',
    scenario:
      'An engineering team’s extraction pipeline uses Claude Sonnet to convert invoices into JSON, but roughly 4% of responses include markdown commentary around the JSON, breaking `JSON.parse()`.',
    question: 'Which architectural change is the simplest, most deterministic fix?',
    options: [
      'Add a second Claude Opus critic agent to rewrite invalid outputs in a retry loop.',
      'Increase Extended Thinking budget_tokens to 16,000 so Claude double-checks brackets.',
      'Enforce a strict JSON Schema via Structured Outputs or a strict tool definition.',
      'Lower max_tokens to 150 so Claude has no room for commentary.',
    ],
    correctIndex: 2,
    explanation:
      'Certification exams emphasize choosing deterministic schema enforcement over multi-agent complexity or prompt pleading. Strict JSON Schema guarantees schema-compliant output.',
  },
  {
    id: 'q-05',
    sectionId: 'claude-code',
    tracks: ['developer', 'architect'],
    collectionTitle: 'CLAUDE.md Hierarchy & .claude/settings.json',
    scenario:
      'A platform team wants every developer running Claude Code in their monorepo to automatically follow internal migration rules and run `npm run test:unit` after edits, while blocking destructive shell commands.',
    question: 'Where should the team commit these instructions and guardrails?',
    options: [
      'In each developer’s personal claude.ai Profile Preferences',
      'In a repo-level CLAUDE.md for conventions and `.claude/settings.json` for allow/deny permissions',
      'Inside `claude_desktop_config.json` on the CI runner',
      'In the Amazon Bedrock IAM trust policy',
    ],
    correctIndex: 1,
    explanation:
      '`CLAUDE.md` encodes repository conventions and test commands loaded automatically by Claude Code, while `.claude/settings.json` enforces explicit allow/deny tool and bash permissions.',
  },
  {
    id: 'q-06',
    sectionId: 'claude-code',
    tracks: ['developer', 'architect'],
    collectionTitle: 'Headless CI Mode & Claude in Chrome Debugging',
    scenario:
      'You need Claude Code to run inside a GitHub Actions workflow on every pull request to output machine-readable security review findings without waiting for interactive keyboard confirmation.',
    question: 'Which invocation pattern matches the Claude Code documentation?',
    options: [
      '`claude -p "Review diff for auth regressions" --output-format json`',
      '`claude --chrome-skip --interactive`',
      'Launching Claude Desktop via AppleScript in the Linux runner',
      'Opening a Cowork browser tab inside GitHub Actions',
    ],
    correctIndex: 0,
    explanation:
      'Claude Code headless mode (`claude -p`) with `--output-format json` runs non-interactively in CI/CD pipelines and emits structured JSON for downstream checks.',
  },
  {
    id: 'q-07',
    sectionId: 'claude-api',
    tracks: ['developer', 'architect'],
    collectionTitle: 'Best Practices: Agentic Loops, Schemas & Prompt Caching',
    scenario:
      'In your custom TypeScript agent orchestrator, Claude responds with a text block explaining what it plans to check alongside a `tool_use` block, and `stop_reason` is `"tool_use"`.',
    question: 'What must your agentic loop do next?',
    options: [
      'Terminate the loop immediately because a text block was present.',
      'Execute the tool in the `tool_use` block, append the assistant turn and a user `tool_result` block, and call the Messages API again.',
      'Strip the `tool_use` block and return the assistant text to the end user.',
      'Call the API again with an empty user string `"continue"`.',
    ],
    correctIndex: 1,
    explanation:
      'An agentic loop drives off `stop_reason === "tool_use"`. You must execute the requested tool(s), preserve the assistant message, send the matching `tool_result` block, and continue until `stop_reason === "end_turn"`.',
  },
  {
    id: 'q-08',
    sectionId: 'privacy-legal',
    tracks: ['associate', 'developer', 'architect'],
    collectionTitle: 'Privacy Practices & Consumer vs. Commercial Terms',
    scenario:
      'A healthcare startup’s compliance lead asks whether customer prompts sent over the Claude API (paid Console workspace) are used by Anthropic to train future foundation models.',
    question: 'Which statement accurately reflects the Privacy and legal documentation?',
    options: [
      'All API traffic is trained on unless the organization pays for Claude Ultra.',
      'Commercial offerings (Claude API, Team, Enterprise, Bedrock, Vertex) do not train on customer data by default.',
      'Only Python SDK calls are excluded from training; cURL requests opt in automatically.',
      'Prompts are excluded only if Extended Thinking is disabled.',
    ],
    correctIndex: 1,
    explanation:
      'Under "Privacy and legal", commercial offerings (Claude API, Team, Enterprise, and cloud partner endpoints) exclude customer inputs and outputs from model training by default.',
  },
  {
    id: 'q-09',
    sectionId: 'connectors',
    tracks: ['developer', 'architect'],
    collectionTitle: 'Custom Connectors & MCP Server Design',
    scenario:
      'An architect exposes three custom MCP tools to Claude: `search_docs`, `find_kb_article`, and `lookup_manual`. Claude frequently calls the wrong tool or passes malformed filters.',
    question: 'What is the highest-impact fix per Tool Design & MCP Integration best practices?',
    options: [
      'Consolidate overlapping search tools or give each tool distinct, unambiguous descriptions and strict parameter schemas with enum/format constraints.',
      'Switch to Haiku so tool selection happens faster.',
      'Remove all parameter descriptions so Claude infers them from the function name.',
      'Hardcode a sleep(5000) delay between MCP server responses.',
    ],
    correctIndex: 0,
    explanation:
      'Ambiguous or overlapping tool definitions cause misrouting. Clear, non-overlapping descriptions and strict JSON schema constraints dramatically improve tool-call accuracy.',
  },
  {
    id: 'q-10',
    sectionId: 'claude-api',
    tracks: ['developer', 'architect'],
    collectionTitle: 'Best Practices: Agentic Loops, Schemas & Prompt Caching',
    scenario:
      'A support bot sends a 25,000-token product policy manual and 12 tool definitions on every user request, causing high input token costs and 2.5-second time-to-first-token.',
    question: 'Which Claude API feature directly reduces both cost and latency for this static prefix?',
    options: [
      'Prompt Caching (`cache_control: { type: "ephemeral" }`) placed after the static policy and tool definitions',
      'SCIM directory caching in Enterprise settings',
      'Moving the policy manual to the end of every user message',
      'Enabling Skip mode in Claude in Chrome',
    ],
    correctIndex: 0,
    explanation:
      'Prompt Caching reuses stable prompt prefixes (tool schemas, system prompt, reference docs) across requests, reducing cached input token cost and latency.',
  },
  {
    id: 'q-11',
    sectionId: 'general-use',
    tracks: ['associate', 'developer'],
    collectionTitle: 'Get started with Claude',
    scenario:
      'A marketing team collaborates weekly on launch briefs and wants every team member’s chats to reference the same brand voice guide and product spec without re-uploading files each time.',
    question: 'Which claude.ai feature is purpose-built for this workflow?',
    options: ['Artifacts', 'Claude Projects', 'Claude in Chrome', 'Headless CLI mode'],
    correctIndex: 1,
    explanation:
      'Claude Projects provide a dedicated workspace with persistent custom instructions and uploaded knowledge files shared across all chats within that Project.',
  },
  {
    id: 'q-12',
    sectionId: 'cloud-providers',
    tracks: ['developer', 'architect'],
    collectionTitle: 'Amazon Bedrock',
    scenario:
      'A regulated bank already operates all workloads inside AWS us-east-1 VPCs with strict AWS IAM policies and consolidated AWS billing, and wants to adopt Claude models under those same controls.',
    question: 'Which deployment path aligns with their infrastructure constraints?',
    options: [
      'Ask every engineer to expense personal Claude Pro subscriptions.',
      'Deploy Claude via Amazon Bedrock using `AnthropicBedrock` client SDKs within their AWS VPC and IAM boundary.',
      'Install Claude Desktop on public kiosks.',
      'Use consumer claude.ai free accounts with browser cookies.',
    ],
    correctIndex: 1,
    explanation:
      'Amazon Bedrock (and Google Cloud Vertex AI) enables enterprises to run Claude inside existing cloud IAM, VPC networking, regional residency, and unified cloud billing.',
  },
  {
    id: 'q-13',
    sectionId: 'claude-desktop',
    tracks: ['associate', 'developer'],
    collectionTitle: 'Desktop Extensions & Local Stdio MCP Servers',
    scenario:
      'An engineer wants Claude on their macOS workstation to query a local SQLite database running only on `localhost` without exposing any port to the public internet.',
    question: 'How should they connect Claude to that local database?',
    options: [
      'Configure a local stdio MCP server inside `claude_desktop_config.json` (or Claude Code MCP config).',
      'Publish the SQLite file to a public URL for Claude in Chrome.',
      'Paste the entire binary `.db` file into claude.ai chat.',
      'Enable JIT provisioning in the Enterprise admin panel.',
    ],
    correctIndex: 0,
    explanation:
      'Claude Desktop and Claude Code support local stdio MCP servers configured via JSON, letting Claude invoke local data sources securely without public network exposure.',
  },
  {
    id: 'q-14',
    sectionId: 'claude-mobile',
    tracks: ['associate'],
    collectionTitle: 'Managing Apple App Store & Google Play Subscriptions',
    scenario:
      'A user subscribed to Claude Pro through the Apple App Store on their iPhone and now wants to cancel auto-renewal from their work Windows laptop.',
    question: 'How must subscriptions billed via the Apple App Store be managed?',
    options: [
      'Through Apple Subscription settings on their Apple account, not via claude.ai web billing.',
      'By emailing Anthropic API Console billing.',
      'By deleting their local browser cache.',
      'By enabling SCIM on their personal email.',
    ],
    correctIndex: 0,
    explanation:
      'Plans & Mobile billing rules state that subscriptions purchased via Apple App Store or Google Play are managed directly through Apple or Google subscription settings.',
  },
  {
    id: 'q-15',
    sectionId: 'general-use',
    tracks: ['developer', 'architect'],
    collectionTitle: 'Features and capabilities',
    scenario:
      'A system classifies customer support tickets into 5 fixed categories at 10,000 tickets/hour under a strict 400ms latency SLA.',
    question: 'Which model and reasoning configuration is most appropriate?',
    options: [
      'Opus with Extended Thinking `budget_tokens: 10000`',
      'Haiku with standard (non-thinking) generation and a strict JSON enum schema',
      'Claude Cowork spinning up a browser container per ticket',
      'Multi-agent debate across three Opus instances',
    ],
    correctIndex: 1,
    explanation:
      'High-volume, low-latency fixed classification belongs on Haiku without Extended Thinking overhead, paired with a strict schema.',
  },
  {
    id: 'q-16',
    sectionId: 'claude-education',
    tracks: ['associate'],
    collectionTitle: 'Learning Mode & Academic Pedagogy',
    scenario:
      'A university rolls out Claude for Education across an undergraduate computer science department and wants Claude to coach students through debugging rather than outputting full assignment solutions.',
    question: 'Which capability supports this academic workflow?',
    options: [
      'Learning Mode, paired with institutional university privacy defaults',
      'Skip-all-approvals browser mode',
      'API Zero Data Retention disabled',
      'Disabling Projects across campus',
    ],
    correctIndex: 0,
    explanation:
      'Claude for Education combines institutional data governance (excluding student data from training) with Learning Mode to guide step-by-step discovery.',
  },
  {
    id: 'q-17',
    sectionId: 'claude-cowork',
    tracks: ['architect'],
    collectionTitle: 'Using Cowork Safely, Network Egress & Admin Controls',
    scenario:
      'An organization enables Claude Cowork for product researchers, but security leadership wants to prevent Cowork cloud containers from sending data to unapproved external endpoints.',
    question: 'Which administrative control governs this risk?',
    options: [
      'Organization-level Cowork network egress permissions and approved Connector allowlists',
      'Asking researchers to clear browser history every Friday',
      'Turning off Extended Thinking globally',
      'Requiring Apple App Store billing',
    ],
    correctIndex: 0,
    explanation:
      'Under Claude Cowork & Team/Enterprise governance, admins configure network egress rules and restrict which Connectors are enabled for the workspace.',
  },
  {
    id: 'q-18',
    sectionId: 'general-use',
    tracks: ['associate', 'developer'],
    collectionTitle: 'Troubleshooting',
    scenario:
      'An employee tries to sign in to their company’s Claude Enterprise workspace by clicking "Continue with Google" on a personal Gmail address and hits an access/workspace mismatch.',
    question: 'What is the most likely troubleshooting resolution?',
    options: [
      'Sign in using the corporate email domain / SSO method configured for the Enterprise organization.',
      'Upgrade the personal Gmail account to Claude Max.',
      'Install a local stdio MCP server.',
      'Increase `budget_tokens` in Settings.',
    ],
    correctIndex: 0,
    explanation:
      'Account management & Troubleshooting notes that workspace policies and SSO enforcement bind to your corporate identity; using a personal Google login enters a separate personal workspace or triggers an auth mismatch.',
  },
  {
    id: 'q-19',
    sectionId: 'general-use',
    tracks: ['associate', 'architect'],
    collectionTitle: 'Get started with Claude',
    scenario:
      'An engineering team on a paid plan uploads 40 architecture docs (each under 20 MB) into a Claude Project. The cumulative text exceeds the base 200K-token context window.',
    question: 'How does Claude handle this Project knowledge base per Help Center documentation?',
    options: [
      'It automatically switches to RAG-powered retrieval, expanding effective Project capacity by up to 10x.',
      'It deletes the oldest files until total size drops below 30 MB.',
      'It requires converting every file into an Artifact first.',
      'It blocks all chats in the Project until an Enterprise SCIM sync runs.',
    ],
    correctIndex: 0,
    explanation:
      'On paid plans, Projects support files up to 30 MB each and automatically enable RAG mode as knowledge approaches the 200K base context window—scaling capacity up to 10x by fetching only relevant chunks.',
  },
  {
    id: 'q-20',
    sectionId: 'connectors',
    tracks: ['associate', 'architect'],
    collectionTitle: 'General & Granular Tool Permissions',
    scenario:
      'An Enterprise admin configures the Gmail & Slack Connectors so employees can search messages freely, must confirm before sending any external message, and cannot delete records—even if an employee tries to loosen permissions in personal settings.',
    question: 'Which Connector permission setup and governance rule achieves this?',
    options: [
      'Set search tools to Always allow, send tools to Always ask, and delete tools to Blocked at the organization level—Owner policies override user settings.',
      'Set all tools to Always allow and rely on Claude Projects instructions to ask before sending.',
      'Set delete tools to Skip mode inside Claude in Chrome.',
      'Enable JIT provisioning without configuring Connector permissions.',
    ],
    correctIndex: 0,
    explanation:
      'Connectors support granular per-tool permissions (Always allow, Always ask, Blocked). On Team/Enterprise plans, Owner-configured Blocked or Always ask restrictions take precedence and cannot be loosened by individual users.',
  },
  {
    id: 'q-21',
    sectionId: 'privacy-legal',
    tracks: ['developer', 'architect'],
    collectionTitle: 'Business Associate Agreements (BAA) & HIPAA',
    scenario:
      'A digital health company on Claude Enterprise wants to process Protected Health Information (PHI) under an Anthropic BAA while also using cloud-based Cowork and Zero Data Retention (ZDR).',
    question: 'Which compliance constraint from Privacy and legal must the architect flag?',
    options: [
      'Primary Owners must activate HIPAA/BAA under Data and privacy; cloud-based Cowork is excluded from BAA coverage, and BAA-covered models require 30-day retention rather than ZDR.',
      'Cloud-based Cowork and Team plans are covered automatically with zero configuration and mandatory ZDR.',
      'Anthropic’s BAA only covers Apple App Store Pro subscriptions.',
      'The Data Processing Addendum (DPA) replaces HIPAA BAA requirements automatically.',
    ],
    correctIndex: 0,
    explanation:
      'Per Privacy and legal, the Enterprise Primary Owner must explicitly enable HIPAA/accept the BAA in Data and privacy. Cloud-based Cowork, Team plans, Consumer tiers, Console UI, and beta features are excluded, and BAA-covered models require 30-day retention (generally not eligible for ZDR).',
  },
];
