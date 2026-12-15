import { Flashcard } from '../types/study';

export const FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-01',
    sectionId: 'general-use',
    tracks: ['associate', 'developer', 'architect'],
    collectionTitle: 'Get started with Claude',
    prompt: 'When should you create a Claude Project instead of pasting files into a regular chat?',
    answer:
      'Use a Project whenever you have recurring reference files, style guides, or custom instructions that need to persist cleanly across multiple separate conversations.',
    examTip: 'Projects eliminate repetitive copy-pasting and keep instructions centralized.',
  },
  {
    id: 'fc-02',
    sectionId: 'general-use',
    tracks: ['associate', 'developer', 'architect'],
    collectionTitle: 'Usage and limits',
    prompt: 'Why can a 12-message conversation exhaust a 5-hour rolling usage limit much faster than a new chat?',
    answer:
      'Every new turn re-processes the entire prior conversation history and attached files. Long threads with large attachments multiply input tokens on every message.',
    examTip: 'Start a fresh thread with a brief summary when switching subtasks.',
  },
  {
    id: 'fc-03',
    sectionId: 'general-use',
    tracks: ['developer', 'architect'],
    collectionTitle: 'Features and capabilities',
    prompt: 'What does `thinking: { type: "enabled", budget_tokens: N }` control in Claude?',
    answer:
      'Extended Thinking allocates up to N internal reasoning tokens for Claude to work through complex multi-step logic, debugging, or architecture before emitting the final answer.',
    examTip: 'Do not turn on high thinking budgets for simple classification—it adds latency and cost.',
  },
  {
    id: 'fc-04',
    sectionId: 'general-use',
    tracks: ['associate', 'architect'],
    collectionTitle: 'Conversation management',
    prompt: 'What is "context rot" in long Claude sessions, and what is the simplest fix?',
    answer:
      'Context rot occurs when accumulated noise, superseded instructions, or earlier mistakes degrade accuracy. The simplest fix is starting a fresh conversation with a clean state summary.',
    examTip: 'Certification exams favor clean session handoffs over endlessly patching a polluted thread.',
  },
  {
    id: 'fc-05',
    sectionId: 'identity-management',
    tracks: ['architect'],
    collectionTitle: 'SCIM Directory Sync & Offboarding',
    prompt: 'What is the key operational difference between JIT provisioning and SCIM in Claude Enterprise?',
    answer:
      'JIT (Just-In-Time) provisions a seat only when a user signs in via SSO for the first time. SCIM syncs directory groups continuously and automatically deprovisions seats when someone leaves.',
    examTip: 'If an exam scenario asks how to immediately revoke access upon offboarding, choose SCIM.',
  },
  {
    id: 'fc-06',
    sectionId: 'plans-billing',
    tracks: ['associate'],
    collectionTitle: 'General (Individual Plans & Billing)',
    prompt: 'Does a Claude Max or Ultra subscription include API Console token credits?',
    answer:
      'No. claude.ai seat plans (Pro, Max, Ultra, Team, Enterprise) are billed separately from pay-as-you-go developer API usage in the Claude Console.',
    examTip: 'Always distinguish consumer/workspace subscriptions from API Console billing.',
  },
  {
    id: 'fc-07',
    sectionId: 'team-enterprise',
    tracks: ['associate', 'architect'],
    collectionTitle: 'Plan overviews (Team vs. Enterprise)',
    prompt: 'In Team and Enterprise plans, what differentiates a Standard seat from a Premium seat?',
    answer:
      'Standard seats cover claude.ai chat, Projects, and Connectors; Premium seats add bundled capacity for heavy engineering workflows including Claude Code.',
    examTip: 'Admins can mix seat tiers across engineering and non-technical teams.',
  },
  {
    id: 'fc-08',
    sectionId: 'claude-code',
    tracks: ['developer', 'architect'],
    collectionTitle: 'CLAUDE.md Hierarchy & .claude/settings.json',
    prompt: 'What is the role of `CLAUDE.md` files in Claude Code?',
    answer:
      'CLAUDE.md files store project-specific build/test commands, coding conventions, and architectural boundaries that Claude Code loads automatically at session startup.',
    examTip: 'CLAUDE.md supports hierarchical scoping: global user config, repo root, and nested subdirectories.',
  },
  {
    id: 'fc-09',
    sectionId: 'claude-code',
    tracks: ['developer', 'architect'],
    collectionTitle: 'Headless CI Mode & Claude in Chrome Debugging',
    prompt: 'How do you run Claude Code non-interactively inside a CI/CD pipeline?',
    answer:
      'Use headless mode (`claude -p "your prompt"`) paired with structured flags like `--output-format json` and explicit permission rules in `.claude/settings.json`.',
    examTip: 'Headless mode avoids interactive TTY prompts during automated PR reviews.',
  },
  {
    id: 'fc-10',
    sectionId: 'claude-chrome',
    tracks: ['associate', 'architect'],
    collectionTitle: 'Safety Modes (Manual / Auto / Skip) & Admin Controls',
    prompt: 'Name the three permission modes in Claude in Chrome and identify the Cowork side-panel default.',
    answer:
      'Manual (approve every action), Auto (runs continuously while dual-layer safety classifiers pause risky actions — this is the default), and Skip (bypasses all prompts for trusted workflows).',
    examTip: 'Even in Auto mode, safety classifiers interrupt if prompt injection or high-risk actions are detected.',
  },
  {
    id: 'fc-11',
    sectionId: 'claude-cowork',
    tracks: ['associate', 'developer', 'architect'],
    collectionTitle: 'Getting started with Claude Cowork',
    prompt: 'How does Claude Cowork differ from standard claude.ai chat?',
    answer:
      'Cowork executes multi-step agentic workflows remotely in a cloud container—reading files, running connectors, and completing long tasks—while sharing a unified workspace home with chat.',
    examTip: 'Cowork network egress and connector access can be governed by organization admins.',
  },
  {
    id: 'fc-12',
    sectionId: 'connectors',
    tracks: ['developer', 'architect'],
    collectionTitle: 'Custom Connectors & MCP Server Design',
    prompt: 'What open protocol powers Claude Connectors and local Desktop tool integrations?',
    answer:
      'Model Context Protocol (MCP), which standardizes how clients expose tools, resources, and prompts to Claude with explicit schemas and per-user authorization.',
    examTip: 'Remote Connectors use OAuth per user; local Claude Desktop MCP servers run via stdio in `claude_desktop_config.json`.',
  },
  {
    id: 'fc-13',
    sectionId: 'claude-api',
    tracks: ['developer', 'architect'],
    collectionTitle: 'Best Practices: Agentic Loops, Schemas & Prompt Caching',
    prompt: 'In a Messages API agentic loop, which response field tells your code to execute tools vs. return the final answer?',
    answer:
      'Check `response.stop_reason`. When it equals `"tool_use"`, execute the requested tool blocks and return `tool_result` blocks; when `"end_turn"`, exit the loop.',
    examTip: 'Never parse natural-language assistant text to guess whether a tool call is finished.',
  },
  {
    id: 'fc-14',
    sectionId: 'claude-api',
    tracks: ['developer', 'architect'],
    collectionTitle: 'Best Practices: Agentic Loops, Schemas & Prompt Caching',
    prompt: 'How does Prompt Caching (`cache_control: { type: "ephemeral" }`) optimize production API systems?',
    answer:
      'It caches large, repeated prefix blocks (system prompts, tool definitions, reference manuals), significantly lowering input token cost and time-to-first-token on subsequent calls.',
    examTip: 'Place static instructions and schemas at the top of the prompt prefix and dynamic user input at the end.',
  },
  {
    id: 'fc-15',
    sectionId: 'claude-api',
    tracks: ['architect'],
    collectionTitle: 'Best Practices: Agentic Loops, Schemas & Prompt Caching',
    prompt: 'A production pipeline occasionally receives invalid JSON from Claude. What is the preferred architectural fix?',
    answer:
      'Enforce a strict JSON Schema (via Structured Outputs or a strict tool definition) rather than adding another LLM reviewer agent or asking more politely in the prompt.',
    examTip: 'Architect exams consistently reward deterministic schema constraints over extra LLM hops.',
  },
  {
    id: 'fc-16',
    sectionId: 'cloud-providers',
    tracks: ['developer', 'architect'],
    collectionTitle: 'Amazon Bedrock & Google Cloud Vertex AI',
    prompt: 'Why would an enterprise deploy Claude on Amazon Bedrock or Google Cloud Vertex AI instead of the direct API?',
    answer:
      'To keep traffic inside existing cloud VPC/IAM security boundaries, satisfy regional cloud data residency, and consolidate spend under existing AWS or GCP enterprise commits.',
    examTip: 'Native AWS/GCP IAM syntax is out of scope on Claude exams; focus on architectural selection criteria.',
  },
  {
    id: 'fc-17',
    sectionId: 'privacy-legal',
    tracks: ['associate', 'developer', 'architect'],
    collectionTitle: 'Privacy Practices & Consumer vs. Commercial Terms',
    prompt: 'Are prompts sent through the Claude API, Team, or Enterprise plans used to train Anthropic models by default?',
    answer:
      'No. Commercial products (API, Team, Enterprise, Bedrock, Vertex) exclude customer inputs and outputs from model training by default.',
    examTip: 'Consumer plans (Free/Pro/Max/Ultra) are governed by individual user Privacy Settings.',
  },
  {
    id: 'fc-18',
    sectionId: 'safeguards',
    tracks: ['developer', 'architect'],
    collectionTitle: 'Prompt Injection, API Safeguards & Cyber Frameworks',
    prompt: 'How does Anthropic defend browser and Cowork agents against hidden prompt injections on third-party websites?',
    answer:
      'Through dual-layer safety classifiers that screen ingested web/document content and validate proposed actions before execution, combined with permission prompts.',
    examTip: 'Pair platform classifiers with least-privilege OAuth scopes and human approval for destructive writes.',
  },
  {
    id: 'fc-19',
    sectionId: 'claude-education',
    tracks: ['associate'],
    collectionTitle: 'Learning Mode & Academic Pedagogy',
    prompt: 'What is the pedagogical goal of Learning Mode in Claude for Education?',
    answer:
      'To guide students through Socratic reasoning and step-by-step discovery rather than outputting turnkey homework answers.',
    examTip: 'Campus deployments also include institutional privacy protections excluding student data from training.',
  },
  {
    id: 'fc-20',
    sectionId: 'claude-code',
    tracks: ['architect'],
    collectionTitle: 'Subagents, Skills, Hooks & Slash Commands',
    prompt: 'Why should an architect delegate verbose test-suite debugging or large codebase searches to a subagent?',
    answer:
      'Subagents run in isolated context windows so raw stack traces and search grep output do not bloat the main coordinator session.',
    examTip: 'Only the concise distilled finding returns to the parent agent.',
  },
  {
    id: 'fc-21',
    sectionId: 'general-use',
    tracks: ['associate', 'developer', 'architect'],
    collectionTitle: 'Get started with Claude',
    prompt: 'What are the file size limits for Claude Projects vs. standard ephemeral chats, and how does RAG scale Project capacity?',
    answer:
      'Project knowledge files are capped at 30 MB per file (vs. 500 MB per file in standard chats). On paid plans, when Project content nears the 200K base context window, RAG activates automatically—expanding capacity by up to 10x.',
    examTip: 'Use Projects for large persistent corpora, splitting individual files under 30 MB.',
  },
  {
    id: 'fc-22',
    sectionId: 'connectors',
    tracks: ['associate', 'developer', 'architect'],
    collectionTitle: 'General & Granular Tool Permissions',
    prompt: 'What are the three tool permission states for Claude Connectors, and who wins if an admin and user disagree?',
    answer:
      'Always allow (auto-runs), Always ask (formerly Needs approval; pauses for confirmation), and Blocked (disabled). On Team/Enterprise plans, Organization Owner policies override individual user settings.',
    examTip: 'Set read-only lookups to Always allow and mutating writes/deletes to Always ask or Blocked.',
  },
  {
    id: 'fc-23',
    sectionId: 'privacy-legal',
    tracks: ['developer', 'architect'],
    collectionTitle: 'Business Associate Agreements (BAA) & HIPAA',
    prompt: 'Which Claude surfaces are covered vs. excluded by Anthropic’s HIPAA BAA, and what retention rule applies?',
    answer:
      'Covered: Enterprise Chat/Projects, native 1P API, and separately configured local Claude Code/Cowork. Excluded: Free/Pro/Max/Ultra, Team plans, Claude Console UI, cloud-based Cowork, and beta features. Covered models require 30-day retention and generally exclude ZDR.',
    examTip: 'Primary Owners must explicitly accept the BAA under Organization Settings → Data and privacy.',
  },
  {
    id: 'fc-24',
    sectionId: 'privacy-legal',
    tracks: ['associate', 'architect'],
    collectionTitle: 'Data Processing Addendum (DPA) & Certifications',
    prompt: 'How do organizations execute Anthropic’s Data Processing Addendum (DPA) with Standard Contractual Clauses?',
    answer:
      'The DPA (including SCCs) is automatically incorporated into Anthropic’s Commercial Terms of Service when accepting commercial terms for Claude for Work or the API.',
    examTip: 'Unlike the HIPAA BAA, the DPA does not require a separate manual opt-in toggle.',
  },
];
