export type LanguageCode =
  | "en"
  | "hi"
  | "bn"
  | "ta"
  | "te"
  | "mr"
  | "kn"
  | "ml"
  | "gu"
  | "pa"
  | "ur";

export type ComplaintStatus =
  | "submitted"
  | "assigned"
  | "inspection"
  | "in_progress"
  | "resolved"
  | "rejected"
  | "escalated";

export type ServiceCategory =
  | "certificates"
  | "utilities"
  | "streets"
  | "welfare"
  | "health"
  | "business"
  | "education"
  | "housing";

export interface CivicService {
  id: string;
  serviceCode: string;
  title: string;
  category: ServiceCategory;
  department: string;
  description: string;
  eligibility: string[];
  documents: string[];
  optionalDocuments: string[];
  fee: string;
  timeline: string;
  onlineChannel: string;
  officeChannel: string;
  escalationContact: string;
  keywords: string[];
  popularity: number;
}

export interface ComplaintTimelineEvent {
  status: ComplaintStatus;
  note: string;
  actor: string;
  date: string;
}

export interface Complaint {
  id: string;
  trackingId: string;
  category: ServiceCategory;
  serviceCode: string;
  title: string;
  description: string;
  cleanDescription: string;
  location: string;
  urgency: "normal" | "high" | "critical";
  department: string;
  status: ComplaintStatus;
  slaHours: number;
  createdAt: string;
  contactMasked: string;
  language: LanguageCode;
  timeline: ComplaintTimelineEvent[];
}

export interface TransparencyMetric {
  label: string;
  value: string;
  detail: string;
  trend: string;
}

export interface DepartmentLoad {
  department: string;
  open: number;
  resolved: number;
  sla: number;
}

export interface AiMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AiResponse {
  answer: string;
  mode: "gemini" | "mock";
  recommendedServiceIds?: string[];
  actions?: string[];
}
