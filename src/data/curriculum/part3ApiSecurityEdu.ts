import { SupportSection } from '../../types/study';

export const PART_3_SECTIONS: SupportSection[] = [
  {
    id: 'claude-api',
    indexLabel: '09',
    title: 'Claude API and Console',
    description:
      'Developer platform on support.claude.com/en/: Getting Started & Workbench, Orgs & Workspaces, Billing & Rate Limits, and Loops, Schemas & Prompt Caching.',
    supportUrl: 'https://support.claude.com/en/',
    collections: [
      {
        id: 'api-use-console',
        sectionId: 'claude-api',
        title: 'Use the Claude API and Console',
        supportHeader: 'Claude API and Console · Use the Claude API and Console',
        summary:
          'Getting started with API keys, supported regions, Console login, and testing prompts/evaluations inside the Console Workbench.',
        studyMinutes: 6,
        tracks: ['developer', 'architect'],
        articles: [
          {
            title: 'Console Workbench, Prompt Generator & Evals',
            body: 'The Claude Console provides an interactive Workbench for iterating on system prompts, generating evaluation test cases, and inspecting Messages API payloads before deploying code.',
          },
          {
            title: 'API Keys & Supported Regions',
            body: 'Developers authenticate requests via `x-api-key` headers (stored strictly server-side, never in client bundles) from supported geographies.',
          },
        ],
        keyConcepts: [
          'API keys must always remain on backend servers or proxy routes—never exposed in browser JS.',
        ],
        examFocus:
          'Understand Console Workbench evaluation tools and strict separation from claude.ai login.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'api-orgs-workspaces',
        sectionId: 'claude-api',
        title: 'Account & Organization Management',
        supportHeader: 'Claude API and Console · Account & Organizations',
        summary:
          'Creating Console organizations, inviting team developers, configuring RBAC roles, and isolating dev/staging/prod keys inside Workspaces.',
        studyMinutes: 6,
        tracks: ['developer', 'architect'],
        articles: [
          {
            title: 'Workspaces & Role-Based Scoping',
            body: 'Console Workspaces isolate API keys, spend limits, and usage logs across environments (Development, Staging, Production) or business units, preventing a dev script from exhausting production rate limits.',
          },
        ],
        keyConcepts: [
          'Use separate Console Workspaces per environment to enforce isolated spend caps and key rotation.',
        ],
        examFocus:
          'Architect questions test Workspace isolation for multi-environment API key governance.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'api-billing-limits',
        sectionId: 'claude-api',
        title: 'Billing, Cost Reporting & Rate Limits',
        supportHeader: 'Claude API and Console · Billing & Rate Limits',
        summary:
          'Pay-as-you-go token billing, workspace spend caps, usage tier rate limits (RPM, ITPM, OTPM), and handling 429/529 responses.',
        studyMinutes: 7,
        tracks: ['developer', 'architect'],
        articles: [
          {
            title: 'Token Billing & Usage Tiers',
            body: 'API Console billing charges per input, output, cache-write, and cache-read token—completely independent from claude.ai Pro/Max/Team/Enterprise seat fees. Rate limits scale across Usage Tiers (RPM, ITPM, OTPM).',
          },
          {
            title: 'Handling 429 & 529 Errors',
            body: 'Production clients must implement exponential backoff with jitter and honor `retry-after` headers on HTTP 429 (rate limit) or 529 (overloaded) responses.',
          },
        ],
        keyConcepts: [
          'Prompt Caching reduces ITPM pressure and cached token cost simultaneously.',
        ],
        examFocus:
          'Know RPM/ITPM/OTPM rate limit dimensions and backoff/jitter retry patterns.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'api-loops-caching',
        sectionId: 'claude-api',
        title: 'Best Practices: Agentic Loops, Schemas & Prompt Caching',
        supportHeader: 'Claude API and Console · Best Practices & Caching',
        summary:
          'Inspecting `stop_reason`, matching `tool_use` / `tool_result` IDs, enforcing strict JSON Schemas, and placing `cache_control: ephemeral` on static prefixes.',
        studyMinutes: 10,
        tracks: ['developer', 'architect'],
        articles: [
          {
            title: 'Deterministic Agentic Loop Control',
            body: 'Check `response.stop_reason === "tool_use"` to run tools and return `tool_result` blocks; exit cleanly on `"end_turn"`. Never rely on fragile regex over assistant prose.',
          },
          {
            title: 'Strict JSON Schemas & Prompt Caching',
            body: 'Enforce strict JSON Schema definitions instead of chaining extra LLM critic agents for formatting. Place `cache_control: { type: "ephemeral" }` after static system manuals and tool schemas.',
          },
        ],
        codeOrConfig: {
          label: 'Agentic Loop + Ephemeral Prompt Caching',
          snippet: `const system = [{ type: "text", text: POLICY_MANUAL, cache_control: { type: "ephemeral" } }];\nwhile (response.stop_reason === "tool_use") {\n  const calls = response.content.filter((b) => b.type === "tool_use");\n  const results = await executeTools(calls);\n  messages.push({ role: "assistant", content: response.content });\n  messages.push({ role: "user", content: results });\n  response = await anthropic.messages.create({ model, max_tokens: 2048, system, tools, messages });\n}`,
        },
        keyConcepts: [
          'Choose the simplest deterministic fix (strict schema) before adding multi-agent verification loops.',
        ],
        examFocus:
          'Core of Agentic Architecture (27%) and Prompt Engineering (20%) exam domains.',
        officialUrl: 'https://support.claude.com/en/',
      },
    ],
  },
  {
    id: 'claude-education',
    indexLabel: '12',
    title: 'Claude for Education',
    description:
      'Higher education & campus programs on support.claude.com/en/: Campus Governance & Defaults, Learning Mode Pedagogy, and Institutional Data Privacy.',
    supportUrl: 'https://support.claude.com/en/',
    collections: [
      {
        id: 'edu-campus-governance',
        sectionId: 'claude-education',
        title: 'Campus Governance & University Default Settings',
        supportHeader: 'Claude for Education · Campus Governance',
        summary:
          'University Primary Owner management, institutional account ownership, and conservative default toggles (exports, audit logs, feedback disabled unless requested).',
        studyMinutes: 5,
        tracks: ['associate'],
        articles: [
          {
            title: 'University Primary Owner Controls',
            body: 'Under campus partnerships, a university Primary Owner governs workspace policies. Data exports, audit logs, and thumbs feedback are typically disabled by default unless explicitly requested through Anthropic support.',
          },
        ],
        keyConcepts: [
          'Institutional agreements give universities centralized governance over campus workspaces.',
        ],
        examFocus:
          'Know default disabled toggles (feedback, exports) in campus deployments.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'edu-learning-mode',
        sectionId: 'claude-education',
        title: 'Learning Mode & Academic Pedagogy',
        supportHeader: 'Claude for Education · Learning Mode',
        summary:
          'Socratic step-by-step tutoring mode guiding students through problem solving rather than generating turnkey homework answers.',
        studyMinutes: 4,
        tracks: ['associate'],
        articles: [
          {
            title: 'Guided Discovery for Students & Faculty',
            body: 'Learning Mode prompts students with hints, conceptual checks, and structured breakdowns to build genuine mastery.',
          },
        ],
        keyConcepts: [
          'Learning Mode supports Socratic reasoning instead of direct answer dumping.',
        ],
        examFocus:
          'Recognize Learning Mode as the signature pedagogical feature of Claude for Education.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'edu-privacy-terms',
        sectionId: 'claude-education',
        title: 'Claude for Teachers: Data Privacy & Terms',
        supportHeader: 'Claude for Education · Data & Terms',
        summary:
          'Commercial privacy protections excluding student coursework, faculty materials, and university research from model training.',
        studyMinutes: 4,
        tracks: ['associate'],
        articles: [
          {
            title: 'Academic Data Ownership',
            body: 'Institutional Education agreements protect student and researcher prompts under commercial privacy commitments so campus data is not used to train foundation models.',
          },
        ],
        keyConcepts: [
          'Student and faculty work under campus agreements is excluded from training by default.',
        ],
        examFocus:
          'Contrast institutional campus accounts against unverified personal consumer accounts.',
        officialUrl: 'https://support.claude.com/en/',
      },
    ],
  },
  {
    id: 'privacy-legal',
    indexLabel: '13',
    title: 'Privacy and legal',
    description:
      'Data governance on support.claude.com/en/: Privacy Practices & Terms, Automatic DPA & Certifications, HIPAA BAA Coverage & Exclusions, and Zero Data Retention (ZDR).',
    supportUrl: 'https://support.claude.com/en/',
    collections: [
      {
        id: 'legal-privacy-terms',
        sectionId: 'privacy-legal',
        title: 'Privacy Practices & Consumer vs. Commercial Terms',
        supportHeader: 'Privacy and legal · Privacy & Terms of Service',
        summary:
          'Comparing Consumer Terms (Free, Pro, Max, Ultra user privacy settings) against Commercial Terms (API, Team, Enterprise, Bedrock, Vertex training exclusion).',
        studyMinutes: 6,
        tracks: ['associate', 'developer', 'architect'],
        articles: [
          {
            title: 'Training Defaults: Consumer vs. Commercial',
            body: 'Commercial products (Claude API, Team, Enterprise, Amazon Bedrock, Vertex AI) never train models on customer inputs/outputs by default. Consumer tiers are governed by individual user Privacy Settings.',
          },
        ],
        keyConcepts: [
          'Commercial Terms exclude training by default; verify workspace before pasting proprietary IP.',
        ],
        examFocus:
          'Tested across all three tracks: commercial vs. consumer training policy boundaries.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'legal-dpa-compliance',
        sectionId: 'privacy-legal',
        title: 'Data Processing Addendum (DPA) & Certifications',
        supportHeader: 'Privacy and legal · DPA & Certifications',
        summary:
          'Automatic DPA & Standard Contractual Clauses (SCCs) incorporation under Commercial Terms plus SOC 2 Type II / ISO security certifications.',
        studyMinutes: 5,
        tracks: ['associate', 'architect'],
        articles: [
          {
            title: 'Automatic DPA & SCC Incorporation',
            body: 'Anthropic’s DPA (including EU/UK Standard Contractual Clauses) is automatically incorporated into the Commercial Terms of Service when adopting Claude for Work or the Anthropic API.',
          },
        ],
        keyConcepts: [
          'The DPA requires no separate manual toggle once Commercial Terms are accepted.',
        ],
        examFocus:
          'Distinguish automatic DPA incorporation from explicit HIPAA BAA opt-in.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'legal-hipaa-baa',
        sectionId: 'privacy-legal',
        title: 'Business Associate Agreements (BAA) & HIPAA',
        supportHeader: 'Privacy and legal · HIPAA BAA',
        summary:
          'Enterprise Primary Owner activation under Data & privacy, covered vs. explicitly excluded surfaces (Team, Console, cloud Cowork), and mandatory 30-day retention.',
        studyMinutes: 9,
        tracks: ['developer', 'architect'],
        articles: [
          {
            title: 'Primary Owner Opt-In & Covered Surfaces',
            body: 'Standard Enterprise plans do NOT include BAA coverage automatically—the Primary Owner must activate HIPAA compliance and accept the BAA under Organization Settings → Data and privacy. Covers Enterprise Chat/Projects, native 1P API, and separately configured local Claude Code/Cowork.',
          },
          {
            title: 'Explicit BAA Exclusions & 30-Day Retention',
            body: 'Excluded: Free/Pro/Max/Ultra, Team plans, Claude Console UI, cloud-based Cowork, and beta features (Claude in Office/Design/Slides/Docs). BAA-covered models require 30-day retention and generally cannot enable ZDR.',
          },
        ],
        specs: [
          { label: 'Activation', value: 'Primary Owner Opt-In', detail: 'Organization Settings → Data and privacy on Enterprise' },
          { label: 'Excluded Surfaces', value: 'Team / Cloud Cowork', detail: 'Also excludes Consumer plans, Console UI, and beta features' },
          { label: 'Data Retention', value: '30 Days Mandatory', detail: 'BAA-covered models generally cannot combine with ZDR' },
        ],
        keyConcepts: [
          'Only Enterprise Primary Owners can enable HIPAA BAA.',
          'Cloud-based Cowork and Team plans are excluded from BAA coverage.',
        ],
        examFocus:
          'High-yield compliance scenario: spot BAA exclusions (cloud Cowork, Team, Console) and the 30-day vs. ZDR conflict.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'legal-zdr-requests',
        sectionId: 'privacy-legal',
        title: 'Zero Data Retention (ZDR) & Governmental Requests',
        supportHeader: 'Privacy and legal · ZDR & Legal Notices',
        summary:
          'Eligibility and configuration for API Zero Data Retention (no disk persistence post-inference) and handling law enforcement requests.',
        studyMinutes: 5,
        tracks: ['developer', 'architect'],
        articles: [
          {
            title: 'API Zero Data Retention (ZDR)',
            body: 'Approved API organizations can enable ZDR so prompts and completions are processed in memory and not stored on disk after inference (unless combined with non-ZDR features such as HIPAA BAA models).',
          },
        ],
        keyConcepts: [
          'ZDR is an API-level eligibility setting and generally conflicts with 30-day HIPAA BAA retention.',
        ],
        examFocus:
          'Understand when ZDR applies and its incompatibility with standard HIPAA BAA retention.',
        officialUrl: 'https://support.claude.com/en/',
      },
    ],
  },
  {
    id: 'safeguards',
    indexLabel: '14',
    title: 'Safeguards',
    description:
      'Trust & safety architecture on support.claude.com/en/: User Safety & HHH, Usage Policy & Appeals, and Prompt Injection, Minor & Cyber Safeguards.',
    supportUrl: 'https://support.claude.com/en/',
    collections: [
      {
        id: 'safeguards-hhh',
        sectionId: 'safeguards',
        title: 'User Safety, Constitutional AI & Content Moderation',
        supportHeader: 'Safeguards · User Safety Approach',
        summary:
          'How Constitutional AI trains Claude to be Helpful, Honest, and Harmless (HHH) alongside real-time safety classifiers.',
        studyMinutes: 5,
        tracks: ['associate', 'architect'],
        articles: [
          {
            title: 'Constitutional AI & Classifier Screening',
            body: 'Anthropic pairs Constitutional AI alignment during training with runtime safety moderation rather than relying on fragile keyword blocklists alone.',
          },
        ],
        keyConcepts: [
          'Constitutional AI guides model behavior against explicit safety and honesty principles.',
        ],
        examFocus:
          'Understand Anthropic’s defense-in-depth approach combining alignment and runtime classifiers.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'safeguards-policy-appeals',
        sectionId: 'safeguards',
        title: 'Usage Policy, Warnings, Exceptions & Appeals',
        supportHeader: 'Safeguards · Usage Policy & Appeals',
        summary:
          'Acceptable use boundaries, automated policy warnings, requesting defensive/research exceptions, and appealing account restrictions.',
        studyMinutes: 5,
        tracks: ['associate', 'architect'],
        articles: [
          {
            title: 'Enforcement & Appeals Process',
            body: 'Accounts triggering Usage Policy flags receive clear warnings or restrictions with documented appeal channels when legitimate dual-use research or security work is misclassified.',
          },
        ],
        keyConcepts: [
          'Legitimate security defenders can apply through official exception/verification workflows.',
        ],
        examFocus:
          'Know Usage Policy boundaries and official exception/appeal paths.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'safeguards-cyber-injection',
        sectionId: 'safeguards',
        title: 'Prompt Injection, API Safeguards & Cyber Frameworks',
        supportHeader: 'Safeguards · Cyber & Agentic Protections',
        summary:
          'Dual-layer prompt injection defense in Chrome/Cowork, API safeguard tools, Cyber Verification / Cyber Defender programs, and minor/CSAM protections.',
        studyMinutes: 7,
        tracks: ['developer', 'architect'],
        articles: [
          {
            title: 'Dual-Layer Prompt Injection Defenses',
            body: 'When agents browse web pages or process external documents, dual-layer safety classifiers inspect both incoming untrusted content and proposed tool actions prior to execution.',
          },
          {
            title: 'Cyber Safeguards & Minor Protections',
            body: 'Anthropic enforces strict protections against breaking real-world cryptography, CSAM detection/reporting, age assurance for minors, and authorized Cyber Defender programs.',
          },
        ],
        keyConcepts: [
          'Pair platform safety classifiers with least-privilege tool scoping and human `Always ask` confirmation on sensitive writes.',
        ],
        examFocus:
          'Architect exams test defense-in-depth against indirect prompt injections inside external web pages or docs.',
        officialUrl: 'https://support.claude.com/en/',
      },
    ],
  },
  {
    id: 'cloud-providers',
    indexLabel: '15',
    title: 'Amazon Bedrock & Vertex AI',
    description:
      'Hyperscaler deployments on support.claude.com/en/: Amazon Bedrock (AWS IAM, Support, GovCloud) and Google Cloud Vertex AI (GCP IAM, VPC-SC, Regional Endpoints).',
    supportUrl: 'https://support.claude.com/en/',
    collections: [
      {
        id: 'amazon-bedrock',
        sectionId: 'cloud-providers',
        title: 'Amazon Bedrock',
        supportHeader: 'Amazon Bedrock · AWS Deployment & GovCloud',
        summary:
          'Enabling Claude in the AWS Bedrock console, AnthropicBedrock SDKs, routing technical tickets via AWS Support, and FedRAMP High / GovCloud IL4/5.',
        studyMinutes: 6,
        tracks: ['developer', 'architect'],
        articles: [
          {
            title: 'AWS Bedrock Access, Support & Compliance',
            body: 'Customers enable Anthropic models inside the AWS Bedrock console, invoke them via `AnthropicBedrock`, route infrastructure support through AWS Support, and leverage specialized FedRAMP High / DoD IL4/5 GovCloud environments.',
          },
        ],
        specs: [
          { label: 'SDK Client', value: 'AnthropicBedrock', detail: 'Preserves Messages API schema inside AWS PrivateLink/VPC' },
          { label: 'Gov Compliance', value: 'FedRAMP High / IL4-5', detail: 'Supported in AWS GovCloud regions via Bedrock' },
          { label: 'Support Channel', value: 'AWS Support', detail: 'Bedrock deployment tickets route through AWS Support' },
        ],
        keyConcepts: [
          'Bedrock support inquiries route through AWS Support rather than consumer claude.ai channels.',
          'Native AWS IAM JSON syntax is out of scope on Claude certifications.',
        ],
        examFocus:
          'Know AWS Support routing, FedRAMP/GovCloud availability, and VPC/IAM selection criteria.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'vertex-ai',
        sectionId: 'cloud-providers',
        title: 'Google Cloud Vertex AI',
        supportHeader: 'Google Cloud Vertex AI · GCP Deployment',
        summary:
          'Deploying Claude on Google Cloud Vertex AI with AnthropicVertex SDKs, GCP IAM, VPC Service Controls, and regional data-residency endpoints.',
        studyMinutes: 6,
        tracks: ['developer', 'architect'],
        articles: [
          {
            title: 'Vertex AI Regional Endpoints & VPC-SC',
            body: 'Google Cloud organizations use `AnthropicVertex` to invoke Claude inside GCP IAM and VPC Service Controls, pinning traffic to regional endpoints (`us-east5`, `europe-west1`) under unified GCP billing.',
          },
        ],
        specs: [
          { label: 'SDK Client', value: 'AnthropicVertex', detail: 'Routes Messages API requests to GCP regional endpoints' },
          { label: 'Security Boundary', value: 'GCP IAM + VPC-SC', detail: 'Unified GCP billing and geographic data residency' },
        ],
        keyConcepts: [
          'Choose Vertex AI when GCP IAM, VPC-SC, and regional GCP residency are required.',
        ],
        examFocus:
          'Understand Vertex AI regional residency vs. direct 1P Anthropic API trade-offs.',
        officialUrl: 'https://support.claude.com/en/',
      },
    ],
  },
];
