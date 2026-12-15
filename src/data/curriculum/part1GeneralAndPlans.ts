import { SupportSection } from '../../types/study';

export const PART_1_SECTIONS: SupportSection[] = [
  {
    id: 'general-use',
    indexLabel: '01',
    title: 'Claude',
    description:
      'Everyday Claude workflows on web, desktop, and mobile: getting started, accounts, conversations, capabilities, personalization, usage limits, and troubleshooting.',
    supportUrl: 'https://support.claude.com/en/',
    collections: [
      {
        id: 'get-started-claude',
        sectionId: 'general-use',
        title: 'Get started with Claude',
        supportHeader: 'Claude · Get started with Claude',
        summary:
          'Core surfaces (claude.ai, Desktop, iOS/Android), setting up Projects with RAG-expanded knowledge bases, creating interactive Artifacts, and prompting fundamentals.',
        studyMinutes: 10,
        tracks: ['associate', 'developer', 'architect'],
        articles: [
          {
            title: 'Accessing Claude Across Surfaces',
            body: 'Claude operates across claude.ai on the web, native Desktop apps (macOS and Windows), and official iOS/Android mobile apps. All conversations, Projects, and Artifacts stay synchronized under your active workspace.',
            bullets: [
              'Built around Anthropic’s Helpful, Honest, and Harmless (HHH) alignment principles.',
              'Supports direct file analysis (PDFs, CSVs, code files, images) inside both ephemeral chats and persistent Projects.',
            ],
          },
          {
            title: 'Projects, Knowledge Bases & 10x RAG Mode',
            body: 'Projects create self-contained workspaces containing persistent custom instructions, uploaded reference documents, and isolated chat histories shared by you or your team.',
            bullets: [
              'Project uploads are capped at 30 MB per individual file (compared to 500 MB per file in standard ephemeral chats).',
              'No strict numerical cap on file count inside a Project—capacity depends on cumulative extracted text.',
              'On paid plans, when Project knowledge approaches the 200K-token base context window, RAG-powered mode activates automatically—expanding effective Project capacity by up to 10x.',
            ],
          },
          {
            title: 'Interactive Artifacts',
            body: 'When Claude produces substantial, standalone deliverables—such as React components, HTML pages, Mermaid/SVG diagrams, or structured documents—it renders them in a dedicated side panel alongside chat.',
          },
        ],
        specs: [
          { label: 'Base Context Window', value: '200K tokens', detail: 'Roughly 500 pages of text in active context' },
          { label: 'Project File Cap', value: '30 MB / file', detail: 'Persistent knowledge files inside a Claude Project' },
          { label: 'Chat File Cap', value: '500 MB / file', detail: 'Ephemeral attachments uploaded inside a single chat' },
          { label: 'Project RAG Expansion', value: 'Up to 10x', detail: 'Auto-activates on paid plans when nearing context limit' },
        ],
        workflows: [
          'Open Projects in the left sidebar and create a workspace for recurring deliverables.',
          'Add persistent Custom Instructions (role, schema, tone, constraints) once.',
          'Upload reference PDFs, specs, or code files (under 30 MB each) into Project Knowledge.',
          'Start focused sub-chats inside the Project so each thread shares knowledge cleanly.',
        ],
        keyConcepts: [
          'Projects separate persistent background knowledge from single-thread chat history.',
          'Paid plans automatically switch to RAG retrieval when Project knowledge nears the base context window.',
        ],
        examFocus:
          'Exams test choosing a Project (persistent knowledge + 10x RAG on paid plans) over pasting large files repeatedly, and knowing the 30 MB Project cap vs. 500 MB chat cap.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'account-management',
        sectionId: 'general-use',
        title: 'Account management',
        supportHeader: 'Claude · Account management',
        summary:
          'Authentication paths (Google, Apple, email verification, Enterprise SSO), workspace switching between personal and org accounts, and account deletion.',
        studyMinutes: 6,
        tracks: ['associate', 'architect'],
        articles: [
          {
            title: 'Login Methods & Security',
            body: 'Users can sign in to claude.ai using email magic-link verification, Google Sign-In, Apple ID, or organization-enforced Single Sign-On (SSO).',
            bullets: [
              'If your organization enforces domain capture + SSO, clicking Google or Apple login routes into a personal workspace or triggers an auth mismatch.',
            ],
          },
          {
            title: 'Personal vs. Organization Workspaces',
            body: 'A single email identity can belong to a personal workspace alongside one or more Team or Enterprise workspaces. The active workspace governs plan limits and privacy terms.',
          },
        ],
        keyConcepts: [
          'Always verify the active workspace before entering confidential company prompts.',
          'Organization SSO policies override social login once domain capture is enabled.',
        ],
        examFocus:
          'Know that workspace context—not just your browser tab—governs whether consumer or commercial privacy terms apply.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'conversation-management',
        sectionId: 'general-use',
        title: 'Conversation management',
        supportHeader: 'Claude · Conversation management',
        summary:
          'Organizing sidebar chats, pinning/starring active threads, renaming, deleting, exporting chat history, and avoiding context rot.',
        studyMinutes: 6,
        tracks: ['associate', 'architect'],
        articles: [
          {
            title: 'Sidebar Organization, Pinning & Deletion',
            body: 'Claude’s sidebar lets you rename, star/pin, archive, or delete conversations and export account data for offline backup or compliance review.',
          },
          {
            title: 'Preventing Context Rot in Multi-Turn Threads',
            body: 'Because Claude re-reads the entire conversation transcript on every reply, long meandering chats accumulate superseded instructions and early mistakes ("context rot"). Starting a fresh thread with a brief summary restores peak accuracy.',
          },
        ],
        keyConcepts: [
          'Fresh threads with explicit handoff summaries outperform 80-turn threads for both accuracy and token budget.',
        ],
        examFocus:
          'Architect & Associate exams test identifying when to start a fresh thread (topic switch, stale mistakes, context bloat) rather than patching an overlong conversation.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'features-capabilities',
        sectionId: 'general-use',
        title: 'Features and capabilities',
        supportHeader: 'Claude · Features and capabilities',
        summary:
          'Selecting across Claude model tiers, configuring manual vs. adaptive Extended Thinking (budget_tokens), Web Search / Research mode, and multimodal vision.',
        studyMinutes: 9,
        tracks: ['associate', 'developer', 'architect'],
        articles: [
          {
            title: 'Model Selection Trade-offs',
            body: 'Opus handles deepest reasoning and complex architecture; Sonnet balances coding quality and production speed; Haiku delivers sub-second throughput for high-volume classification and extraction.',
          },
          {
            title: 'Extended Thinking (Manual & Adaptive Budgets)',
            body: 'Extended Thinking allocates internal reasoning tokens before producing the final answer, boosting accuracy on math, debugging, and multi-constraint logic. Thinking tokens count toward output token usage and latency.',
          },
        ],
        specs: [
          { label: 'Opus Tier', value: 'Max Reasoning', detail: 'Complex architecture, deep debugging, nuanced synthesis' },
          { label: 'Sonnet Tier', value: 'Balanced Prod', detail: 'Default workhorse for code, agents, and enterprise workflows' },
          { label: 'Haiku Tier', value: 'High Speed', detail: 'Low-latency classification, routing, and extraction' },
        ],
        keyConcepts: [
          'Match model tier and Extended Thinking budget to genuine task complexity.',
        ],
        examFocus:
          'Exams penalize using Opus + massive `budget_tokens` for simple high-throughput tasks; pick Haiku + strict JSON schemas for fast classification.',
        codeOrConfig: {
          label: 'API Extended Thinking Configuration',
          snippet: `thinking: {\n  type: "enabled",\n  budget_tokens: 4096\n}`,
        },
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'personalization-settings',
        sectionId: 'general-use',
        title: 'Personalization and settings',
        supportHeader: 'Claude · Personalization and settings',
        summary:
          'Custom communication styles, profile preferences, memory controls, language settings, and workspace feature toggles.',
        studyMinutes: 5,
        tracks: ['associate'],
        articles: [
          {
            title: 'Profile Preferences & Custom Styles',
            body: 'Profile preferences store recurring context across chats, while Styles tailor tone and verbosity (Concise, Explanatory, Formal, or custom).',
          },
          {
            title: 'Memory & Feature Controls',
            body: 'Users can review, edit, or disable memory and experimental capabilities in Settings, subject to Team/Enterprise admin overrides.',
          },
        ],
        keyConcepts: [
          'Profile Preferences apply globally; Project Instructions apply per Project; API System Prompts govern programmatic calls.',
        ],
        examFocus:
          'Distinguish personal global preferences from Project-scoped instructions and org-enforced admin policies.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'usage-limits',
        sectionId: 'general-use',
        title: 'Usage and limits',
        supportHeader: 'Claude · Usage and limits',
        summary:
          'How 5-hour rolling session windows and weekly envelopes work, why context re-reads multiply token burn, and how agentic tools consume capacity.',
        studyMinutes: 8,
        tracks: ['associate', 'developer', 'architect'],
        articles: [
          {
            title: 'Rolling 5-Hour & Plan Capacity Mechanics',
            body: 'Paid plans meter usage dynamically across rolling time windows (such as 5-hour session resets) based on total tokens processed—not fixed message counts.',
          },
          {
            title: 'Why Long Chats Exhaust Limits Faster',
            body: 'On turn 15 of a chat with a 50-page PDF attached, Claude re-ingests the entire PDF plus turns 1–14. Agentic runs (Claude Code, Cowork, Chrome) also issue multiple tool turns per prompt.',
          },
        ],
        keyConcepts: [
          'Session limits track cumulative tokens processed across rolling windows, not raw message count.',
        ],
        examFocus:
          'Expect scenario questions diagnosing sudden 5-hour limit exhaustion caused by long multi-turn threads with heavy attachments.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'troubleshooting',
        sectionId: 'general-use',
        title: 'Troubleshooting',
        supportHeader: 'Claude · Troubleshooting',
        summary:
          'Resolving context length errors, SSO login loops, scanned PDF extraction failures, and browser extension connectivity issues.',
        studyMinutes: 6,
        tracks: ['associate', 'developer'],
        articles: [
          {
            title: 'Context Overflow & File Parsing Errors',
            body: 'Project uploads above 30 MB are rejected; split large documents or extract text from scanned image-only PDFs for clean ingestion.',
          },
          {
            title: 'Authentication & Browser Extension Issues',
            body: 'SSO login loops typically stem from blocked third-party cookies or clicking Google/Apple login instead of corporate SSO.',
          },
        ],
        keyConcepts: [
          'Split oversized Project files (<30 MB) and verify corporate SSO vs. social login paths.',
        ],
        examFocus:
          'Know first-line remediation for file upload caps, scanned PDFs, and SSO workspace mismatches.',
        officialUrl: 'https://support.claude.com/en/',
      },
    ],
  },
  {
    id: 'plans-billing',
    indexLabel: '02',
    title: 'Pro, Max, and Ultra plans',
    description:
      'Individual consumer subscriptions on support.claude.com/en/: General billing rules, Pro plan, Max plan, and Ultra plan capabilities & limits.',
    supportUrl: 'https://support.claude.com/en/',
    collections: [
      {
        id: 'plans-general',
        sectionId: 'plans-billing',
        title: 'General (Individual Plans & Billing)',
        supportHeader: 'Pro, Max, and Ultra plans · General',
        summary:
          'Core rules across all individual paid subscriptions: payment methods, Apple/Google Play billing channels, currency/taxes, and strict separation from Claude API Console billing.',
        studyMinutes: 6,
        tracks: ['associate'],
        articles: [
          {
            title: 'Web Billing vs. Apple & Google App Stores',
            body: 'Subscriptions purchased via claude.ai are managed in web Settings → Billing, whereas subscriptions started in the iOS App Store or Google Play Store must be upgraded, downgraded, or canceled directly through Apple or Google.',
          },
          {
            title: 'Separation from Claude API Console',
            body: 'Consumer subscriptions (Pro, Max, Ultra) cover interactive surfaces (claude.ai, Desktop, Mobile, Claude Code, Cowork, Chrome) and never grant free pay-as-you-go API tokens in the Claude Console.',
          },
        ],
        specs: [
          { label: 'Web Subscriptions', value: 'claude.ai Billing', detail: 'Managed directly inside web Settings → Billing' },
          { label: 'Mobile Store Plans', value: 'Apple / Google', detail: 'Cancel or modify only via App Store or Google Play' },
          { label: 'API Console Billing', value: 'Separate Account', detail: 'Pay-as-you-go token billing; not included in Pro/Max/Ultra' },
        ],
        keyConcepts: [
          'Consumer subscriptions and API Console token billing are completely separate systems.',
          'App Store / Google Play purchases follow store-specific cancellation and refund policies.',
        ],
        examFocus:
          'Associate exams test knowing where to cancel an iOS-billed Pro subscription (Apple Settings) and why a Max/Ultra plan does not fund production API calls.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'pro-plan',
        sectionId: 'plans-billing',
        title: 'Pro plan',
        supportHeader: 'Pro, Max, and Ultra plans · Pro plan',
        summary:
          'Standard individual paid tier unlocking significantly higher usage than Free, Projects with 10x RAG, Extended Thinking, Connectors, Claude in Chrome, and starter Claude Code.',
        studyMinutes: 5,
        tracks: ['associate'],
        articles: [
          {
            title: 'What the Pro Plan Includes',
            body: 'Claude Pro is designed for everyday individual productivity—expanding 5-hour session usage beyond the Free tier and enabling Projects with RAG retrieval, priority access to flagship models, Extended Thinking, Connectors, Claude in Chrome, and starter Claude Code / Cowork usage.',
          },
          {
            title: 'Managing & Upgrading from Pro',
            body: 'Users hitting rolling 5-hour caps during heavy coding or long-document workflows can upgrade directly from Pro to Max or Ultra with prorated billing on web.',
          },
        ],
        keyConcepts: [
          'Pro unlocks paid-only surfaces including Projects 10x RAG, Claude in Chrome, Cowork, and starter Claude Code.',
        ],
        examFocus:
          'Know which features require at least a paid Pro plan (Claude in Chrome, Cowork, Claude Code, 10x Project RAG) versus Free.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'max-plan',
        sectionId: 'plans-billing',
        title: 'Max plan',
        supportHeader: 'Pro, Max, and Ultra plans · Max plan',
        summary:
          'High-capacity individual tier (such as 5x and 20x Pro usage multipliers) engineered for daily heavy Claude Code, Cowork background tasks, and extended deep reasoning.',
        studyMinutes: 6,
        tracks: ['associate', 'developer'],
        articles: [
          {
            title: 'What is the Max Plan?',
            body: 'Claude Max provides substantially larger 5-hour and weekly usage multipliers compared to Pro, built specifically for engineers and power users running continuous Claude Code sessions, large repository refactors, and Cowork tasks.',
          },
          {
            title: 'Signing Up & Switching Usage Multipliers',
            body: 'Subscribers can enroll via claude.ai/upgrade and choose between Max capacity tiers depending on daily terminal and browser agent volume.',
          },
        ],
        keyConcepts: [
          'Max scales rolling usage limits dramatically for heavy Claude Code and Cowork users without moving to Team/Enterprise.',
        ],
        examFocus:
          'Recognize Max as the solo power-user tier when an individual developer repeatedly hits Pro 5-hour limits in Claude Code.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'ultra-plan',
        sectionId: 'plans-billing',
        title: 'Ultra plan',
        supportHeader: 'Pro, Max, and Ultra plans · Ultra plan',
        summary:
          'Maximum individual usage envelope and priority compute tier for intensive multi-agent research, continuous Claude Code, and heavy multimodal workflows.',
        studyMinutes: 4,
        tracks: ['associate'],
        articles: [
          {
            title: 'Ultra Tier Scope & Priority Access',
            body: 'Claude Ultra delivers the highest individual usage allocation, maximum priority during peak load, and expansive allowances for parallel Cowork, Chrome, and Claude Code agent runs.',
          },
        ],
        keyConcepts: [
          'Even at Ultra, individual consumer plans remain separate from Team/Enterprise governance (SSO/SCIM) and API Console token billing.',
        ],
        examFocus:
          'Remember that Ultra does NOT include enterprise SSO/SCIM or HIPAA BAA coverage—those require Claude Enterprise.',
        officialUrl: 'https://support.claude.com/en/',
      },
    ],
  },
  {
    id: 'team-enterprise',
    indexLabel: '03',
    title: 'Team and Enterprise plans',
    description:
      'Organizational workspaces on support.claude.com/en/: Plan overviews, Get started, Billing, Admin management, Analytics & usage, Capabilities, and Security & compliance.',
    supportUrl: 'https://support.claude.com/en/',
    collections: [
      {
        id: 'te-plan-overviews',
        sectionId: 'team-enterprise',
        title: 'Plan overviews (Team vs. Enterprise)',
        supportHeader: 'Team and Enterprise plans · Plan overviews',
        summary:
          'Comparing Team (self-serve collaborative workspaces) against Enterprise (SSO/SCIM, audit logs, custom retention, HIPAA BAA, and high context limits).',
        studyMinutes: 6,
        tracks: ['associate', 'architect'],
        articles: [
          {
            title: 'What is the Team Plan?',
            body: 'Team is a self-serve workspace for small-to-midsize groups offering shared Projects, centralized billing, higher usage limits than Pro, and Standard vs. Premium seats.',
          },
          {
            title: 'What is the Enterprise Plan?',
            body: 'Enterprise adds SAML/OIDC SSO, SCIM directory sync, domain capture, compliance audit logs, custom data retention policies, and optional HIPAA BAA activation.',
          },
        ],
        specs: [
          { label: 'Team Plan', value: 'Self-Serve Org', detail: 'Shared Projects, central billing, Standard & Premium seats' },
          { label: 'Enterprise Plan', value: 'Full Governance', detail: 'Adds SSO, SCIM, audit logs, custom retention, HIPAA BAA' },
        ],
        keyConcepts: [
          'Both Team and Enterprise exclude workspace data from model training by default.',
          'Enterprise is required for SSO, SCIM, audit logs, and HIPAA BAAs.',
        ],
        examFocus:
          'Architect questions test choosing Enterprise over Team whenever SSO, SCIM deprovisioning, audit logs, or HIPAA BAAs are required.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'te-get-started',
        sectionId: 'team-enterprise',
        title: 'Get started (Team & Enterprise Setup)',
        supportHeader: 'Team and Enterprise plans · Get started',
        summary:
          'Creating an organization workspace, inviting initial members, assigning seat tiers, and migrating individual users safely.',
        studyMinutes: 5,
        tracks: ['associate', 'architect'],
        articles: [
          {
            title: 'Creating Workspaces & Inviting Members',
            body: 'Primary Owners initialize the organization workspace, invite colleagues by email or SSO/SCIM, and assign Standard seats (chat/Projects/Connectors) or Premium seats (with Claude Code capacity).',
          },
        ],
        keyConcepts: [
          'Workspaces isolate corporate chats and Projects from members’ personal consumer accounts.',
        ],
        examFocus:
          'Know how Standard vs. Premium seats are allocated during onboarding.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'te-billing',
        sectionId: 'team-enterprise',
        title: 'Billing (Seat Calculation & Invoicing)',
        supportHeader: 'Team and Enterprise plans · Billing',
        summary:
          'How Team plan bills are calculated with prorated mid-cycle seat additions, Standard vs. Premium pricing, and Enterprise annual invoicing.',
        studyMinutes: 5,
        tracks: ['associate'],
        articles: [
          {
            title: 'How Team Plan Bills Are Calculated',
            body: 'Team workspaces bill per seat (monthly or annual). Adding seats mid-cycle generates prorated charges; removing seats frees licenses at the next renewal boundary.',
          },
          {
            title: 'Enterprise Invoicing & Seat Commitments',
            body: 'Enterprise organizations operate on annual contract commitments with invoicing, volume seat tiers, and separate API Console agreements if programmatic API usage is also required.',
          },
        ],
        keyConcepts: [
          'Team & Enterprise workspace billing remains separate from pay-as-you-go API Console token billing.',
        ],
        examFocus:
          'Understand mid-cycle prorated seat billing and Standard vs. Premium seat differentiation.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'te-admin-management',
        sectionId: 'team-enterprise',
        title: 'Admin management',
        supportHeader: 'Team and Enterprise plans · Admin management',
        summary:
          'Primary Owner vs. Admin vs. Member roles, transferring ownership, managing pending invites, and enforcing org-wide tool policies.',
        studyMinutes: 6,
        tracks: ['architect'],
        articles: [
          {
            title: 'Role Hierarchy & Ownership Controls',
            body: 'The Primary Owner holds ultimate authority over billing, legal terms (such as HIPAA BAA acceptance), and ownership transfers. Admins manage day-to-day users, seat assignments, and Connector/extension toggles.',
          },
        ],
        keyConcepts: [
          'Certain high-sensitivity compliance actions (like accepting a HIPAA BAA) are restricted exclusively to the Primary Owner.',
        ],
        examFocus:
          'Know the distinction between Primary Owner responsibilities and delegated Admin controls.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'te-analytics-usage',
        sectionId: 'team-enterprise',
        title: 'Analytics and usage',
        supportHeader: 'Team and Enterprise plans · Analytics and usage',
        summary:
          'Monitoring active users, seat utilization, Project/Connector adoption, and Claude Code engineering telemetry across the organization.',
        studyMinutes: 5,
        tracks: ['architect'],
        articles: [
          {
            title: 'Organization Usage & Seat Utilization Metrics',
            body: 'Admins track active vs. idle seats, Claude Code usage patterns, and workspace adoption trends to right-size Standard vs. Premium seat allocations.',
          },
        ],
        keyConcepts: [
          'Usage analytics help admins reclaim unused Premium seats and identify teams needing enablement.',
        ],
        examFocus:
          'Identify analytics dashboards as the mechanism for optimizing Standard/Premium seat allocation.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'te-capabilities',
        sectionId: 'team-enterprise',
        title: 'Capabilities (Org Feature Controls)',
        supportHeader: 'Team and Enterprise plans · Capabilities',
        summary:
          'Central switches for shared Projects, organization Connector allowlists, Claude Cowork cloud execution, and Claude in Chrome governance.',
        studyMinutes: 6,
        tracks: ['associate', 'architect'],
        articles: [
          {
            title: 'Enabling & Restricting Agentic Surfaces',
            body: 'Admins decide whether organization members can access cloud-based Cowork, install the Claude in Chrome extension, or connect third-party MCP Connectors.',
          },
        ],
        keyConcepts: [
          'Org-level capability toggles take precedence over individual member settings.',
        ],
        examFocus:
          'Architect scenarios test disabling unapproved Connectors or cloud Cowork centrally to meet corporate security policy.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'te-security-compliance',
        sectionId: 'team-enterprise',
        title: 'Security and compliance',
        supportHeader: 'Team and Enterprise plans · Security and compliance',
        summary:
          'Enterprise audit logs, custom data retention windows, SOC 2 / ISO posture, and HIPAA compliance configuration.',
        studyMinutes: 6,
        tracks: ['architect'],
        articles: [
          {
            title: 'Audit Logs & Custom Data Retention',
            body: 'Enterprise organizations export tamper-evident audit logs of authentication, seat changes, and admin actions, and configure custom conversation retention policies.',
          },
        ],
        keyConcepts: [
          'Audit logs and custom retention windows are Enterprise-only governance capabilities.',
        ],
        examFocus:
          'Match audit logging and custom retention requirements strictly to Claude Enterprise.',
        officialUrl: 'https://support.claude.com/en/',
      },
    ],
  },
  {
    id: 'identity-management',
    indexLabel: '04',
    title: 'Identity management (SSO, JIT, SCIM)',
    description:
      'Enterprise identity lifecycle on support.claude.com/en/: SSO & Domain Verification, Just-in-Time (JIT) provisioning, and SCIM directory sync.',
    supportUrl: 'https://support.claude.com/en/',
    collections: [
      {
        id: 'id-sso-domain',
        sectionId: 'identity-management',
        title: 'Single Sign-On (SSO) & Domain Verification',
        supportHeader: 'Identity management (SSO, JIT, SCIM) · SSO & Domain Verification',
        summary:
          'Connecting SAML 2.0 / OIDC Identity Providers (Okta, Microsoft Entra ID, Google Workspace) and enforcing corporate domain capture.',
        studyMinutes: 6,
        tracks: ['architect'],
        articles: [
          {
            title: 'Domain Verification & Enforced SSO',
            body: 'Admins prove domain ownership via DNS TXT records, configure SAML 2.0 metadata, and capture corporate email logins so employees authenticate exclusively via the corporate Identity Provider.',
          },
        ],
        keyConcepts: [
          'Domain capture prevents employees from creating shadow personal accounts using corporate email addresses.',
        ],
        examFocus:
          'Test SAML SSO + domain capture prerequisites before enabling JIT or SCIM.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'id-jit',
        sectionId: 'identity-management',
        title: 'Just-in-Time (JIT) Provisioning',
        supportHeader: 'Identity management (SSO, JIT, SCIM) · JIT Provisioning',
        summary:
          'Automatically creating user accounts and assigning default seats on first successful SSO authentication.',
        studyMinutes: 5,
        tracks: ['architect'],
        articles: [
          {
            title: 'How JIT Onboarding Works—and Its Limits',
            body: 'JIT provisioning creates a Claude Enterprise account automatically when an authorized employee logs in via SSO for the first time, eliminating manual invites. However, JIT never runs on offboarding.',
          },
        ],
        keyConcepts: [
          'JIT handles first-login onboarding only; it cannot revoke seats when an employee is deactivated in the IdP.',
        ],
        examFocus:
          'Classic trap: do not pick JIT when the requirement asks for automated offboarding or group-based role sync.',
        officialUrl: 'https://support.claude.com/en/',
      },
      {
        id: 'id-scim',
        sectionId: 'identity-management',
        title: 'SCIM Directory Sync & Offboarding',
        supportHeader: 'Identity management (SSO, JIT, SCIM) · SCIM',
        summary:
          'Automated user lifecycle synchronization (SCIM 2.0) for group-based seat provisioning and instant deprovisioning upon termination.',
        studyMinutes: 6,
        tracks: ['architect'],
        articles: [
          {
            title: 'Continuous Lifecycle Management via SCIM',
            body: 'Integrating a SCIM bearer token with Okta or Entra ID continuously syncs IdP group memberships (e.g., assigning Premium seats to Engineering groups) and immediately revokes Claude access when an employee leaves.',
          },
        ],
        workflows: [
          'Verify domain and enable SAML SSO first.',
          'Generate SCIM endpoint URL and bearer token in Enterprise Identity settings.',
          'Map Okta/Entra groups to Standard vs. Premium seats and enable deprovisioning push.',
        ],
        keyConcepts: [
          'SCIM is required for automated offboarding revocation and continuous IdP group synchronization.',
        ],
        examFocus:
          'Guaranteed Architect exam question: instant access revocation upon IdP termination requires SCIM.',
        officialUrl: 'https://support.claude.com/en/',
      },
    ],
  },
];
