import { API_URL } from "@/lib/trana-backend";
import { authFetch } from "@/lib/trana-auth";

export type ChamberRole = "Senior Advocate" | "Associate Advocate" | "Junior Advocate" | "Intern" | "Administrative Staff";
export type ChamberMember = { id: string; email: string; full_name: string; designation: string; role: ChamberRole; status: "invited" | "active" | "inactive"; created_at: string };
export type ChamberCase = {
  case_owner_email: string; cnr: string; formatted_cnr: string; title: string;
  petitioner: string | null; respondent: string | null; court_name: string | null;
  case_type: string; case_number: string; case_status: string; current_stage: string | null;
  next_hearing_date: string | null; hearing_purpose: string | null; last_order_date: string | null;
  last_order_summary: string | null; source: string | null; assigned_to?: string | null;
};
export type ChamberTask = {
  id: string; title: string; description: string; case_owner_email: string | null; case_cnr: string | null;
  category: string; assignee_email: string; priority: "Low" | "Normal" | "High" | "Urgent";
  status: "Pending" | "In Progress" | "Under Review" | "Completed"; due_at: string | null;
  created_by_email: string; created_at: string; updated_at: string; case_label: string;
};
export type IntelligenceDocument = {
  id: string; case_owner_email: string; case_cnr: string; logical_key: string; version: number;
  category: string; filename: string; content_type: string; size: number; sha256: string;
  extracted_characters: number; has_extracted_text: boolean; uploaded_by_email: string;
  created_at: string; latest_review: null | { status: string; comments: string; reviewer_email: string; assigned_to_email?: string | null; created_at: string };
};
export type IntelligenceNote = { id: string; note_type: string; title: string; content: string; document_id: string | null; created_by_email: string; created_at: string };
export type IntelligenceReport = { id: string; created_at: string; created_by_email: string; source_document_ids: string[]; analysis: Record<string, unknown> };
export type CaseIntelligence = { case: ChamberCase; documents: IntelligenceDocument[]; reports: IntelligenceReport[]; notes: IntelligenceNote[] };

async function request<T>(path: string, credential: string, init?: RequestInit): Promise<T> {
  const response = await authFetch(`${API_URL}${path}`, credential, init);
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const detail = payload?.detail;
    throw new Error(typeof detail === "string" ? detail : detail?.message || "The workspace request could not be completed.");
  }
  return payload as T;
}

const json = (method: string, body?: unknown): RequestInit => ({
  method,
  ...(body === undefined ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
});

export const getChamber = (credential: string) => request<{ id: string; name: string; owner_email: string; role: ChamberRole; member_status: string }>("/api/lawyer-workspace/chamber", credential);
export const getChamberMembers = (credential: string) => request<ChamberMember[]>("/api/lawyer-workspace/members", credential);
export const inviteChamberMember = (credential: string, input: { email: string; full_name: string; designation: string; role: ChamberRole }) => request<{ ok: boolean; email: string; role: ChamberRole; token: string; expires_at: string; delivery: "copy_link" }>("/api/lawyer-workspace/invites", credential, json("POST", input));
export const acceptChamberInvite = (credential: string, token: string) => request<{ ok: boolean; chamber_id: string; role: ChamberRole }>("/api/lawyer-workspace/invites/accept", credential, json("POST", { token }));
export const updateChamberMember = (credential: string, memberId: string, input: Partial<Pick<ChamberMember, "role" | "designation" | "status">>) => request<{ ok: boolean }>(`/api/lawyer-workspace/members/${encodeURIComponent(memberId)}`, credential, json("PATCH", input));
export const getChamberCases = (credential: string) => request<ChamberCase[]>("/api/lawyer-workspace/cases", credential);
export const getCaseAllocations = (credential: string) => request<Array<{ id: string; case_owner_email: string; case_cnr: string; assignee_email: string; progress: string; created_at: string }>>("/api/lawyer-workspace/allocations", credential);
export const allocateChamberCase = (credential: string, input: { case_owner_email: string; case_cnr: string; assignee_email: string }) => request<{ ok: boolean }>("/api/lawyer-workspace/allocations", credential, json("POST", input));
export const getChamberActivity = (credential: string) => request<Array<{ id: string; actor_email: string; event_type: string; summary: string; created_at: string }>>("/api/lawyer-workspace/activity", credential);

export async function getChamberTasks(credential: string, filters: { case_cnr?: string; case_owner_email?: string; assignee_email?: string; priority?: string; status?: string } = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => { if (value) params.set(key, value); });
  return request<ChamberTask[]>(`/api/lawyer-workspace/tasks${params.size ? `?${params}` : ""}`, credential);
}
export const createChamberTask = (credential: string, input: Omit<ChamberTask, "id" | "status" | "created_by_email" | "created_at" | "updated_at" | "case_label">) => request<ChamberTask>("/api/lawyer-workspace/tasks", credential, json("POST", input));
export const updateChamberTask = (credential: string, id: string, input: Partial<Pick<ChamberTask, "title" | "description" | "assignee_email" | "due_at" | "category" | "priority" | "status">>) => request<ChamberTask>(`/api/lawyer-workspace/tasks/${encodeURIComponent(id)}`, credential, json("PATCH", input));

