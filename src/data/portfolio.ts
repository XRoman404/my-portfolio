import type { CaseStudy } from "@/types/portfolio";

export const caseStudies: CaseStudy[] = [
  {
    slug: "enterprise-api-auth-review",
    title: "Enterprise API Authentication Review",
    category: "Web AppSec",
    severity: "High",
    scope: "Authorized Lab",
    date: "2026-02-14",
    summary:
      "Assessed authorization boundaries across a multi-tenant API using defensive lab fixtures and repeatable test cases.",
    tools: ["Burp Suite", "Nuclei", "Python"],
    executiveSummary:
      "A controlled assessment identified inconsistent object authorization in an isolated API environment. The review confirmed that role and tenant context were not enforced uniformly across all documented endpoints.",
    attackSurface: [
      "REST API endpoints",
      "JWT and session validation",
      "Tenant and role boundaries",
      "Administrative workflows",
    ],
    methodology: [
      "Mapped endpoints and authentication flows",
      "Compared role expectations with observed authorization",
      "Validated findings using benign lab accounts",
      "Documented reproducible evidence and remediation",
    ],
    findings: [
      "Tenant-scoped resources accepted cross-tenant object identifiers",
      "Sensitive administrative metadata appeared in a standard-user response",
      "Server-side allowlists were inconsistent across equivalent routes",
    ],
    remediation: [
      "Enforce authorization checks at the service and data-access layers",
      "Reject cross-tenant references with a normalized error response",
      "Add negative authorization tests for every protected resource",
    ],
  },
  {
    slug: "hybrid-network-perimeter",
    title: "Hybrid Network Perimeter Assessment",
    category: "Network & Infra",
    severity: "Medium",
    scope: "Internal Audit",
    date: "2026-01-28",
    summary:
      "Mapped segmentation and exposed services in a synthetic hybrid-network lab to reduce attack paths.",
    tools: ["Nmap", "Wireshark", "OpenVAS"],
    executiveSummary:
      "The assessment evaluated segmentation, service exposure, and legacy protocol usage in a representative internal network. Findings were limited to the authorized lab range and prioritized for defensible remediation.",
    attackSurface: [
      "Perimeter gateway",
      "VPN and remote access",
      "Internal segmentation zones",
      "Legacy service hosts",
    ],
    methodology: [
      "Reviewed asset inventory and network boundaries",
      "Validated service exposure from each trust zone",
      "Correlated configuration with observed telemetry",
      "Ranked findings by reachability and business impact",
    ],
    findings: [
      "Management interfaces were reachable from a broader segment than intended",
      "A legacy protocol remained enabled without compensating controls",
      "Several stale rules bypassed the documented egress policy",
    ],
    remediation: [
      "Restrict administrative access to a dedicated management zone",
      "Retire legacy protocols or isolate them behind approved gateways",
      "Review and remove rules that lack a current owner",
    ],
  },
  {
    slug: "identity-detection-tuning",
    title: "Identity Threat Detection Tuning",
    category: "SOC / Blue Team",
    severity: "High",
    scope: "Authorized Lab",
    date: "2025-12-09",
    summary:
      "Built and validated identity-focused detections for anomalous sign-in and account-enumeration activity.",
    tools: ["Microsoft Sentinel", "KQL", "Sysmon"],
    executiveSummary:
      "This lab exercise improved identity telemetry coverage and reduced noisy detections. Controlled sign-in and enumeration simulations were used to validate detection quality and escalation context.",
    attackSurface: [
      "Identity sign-in telemetry",
      "Endpoint authentication logs",
      "Privileged account activity",
      "Account enumeration patterns",
    ],
    methodology: [
      "Defined high-value identity behaviors",
      "Correlated identity and endpoint telemetry",
      "Ran controlled benign simulation scenarios",
      "Measured false-positive risk and analyst context",
    ],
    findings: [
      "Sign-in anomalies lacked endpoint and device context",
      "Enumeration activity was split across disconnected alert rules",
      "Alert thresholds generated avoidable noise for travel patterns",
    ],
    remediation: [
      "Correlate identity events with device and network context",
      "Add account and host baselines to detection logic",
      "Document escalation steps and evidence requirements",
    ],
  },
  {
    slug: "security-lab-automation",
    title: "Security Lab Evidence Automation",
    category: "Tooling",
    severity: "Low",
    scope: "HTB Pro Lab",
    date: "2025-11-17",
    summary:
      "Automated evidence collection and report scaffolding for repeatable, audit-friendly authorized lab assessments.",
    tools: ["TypeScript", "Python", "Docker"],
    executiveSummary:
      "A small automation toolkit standardized how authorized lab evidence was captured, normalized, and reviewed. The implementation emphasized reproducibility, privacy, and manual verification.",
    attackSurface: [
      "Assessment evidence files",
      "Lab export formats",
      "Report generation",
      "Tool configuration",
    ],
    methodology: [
      "Defined a minimal evidence schema",
      "Automated collection from local lab outputs",
      "Reviewed all generated findings manually",
      "Excluded sensitive values and live targets",
    ],
    findings: [
      "Manual evidence handling created inconsistent timestamps",
      "Report drafts omitted key scope and methodology fields",
      "Lab exports lacked a clear provenance trail",
    ],
    remediation: [
      "Use typed schemas for findings and evidence metadata",
      "Generate report sections from reviewed source data",
      "Keep deterministic artifacts and preserve the original evidence",
    ],
  },
];
