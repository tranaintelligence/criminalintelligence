import { API_URL } from "@/lib/trana-backend";
import { authFetch } from "@/lib/trana-auth";

export type PortalCase = { cnr: string; formatted_cnr: string; case_type: string; case_number: string; court_name: string; court_room?: string | null; judge?: string | null; petitioner: string; respondent: string; current_stage?: string | null; next_hearing_date?: string | null; hearing_purpose?: string | null; case_status: string; last_order_date?: string | null; last_order_summary?: string | null; engagement_id?: string; advocate_email?: string; advocate_name?: string };
export type PortalDocument = { id: string; engagement_id: string; case_cnr: string; filename: string; content_type: string; size: number; direction: "client_upload" | "advocate_share" | "request"; status: string; note: string; created_at: string; updated_at: string };
export type PortalMessage = { id: string; engagement_id: string; case_cnr?: string | null; sender_email: string; body: string; read: boolean; created_at: string };
export type PortalAppointment = { id: string; engagement_id: string; case_cnr?: string | null; requested_by_email: string; scheduled_at?: string | null; mode: string; status: string; note: string; created_at: string };
export type PortalOverview = { cases: PortalCase[]; updates: Array<{ id: string; case_cnr: string; body: string; created_at: string }>; documents: PortalDocument[]; messages: PortalMessage[]; appointments: PortalAppointment[]; payments_available: false; billing_message: string };
export type PortalEngagement = { id: string; advocate_email: string; client_email: string; client_name: string; status: string; created_at: string; cases: PortalCase[] };
export type PortalActivity = { documents: PortalDocument[]; messages: PortalMessage[]; appointments: PortalAppointment[] };

async function call<T>(credential: string, path: string, init?: RequestInit): Promise<T> {
  const response = await authFetch(`${API_URL}${path}`, credential, init);
  const body = await response.json().catch(() => null);
  if (!response.ok) throw new Error(body?.detail || "The client portal request could not be completed.");
  return body as T;
}
const json = (method: string, body?: unknown): RequestInit => ({ method, ...(body === undefined ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }) });
export const getPortalOverview = (token: string) => call<PortalOverview>(token, "/api/client-portal/overview");
export const acceptPortalInvite = (token: string, invite: string) => call(token, "/api/client-portal/invites/accept", json("POST", { token: invite }));
export const getPortalClients = (token: string) => call<PortalEngagement[]>(token, "/api/client-portal/advocate/clients");
export const getPortalAdvocateCases = (token: string) => call<PortalCase[]>(token, "/api/client-portal/advocate/cases");
export const getPortalActivity = (token: string, id: string) => call<PortalActivity>(token, `/api/client-portal/advocate/${encodeURIComponent(id)}/activity`);
export const createPortalInvite = (token: string, payload: { client_email: string; client_name: string; case_cnr: string }) => call<{ ok: boolean; token: string; expires_at: string }>(token, "/api/client-portal/advocate/invites", json("POST", payload));
export const sharePortalCase = (token: string, engagementId: string, cnr: string) => call(token, `/api/client-portal/advocate/${encodeURIComponent(engagementId)}/cases/${encodeURIComponent(cnr)}/share`, json("POST"));
export const revokePortalAccess = (token: string, id: string) => call(token, `/api/client-portal/advocate/${encodeURIComponent(id)}/revoke`, json("POST"));
export const postPortalUpdate = (token: string, case_cnr: string, body: string) => call(token, "/api/client-portal/advocate/updates", json("POST", { case_cnr, body }));
export const requestPortalDocument = (token: string, id: string, payload: { case_cnr: string; title: string; note?: string }) => call(token, `/api/client-portal/advocate/${encodeURIComponent(id)}/documents/request`, json("POST", payload));
export const sharePortalDocument = (token: string, id: string, payload: { case_cnr: string; source_document_id: string }) => call(token, `/api/client-portal/advocate/${encodeURIComponent(id)}/documents/share`, json("POST", payload));
export const sendPortalMessage = (token: string, engagement_id: string, body: string, case_cnr?: string) => call(token, "/api/client-portal/messages", json("POST", { engagement_id, body, case_cnr }));
export const markPortalMessagesRead = (token: string, engagement_id: string) => call(token, "/api/client-portal/messages/read", json("POST", { engagement_id }));
export const requestPortalAppointment = (token: string, payload: { engagement_id: string; case_cnr?: string; note?: string; scheduled_at?: string; mode: "Online" | "Phone" | "In person" }) => call(token, "/api/client-portal/appointments", json("POST", payload));
export const updatePortalAppointment = (token: string, id: string, payload: Record<string, unknown>) => call(token, `/api/client-portal/appointments/${encodeURIComponent(id)}`, json("PATCH", payload));
export const decidePortalDocument = (token: string, id: string, status: "accepted" | "requires_resubmission", note: string) => call(token, `/api/client-portal/advocate/documents/${encodeURIComponent(id)}/decision`, json("POST", { status, note }));
export async function uploadPortalDocument(token: string, engagementId: string, cnr: string, file: File) {
  const data = new FormData(); data.append("file", file);
  const response = await authFetch(`${API_URL}/api/client-portal/documents/${encodeURIComponent(engagementId)}/${encodeURIComponent(cnr)}/upload`, token, { method: "POST", body: data });
  const body = await response.json().catch(() => null);
  if (!response.ok) throw new Error(body?.detail || "Document upload failed.");
  return body as PortalDocument;
}
export async function downloadPortalDocument(token: string, id: string) {
  const response = await authFetch(`${API_URL}/api/client-portal/documents/${encodeURIComponent(id)}/download`, token);
  if (!response.ok) throw new Error("This file is unavailable or is not shared with your account.");
  return response.blob();
}