const casePath = (ownerEmail: string, cnr: string) => `/api/lawyer-workspace/intelligence/cases/${encodeURIComponent(ownerEmail)}/${encodeURIComponent(cnr)}`;
export const getCaseIntelligence = (credential: string, ownerEmail: string, cnr: string) => request<CaseIntelligence>(casePath(ownerEmail, cnr), credential);
export const getCaseChronology = (credential: string, ownerEmail: string, cnr: string) => request<{ events: Array<{ date_text: string; description: string; source_document_id: string; source_document: string; verification: string }>; date_notice: string }>(`${casePath(ownerEmail, cnr)}/chronology`, credential);
export const analyzeCaseIntelligence = (credential: string, ownerEmail: string, cnr: string, documentIds: string[]) => request<IntelligenceReport & { review_notice: string }>(`${casePath(ownerEmail, cnr)}/analyze`, credential, json("POST", { document_ids: documentIds }));
export const createCaseIntelligenceNote = (credential: string, ownerEmail: string, cnr: string, input: { note_type: string; title: string; content: string; document_id?: string | undefined }) => request<IntelligenceNote>(`${casePath(ownerEmail, cnr)}/notes`, credential, json("POST", input));
export const deleteCaseIntelligenceNote = (credential: string, id: string) => request<{ ok: boolean }>(`/api/lawyer-workspace/intelligence/notes/${encodeURIComponent(id)}`, credential, { method: "DELETE" });

export async function uploadCaseIntelligenceDocument(credential: string, ownerEmail: string, cnr: string, file: File, category: string, logicalKey?: string) {
  const body = new FormData();
  body.append("file", file);
  const params = new URLSearchParams({ category });
  if (logicalKey) params.set("logical_key", logicalKey);
  const response = await authFetch(`${API_URL}${casePath(ownerEmail, cnr)}/documents?${params}`, credential, { method: "POST", body });
  const payload = await response.json().catch(() => null);
  if (!response.ok) throw new Error(payload?.detail || "The case document could not be uploaded.");
  return payload as IntelligenceDocument;
}

export async function createDocumentReview(credential: string, documentId: string, input: { status: "pending" | "approved" | "requires_changes"; comments: string; assigned_to_email?: string | undefined }) {
  return request(`/api/lawyer-workspace/intelligence/documents/${encodeURIComponent(documentId)}/reviews`, credential, json("POST", input));
}

export async function downloadCaseIntelligenceDocument(credential: string, documentId: string): Promise<Blob> {
  const response = await authFetch(`${API_URL}/api/lawyer-workspace/intelligence/documents/${encodeURIComponent(documentId)}/download`, credential);
  if (!response.ok) throw new Error("The source document could not be opened.");
  return response.blob();
}
export const deleteCaseIntelligenceDocument = (credential: string, documentId: string) => request<{ ok: boolean }>(`/api/lawyer-workspace/intelligence/documents/${encodeURIComponent(documentId)}`, credential, { method: "DELETE" });

