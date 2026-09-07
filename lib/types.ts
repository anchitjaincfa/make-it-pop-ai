export type ID = string;
export type ISODate = string;

export type ProjectStage =
  | "intake"
  | "synthesis"
  | "routes"
  | "brief"
  | "review"
  | "approved";

export type EvidenceKind =
  | "stakeholder-quote"
  | "customer-signal"
  | "business-context"
  | "constraint"
  | "reference";

export type Confidence = "low" | "medium" | "high";
export type RouteStatus = "draft" | "shortlisted" | "selected" | "declined";
export type CommentStatus = "open" | "resolved";
export type ApprovalStatus = "pending" | "approved" | "changes-requested";
export type Severity = "note" | "warning" | "blocker";

export interface Person {
  id: ID;
  name: string;
  role: string;
  initials: string;
  color: string;
}

export interface Evidence {
  id: ID;
  kind: EvidenceKind;
  source: string;
  capturedAt: ISODate;
  quote: string;
  interpretation: string;
  tags: string[];
  confidence: Confidence;
}

export interface Conflict {
  id: ID;
  label: string;
  left: {
    claim: string;
    evidenceIds: ID[];
  };
  right: {
    claim: string;
    evidenceIds: ID[];
  };
  resolution: string;
  resolvedBy?: ID;
  status: "unresolved" | "resolved";
}

export interface PointOfView {
  audience: string;
  humanTruth: string;
  brandBelief: string;
  opportunity: string;
  strategicChoice: string;
  proof: string[];
  avoid: string[];
}

export interface CreativeRoute {
  id: ID;
  name: string;
  thesis: string;
  provocation: string;
  visualWorld: string;
  verbalWorld: string;
  heroLine: string;
  sampleApplications: string[];
  evidenceIds: ID[];
  risks: string[];
  status: RouteStatus;
}

export interface BriefSection {
  id: ID;
  title: string;
  body: string;
  evidenceIds?: ID[];
  locked: boolean;
}

export interface CreativeBrief {
  title: string;
  version: number;
  updatedAt: ISODate;
  ownerId: ID;
  selectedRouteId: ID;
  sections: BriefSection[];
  mandatories: string[];
  deliverables: string[];
  measures: string[];
}

export interface ReviewComment {
  id: ID;
  authorId: ID;
  createdAt: ISODate;
  body: string;
  status: CommentStatus;
  target: {
    type: "evidence" | "conflict" | "route" | "brief-section";
    id: ID;
  };
  replies?: Array<{
    id: ID;
    authorId: ID;
    createdAt: ISODate;
    body: string;
  }>;
}

export interface Approval {
  id: ID;
  personId: ID;
  status: ApprovalStatus;
  updatedAt: ISODate;
  note?: string;
}

export interface Critique {
  id: ID;
  createdAt: ISODate;
  severity: Severity;
  lens: "strategy" | "distinctiveness" | "evidence" | "feasibility" | "clarity";
  title: string;
  observation: string;
  recommendation: string;
  targetRouteId?: ID;
  targetBriefSectionId?: ID;
}

export interface CreativeProject {
  id: ID;
  slug: string;
  name: string;
  client: string;
  stage: ProjectStage;
  dueDate: ISODate;
  summary: string;
  team: Person[];
  evidence: Evidence[];
  conflicts: Conflict[];
  pointOfView: PointOfView;
  routes: CreativeRoute[];
  brief: CreativeBrief;
  comments: ReviewComment[];
  approvals: Approval[];
  critiques: Critique[];
}
