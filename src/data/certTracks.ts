import { CertificationTrack } from '../types/study';

export const CERT_TRACKS: CertificationTrack[] = [
  {
    id: 'architect',
    code: 'CCAR-F / CCAR-P',
    title: 'Claude Certified Architect',
    audience: 'Solutions Architects, Staff Engineers, Technical Leads',
    format: '60 scenario-based questions (Pearson VUE OnVUE / Test Center)',
    passingScore: '720 / 1000',
    duration: '120 minutes',
    validity: '12 months',
    overview:
      'Validates enterprise-grade architecture across multi-agent orchestration, Claude Code CI/CD workflows, strict JSON structured outputs, MCP tool design, and context reliability.',
    domains: [
      {
        id: 'arch-agentic',
        title: 'Agentic Architecture & Orchestration',
        weightPercent: 27,
        summary:
          'Coordinator/subagent delegation, stop_reason loop control, isolated state outputs, and choosing deterministic workflows over over-engineered multi-agent loops.',
        mappedSectionIds: ['claude-api', 'claude-cowork', 'cloud-providers'],
        keySkills: [
          'Inspect stop_reason === "tool_use" vs. "end_turn" cleanly',
          'Isolate noisy search/test subagents from primary coordinator context',
          'Prefer simplest deterministic workflow before adding multi-agent hops',
        ],
      },
      {
        id: 'arch-claude-code',
        title: 'Claude Code Configuration & Workflows',
        weightPercent: 20,
        summary:
          'CLAUDE.md hierarchy precedence, .claude/settings.json allow/deny guardrails, headless CI execution, and custom slash workflows.',
        mappedSectionIds: ['claude-code', 'team-enterprise'],
        keySkills: [
          'Layer global, repo-root, and directory-level CLAUDE.md instructions',
          'Configure safe bash/file allow and deny permission rules',
          'Run headless CI checks with claude -p and JSON output formatting',
        ],
      },
      {
        id: 'arch-prompting',
        title: 'Prompt Engineering & Structured Output',
        weightPercent: 20,
        summary:
          'Enforcing strict JSON Schemas, reducing hallucinations with grounded context, system prompt contracts, and Extended Thinking budgets.',
        mappedSectionIds: ['general-use', 'claude-api'],
        keySkills: [
          'Force valid JSON via strict tool schemas instead of fragile prompt pleading',
          'Tune Extended Thinking budget_tokens only where multi-step reasoning adds lift',
          'Re-ground long prompts with explicit delimiters and verifiable citations',
        ],
      },
      {
        id: 'arch-mcp',
        title: 'Tool Design & MCP Integration',
        weightPercent: 18,
        summary:
          'Model Context Protocol client-server boundaries, unambiguous tool descriptions, OAuth Connector scopes, and actionable tool error feedback.',
        mappedSectionIds: ['connectors', 'claude-desktop', 'safeguards'],
        keySkills: [
          'Distinguish local stdio MCP (Desktop/Code) vs. cloud OAuth Connectors',
          'Write non-overlapping tool names and rich parameter descriptions',
          'Return structured recoverable errors inside tool_result payloads',
        ],
      },
      {
        id: 'arch-context',
        title: 'Context Management & Reliability',
        weightPercent: 15,
        summary:
          'Mitigating context rot, managing 5-hour rolling and token limits, Prompt Caching, SSO/SCIM governance, and prompt injection defenses.',
        mappedSectionIds: ['general-use', 'identity-management', 'privacy-legal'],
        keySkills: [
          'Apply ephemeral Prompt Caching on stable system instructions and schemas',
          'Prevent context overflow with fresh session handoffs and compaction',
          'Enforce SCIM deprovisioning and dual-layer safety classifiers',
        ],
      },
    ],
  },
  {
    id: 'developer',
    code: 'CCDV-F / CCDV-P',
    title: 'Claude Certified Developer',
    audience: 'Software Engineers, AI Application Builders, Full-Stack Developers',
    format: 'Proctored multiple-choice & code-scenario exam',
    passingScore: '720 / 1000',
    duration: '120 minutes',
    validity: '12 months',
    overview:
      'Focuses on building reliable applications with the Messages API, tool use, streaming, Claude Code CLI productivity, MCP server authoring, and Bedrock/Vertex SDK wrappers.',
    domains: [
      {
        id: 'dev-api',
        title: 'Messages API, Tool Use & Streaming',
        weightPercent: 35,
        summary:
          'Building multi-turn tool-use loops, handling rate limits, prompt caching, and choosing Opus/Sonnet/Haiku per latency and cost target.',
        mappedSectionIds: ['claude-api', 'cloud-providers', 'general-use'],
        keySkills: [
          'Implement tool_use / tool_result roundtrips without orphan tool IDs',
          'Enable Prompt Caching for long static system instructions',
          'Route lightweight classification to Haiku and complex code to Sonnet/Opus',
        ],
      },
      {
        id: 'dev-code',
        title: 'Claude Code & Local MCP Workflows',
        weightPercent: 30,
        summary:
          'Daily engineering velocity in Claude Code, writing CLAUDE.md files, configuring Desktop/Code MCP servers, and headless scripting.',
        mappedSectionIds: ['claude-code', 'claude-desktop', 'connectors'],
        keySkills: [
          'Author concise CLAUDE.md test and lint instructions',
          'Configure claude_desktop_config.json or project MCP configs safely',
          'Pipe structured diffs and test logs through headless CLI scripts',
        ],
      },
      {
        id: 'dev-prompting',
        title: 'Structured Outputs & Reliability',
        weightPercent: 20,
        summary:
          'Deterministic JSON extraction, Extended Thinking parameters, and retry/backoff patterns.',
        mappedSectionIds: ['general-use', 'claude-api'],
        keySkills: [
          'Validate model output with strict JSON schemas',
          'Handle 429 rate-limit and 529 overloaded responses gracefully',
          'Avoid context bloat across multi-file coding sessions',
        ],
      },
      {
        id: 'dev-security',
        title: 'Privacy, API Keys & Safe Execution',
        weightPercent: 15,
        summary:
          'Keeping API keys server-side, commercial data privacy guarantees, and defending tool pipelines from prompt injection.',
        mappedSectionIds: ['privacy-legal', 'safeguards', 'claude-api'],
        keySkills: [
          'Confirm API traffic is excluded from model training by default',
          'Sanitize untrusted web/document content before tool invocation',
          'Scope workspace API keys by environment (dev vs. prod)',
        ],
      },
    ],
  },
  {
    id: 'associate',
    code: 'CCAO-F',
    title: 'Claude Certified Associate',
    audience: 'Product Managers, Analysts, Educators, Cross-Functional Teams',
    format: 'Foundational scenario & conceptual exam',
    passingScore: '700 / 1000',
    duration: '90 minutes',
    validity: '12 months',
    overview:
      'Covers practical mastery of claude.ai, Projects, Artifacts, Cowork, Claude in Chrome permission modes, plan tiers, usage limits, and safe enterprise usage.',
    domains: [
      {
        id: 'assoc-core',
        title: 'Projects, Artifacts & Prompting',
        weightPercent: 35,
        summary:
          'Structuring reusable Projects, iterating on Artifacts, and choosing clean conversation hygiene.',
        mappedSectionIds: ['general-use'],
        keySkills: [
          'Store shared briefs and custom instructions inside Projects',
          'Generate and iterate on standalone Artifacts alongside chat',
          'Start fresh threads when switching tasks to preserve accuracy and limits',
        ],
      },
      {
        id: 'assoc-agentic',
        title: 'Connectors, Cowork & Chrome Safety',
        weightPercent: 30,
        summary:
          'Connecting Slack/Drive/GitHub safely, delegating cloud tasks to Cowork, and operating Claude in Chrome permission modes.',
        mappedSectionIds: ['connectors', 'claude-cowork', 'claude-chrome'],
        keySkills: [
          'Distinguish Manual, Auto (classifier-screened), and Skip in Chrome',
          'Use OAuth Connectors respecting per-user permissions',
          'Delegate multi-step file workflows to unified Cowork sessions',
        ],
      },
      {
        id: 'assoc-plans',
        title: 'Plans, Usage Limits & Workspaces',
        weightPercent: 20,
        summary:
          'Understanding 5-hour rolling limits, consumer vs. Team/Enterprise seats, and billing channels.',
        mappedSectionIds: ['plans-billing', 'team-enterprise', 'claude-mobile'],
        keySkills: [
          'Explain why long threads + large files exhaust 5-hour limits faster',
          'Separate personal Pro/Max/Ultra billing from org Team/Enterprise seats',
          'Keep company confidential data inside Enterprise/Team workspaces',
        ],
      },
      {
        id: 'assoc-trust',
        title: 'Privacy, Education & Safeguards',
        weightPercent: 15,
        summary:
          'Training opt-out rules, Claude for Education governance, and recognizing prompt injection risks.',
        mappedSectionIds: ['privacy-legal', 'claude-education', 'safeguards'],
        keySkills: [
          'Verify commercial vs. consumer data training defaults',
          'Recognize suspicious instructions hidden inside external web pages',
          'Apply Learning Mode for guided academic understanding',
        ],
      },
    ],
  },
];

export const RETAKE_POLICY = [
  { attempt: '1st Retry', wait: '14 days' },
  { attempt: '2nd Retry', wait: '30 days' },
  { attempt: '3rd Retry', wait: '90 days' },
  { attempt: 'Annual Cap', wait: '4 attempts / 12 months' },
];
