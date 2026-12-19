export type CaseStudyCategory =
  | "Web AppSec"
  | "Network & Infra"
  | "SOC / Blue Team"
  | "Tooling";

export type Severity = "Critical" | "High" | "Medium" | "Low";

export interface CaseStudy {
  slug: string;
  title: string;
  category: CaseStudyCategory;
  severity: Severity;
  scope: "Authorized Lab" | "HTB Pro Lab" | "Internal Audit";
  date: string;
  summary: string;
  tools: string[];
  executiveSummary: string;
  attackSurface: string[];
  methodology: string[];
  findings: string[];
  remediation: string[];
}
