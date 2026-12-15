import { SupportSectionId } from '../types/study';

interface ArchitectureDiagramProps {
  sectionId: SupportSectionId;
}

export function ArchitectureDiagram({ sectionId }: ArchitectureDiagramProps) {
  if (sectionId === 'claude-api' || sectionId === 'cloud-providers') {
    return (
      <div className="rounded-xl border border-[#E4E7EC] bg-[#F9FAFB] p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-medium text-[#344054]">
            Architecture Reference · Messages API Agentic Loop
          </span>
          <span className="text-xs font-mono text-[#475467]">stop_reason Flow</span>
        </div>
        <svg
          viewBox="0 0 640 120"
          className="w-full h-auto"
          role="img"
          aria-label="Messages API agentic loop checking stop_reason tool_use versus end_turn"
        >
          <rect x="8" y="28" width="132" height="58" rx="8" fill="#FFFFFF" stroke="#D0D5DD" />
          <text x="74" y="53" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101828">
            1. Messages API
          </text>
          <text x="74" y="71" textAnchor="middle" fontSize="10" fill="#475467">
            Prompt + Tools
          </text>

          <path d="M140 57 H176" stroke="#254EDB" strokeWidth="1.75" />
          <polygon points="176,52 186,57 176,62" fill="#254EDB" />

          <rect x="188" y="28" width="146" height="58" rx="8" fill="#FFFFFF" stroke="#254EDB" />
          <text x="261" y="53" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101828">
            2. Inspect stop_reason
          </text>
          <text x="261" y="71" textAnchor="middle" fontSize="10" fill="#254EDB">
            tool_use vs end_turn
          </text>

          <path d="M334 57 H372" stroke="#254EDB" strokeWidth="1.75" />
          <polygon points="372,52 382,57 372,62" fill="#254EDB" />

          <rect x="384" y="28" width="124" height="58" rx="8" fill="#FFFFFF" stroke="#D0D5DD" />
          <text x="446" y="53" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101828">
            3. Execute Tool
          </text>
          <text x="446" y="71" textAnchor="middle" fontSize="10" fill="#475467">
            Return tool_result
          </text>

          <path
            d="M446 28 V12 H74 V22"
            fill="none"
            stroke="#667085"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <polygon points="69,20 74,28 79,20" fill="#667085" />
          <text x="260" y="9" textAnchor="middle" fontSize="10" fill="#475467">
            Loop while stop_reason === "tool_use"
          </text>

          <path d="M508 57 H532" stroke="#059669" strokeWidth="1.75" />
          <polygon points="532,52 542,57 532,62" fill="#059669" />

          <rect x="544" y="28" width="88" height="58" rx="8" fill="#ECFDF3" stroke="#059669" />
          <text x="588" y="53" textAnchor="middle" fontSize="12" fontWeight="600" fill="#065F46">
            4. Final
          </text>
          <text x="588" y="71" textAnchor="middle" fontSize="10" fill="#047857">
            end_turn
          </text>
        </svg>
      </div>
    );
  }

  if (
    sectionId === 'claude-cowork' ||
    sectionId === 'claude-code' ||
    sectionId === 'claude-desktop' ||
    sectionId === 'claude-mobile' ||
    sectionId === 'connectors' ||
    sectionId === 'claude-chrome'
  ) {
    return (
      <div className="rounded-xl border border-[#E4E7EC] bg-[#F9FAFB] p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-medium text-[#344054]">
            Architecture Reference · MCP & Agent Surfaces
          </span>
          <span className="text-xs font-mono text-[#475467]">Stdio vs OAuth</span>
        </div>
        <svg
          viewBox="0 0 640 112"
          className="w-full h-auto"
          role="img"
          aria-label="MCP connector boundary separating local stdio Desktop/Code from cloud OAuth Connectors and Chrome"
        >
          <rect x="10" y="20" width="184" height="72" rx="8" fill="#FFFFFF" stroke="#D0D5DD" />
          <text x="102" y="46" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101828">
            Local Workstation
          </text>
          <text x="102" y="64" textAnchor="middle" fontSize="10" fill="#475467">
            Claude Code + Desktop
          </text>
          <text x="102" y="80" textAnchor="middle" fontSize="10" fill="#254EDB">
            Local stdio MCP + CLAUDE.md
          </text>

          <rect x="224" y="20" width="190" height="72" rx="8" fill="#FFFFFF" stroke="#254EDB" />
          <text x="319" y="46" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101828">
            Cloud Agent Surfaces
          </text>
          <text x="319" y="64" textAnchor="middle" fontSize="10" fill="#475467">
            Cowork + Claude in Chrome
          </text>
          <text x="319" y="80" textAnchor="middle" fontSize="10" fill="#254EDB">
            Safety Classifiers + Egress
          </text>

          <rect x="444" y="20" width="186" height="72" rx="8" fill="#FFFFFF" stroke="#D0D5DD" />
          <text x="537" y="46" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101828">
            External Connectors
          </text>
          <text x="537" y="64" textAnchor="middle" fontSize="10" fill="#475467">
            Slack · Drive · GitHub
          </text>
          <text x="537" y="80" textAnchor="middle" fontSize="10" fill="#059669">
            Per-User OAuth Scopes
          </text>
        </svg>
      </div>
    );
  }

  if (
    sectionId === 'plans-billing' ||
    sectionId === 'team-enterprise' ||
    sectionId === 'identity-management'
  ) {
    return (
      <div className="rounded-xl border border-[#E4E7EC] bg-[#F9FAFB] p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-medium text-[#344054]">
            Governance Reference · Identity Lifecycle
          </span>
          <span className="text-xs font-mono text-[#475467]">SSO + JIT vs SCIM</span>
        </div>
        <svg
          viewBox="0 0 640 104"
          className="w-full h-auto"
          role="img"
          aria-label="Enterprise identity flow showing SSO authentication, JIT first-login provisioning, and SCIM offboarding"
        >
          <rect x="10" y="18" width="185" height="68" rx="8" fill="#FFFFFF" stroke="#D0D5DD" />
          <text x="102" y="44" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101828">
            SSO + Domain Capture
          </text>
          <text x="102" y="64" textAnchor="middle" fontSize="10" fill="#475467">
            SAML / OIDC Corporate Login
          </text>

          <path d="M195 52 H222" stroke="#254EDB" strokeWidth="1.75" />
          <polygon points="222,47 230,52 222,57" fill="#254EDB" />

          <rect x="232" y="18" width="180" height="68" rx="8" fill="#FFFFFF" stroke="#D0D5DD" />
          <text x="322" y="44" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101828">
            JIT Provisioning
          </text>
          <text x="322" y="64" textAnchor="middle" fontSize="10" fill="#475467">
            Seat created on 1st login
          </text>

          <path d="M412 52 H438" stroke="#254EDB" strokeWidth="1.75" />
          <polygon points="438,47 446,52 438,57" fill="#254EDB" />

          <rect x="448" y="18" width="182" height="68" rx="8" fill="#FFFFFF" stroke="#254EDB" />
          <text x="539" y="44" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101828">
            SCIM Directory Sync
          </text>
          <text x="539" y="64" textAnchor="middle" fontSize="10" fill="#254EDB">
            Auto-revokes on offboarding
          </text>
        </svg>
      </div>
    );
  }

  if (
    sectionId === 'claude-education' ||
    sectionId === 'privacy-legal' ||
    sectionId === 'safeguards'
  ) {
    return (
      <div className="rounded-xl border border-[#E4E7EC] bg-[#F9FAFB] p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-medium text-[#344054]">
            Trust Reference · Defense-in-Depth Safeguards
          </span>
          <span className="text-xs font-mono text-[#475467]">Prompt Injection Gate</span>
        </div>
        <svg
          viewBox="0 0 640 104"
          className="w-full h-auto"
          role="img"
          aria-label="Dual-layer safety classifier protecting untrusted web content before tool execution"
        >
          <rect x="10" y="18" width="185" height="68" rx="8" fill="#FFFFFF" stroke="#D0D5DD" />
          <text x="102" y="44" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101828">
            1. External Content
          </text>
          <text x="102" y="64" textAnchor="middle" fontSize="10" fill="#475467">
            Web pages, PDFs, Emails
          </text>

          <path d="M195 52 H222" stroke="#D97706" strokeWidth="1.75" />
          <polygon points="222,47 230,52 222,57" fill="#D97706" />

          <rect x="232" y="18" width="188" height="68" rx="8" fill="#FFFBEB" stroke="#D97706" />
          <text x="326" y="44" textAnchor="middle" fontSize="12" fontWeight="600" fill="#92400E">
            2. Dual Safety Classifiers
          </text>
          <text x="326" y="64" textAnchor="middle" fontSize="10" fill="#B45309">
            Screen input + action risk
          </text>

          <path d="M420 52 H446" stroke="#059669" strokeWidth="1.75" />
          <polygon points="446,47 454,52 446,57" fill="#059669" />

          <rect x="456" y="18" width="174" height="68" rx="8" fill="#ECFDF3" stroke="#059669" />
          <text x="543" y="44" textAnchor="middle" fontSize="12" fontWeight="600" fill="#065F46">
            3. Scoped Action
          </text>
          <text x="543" y="64" textAnchor="middle" fontSize="10" fill="#047857">
            Least-privilege + Approval
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#E4E7EC] bg-[#F9FAFB] p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-medium text-[#344054]">
          Context Reference · Token & Session Budget
        </span>
        <span className="text-xs font-mono text-[#475467]">5-Hour Rolling Window</span>
      </div>
      <svg
        viewBox="0 0 640 104"
        className="w-full h-auto"
        role="img"
        aria-label="Project persistent instructions combined with concise chat turns to protect context quality and 5-hour session limits"
      >
        <rect x="10" y="18" width="185" height="68" rx="8" fill="#FFFFFF" stroke="#D0D5DD" />
        <text x="102" y="44" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101828">
          Project Workspace
        </text>
        <text x="102" y="64" textAnchor="middle" fontSize="10" fill="#475467">
          Shared files + Instructions
        </text>

        <path d="M195 52 H222" stroke="#254EDB" strokeWidth="1.75" />
        <polygon points="222,47 230,52 222,57" fill="#254EDB" />

        <rect x="232" y="18" width="188" height="68" rx="8" fill="#FFFFFF" stroke="#254EDB" />
        <text x="326" y="44" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101828">
          Focused Chat Thread
        </text>
        <text x="326" y="64" textAnchor="middle" fontSize="10" fill="#254EDB">
          Low re-read token burn
        </text>

        <path d="M420 52 H446" stroke="#059669" strokeWidth="1.75" />
        <polygon points="446,47 454,52 446,57" fill="#059669" />

        <rect x="456" y="18" width="174" height="68" rx="8" fill="#ECFDF3" stroke="#059669" />
        <text x="543" y="44" textAnchor="middle" fontSize="12" fontWeight="600" fill="#065F46">
          Clean Output
        </text>
        <text x="543" y="64" textAnchor="middle" fontSize="10" fill="#047857">
          Zero context rot
        </text>
      </svg>
    </div>
  );
}
