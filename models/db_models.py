from sqlalchemy import Boolean, CheckConstraint, Column, DateTime, Float, ForeignKey, ForeignKeyConstraint, Index, Integer, String, Text, UniqueConstraint, LargeBinary
from sqlalchemy.dialects.postgresql import UUID as PG_UUID
from datetime import datetime
import uuid
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    google_id = Column(String, unique=True, index=True, nullable=True)
    email = Column(String, unique=True, index=True, nullable=False)
    name = Column(String, nullable=True)
    picture = Column(String, nullable=True)
    password_hash = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class AuthSession(Base):
    """Hashed, revocable TRANA sessions issued after Google sign-in."""

    __tablename__ = "auth_sessions"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    user_email = Column(String, index=True, nullable=False)
    token_hash = Column(String(64), unique=True, index=True, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    last_seen_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    expires_at = Column(DateTime, nullable=False, index=True)
    revoked_at = Column(DateTime, nullable=True)

class AllowedIP(Base):
    __tablename__ = 'allowed_ips'

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    ip_address = Column(String, unique=True, index=True, nullable=False)
    description = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class ChatSession(Base):
    __tablename__ = "chat_sessions"

    id = Column(String, primary_key=True, index=True)
    user_email = Column(String, index=True, nullable=False)
    title = Column(String, nullable=False)
    deleted_by_user = Column(Boolean, default=False, nullable=False, server_default="false")
    deleted_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class ChatMessage(Base):
    __tablename__ = "chat_messages"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    session_id = Column(String, index=True, nullable=False)
    role = Column(String, nullable=False) # 'user' or 'assistant'
    content = Column(String, nullable=False)
    structured_content = Column(String, nullable=True) # JSON string
    sources = Column(String, nullable=True) # JSON string
    model_used = Column(String, nullable=True)
    processing_time_seconds = Column(Float, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class ChatAttachment(Base):
    """User supplied document retained with its owning chat (database-backed)."""

    __tablename__ = "chat_attachments"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    chat_id = Column(String, ForeignKey("chat_sessions.id", ondelete="CASCADE"), nullable=False, index=True)
    filename = Column(String(255), nullable=False)
    content_type = Column(String(100), nullable=False)
    size = Column(Integer, nullable=False)
    content = Column(LargeBinary, nullable=False)
    extracted_text = Column(Text, nullable=False, default="")
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)


class GeminiAPIKey(Base):
    """Encrypted Gemini credentials managed by the admin console."""

    __tablename__ = "gemini_api_keys"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    label = Column(String(120), nullable=False)
    encrypted_key = Column(Text, nullable=False)
    fingerprint = Column(String(64), unique=True, index=True, nullable=False)
    masked_key = Column(String(32), nullable=False)
    is_active = Column(Boolean, nullable=False, default=True, index=True)
    rotation_order = Column(Integer, nullable=False, default=0, index=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    last_used_at = Column(DateTime, nullable=True)
    last_error_status = Column(String(32), nullable=True)
    last_error_at = Column(DateTime, nullable=True)


class GeminiAPIKeyUsage(Base):
    """Per-key/model counters in minute and IST-calendar-day buckets."""

    __tablename__ = "gemini_api_key_usage"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    api_key_id = Column(String, ForeignKey("gemini_api_keys.id"), nullable=False, index=True)
    model = Column(String(160), nullable=False, index=True)
    bucket_type = Column(String(16), nullable=False)
    bucket_start = Column(DateTime, nullable=False)
    total_requests = Column(Integer, nullable=False, default=0)
    successful_requests = Column(Integer, nullable=False, default=0)
    failed_requests = Column(Integer, nullable=False, default=0)
    quota_failures = Column(Integer, nullable=False, default=0)

    __table_args__ = (
        UniqueConstraint(
            "api_key_id",
            "model",
            "bucket_type",
            "bucket_start",
            name="uq_gemini_key_usage_bucket",
        ),
        Index("ix_gemini_key_usage_lookup", "api_key_id", "model", "bucket_type", "bucket_start"),
    )


class ProviderAPIKey(Base):
    """Encrypted credentials for any model provider.

    This is an additive replacement for ``GeminiAPIKey``.  The legacy table is
    intentionally retained so old deployments and mixed-version processes can
    continue to read existing Gemini credentials during rollout.
    """

    __tablename__ = "provider_api_keys"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    provider = Column(String(64), nullable=False, index=True)
    model = Column(String(160), nullable=False, index=True)
    mode = Column(String(16), nullable=False, default="quick", index=True)
    base_url = Column(String(255), nullable=True)
    label = Column(String(120), nullable=False)
    encrypted_key = Column(Text, nullable=False)
    fingerprint = Column(String(64), nullable=False, index=True)
    masked_key = Column(String(32), nullable=False)
    is_active = Column(Boolean, nullable=False, default=True, index=True)
    rotation_order = Column(Integer, nullable=False, default=0, index=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    last_used_at = Column(DateTime, nullable=True)
    last_error_status = Column(String(32), nullable=True)
    last_error_at = Column(DateTime, nullable=True)

    __table_args__ = (
        UniqueConstraint(
            "provider",
            "fingerprint",
            name="uq_provider_api_key_fingerprint",
        ),
        Index("ix_provider_api_key_pool", "provider", "model", "mode", "is_active", "rotation_order"),
    )


class ProviderAPIKeyUsage(Base):
    """Per-provider-key/model counters in minute and IST-calendar-day buckets."""

    __tablename__ = "provider_api_key_usage"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    provider_key_id = Column(String, ForeignKey("provider_api_keys.id"), nullable=False, index=True)
    provider = Column(String(64), nullable=False, index=True)
    model = Column(String(160), nullable=False, index=True)
    mode = Column(String(16), nullable=False, default="quick", index=True)
    bucket_type = Column(String(16), nullable=False)
    bucket_start = Column(DateTime, nullable=False)
    total_requests = Column(Integer, nullable=False, default=0)
    successful_requests = Column(Integer, nullable=False, default=0)
    failed_requests = Column(Integer, nullable=False, default=0)
    quota_failures = Column(Integer, nullable=False, default=0)

    __table_args__ = (
        UniqueConstraint(
            "provider_key_id",
            "model",
            "mode",
            "bucket_type",
            "bucket_start",
            name="uq_provider_key_usage_bucket",
        ),
        Index(
            "ix_provider_key_usage_lookup",
            "provider_key_id",
            "provider",
            "model",
            "mode",
            "bucket_type",
            "bucket_start",
        ),
    )


class LLMTokenReservation(Base):
    """Shared rolling-window token reservations for provider admission."""

    __tablename__ = "llm_token_reservations"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    reserved_tokens = Column(Integer, nullable=False)
    actual_tokens = Column(Integer, nullable=True)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow, index=True)
    settled_at = Column(DateTime, nullable=True, index=True)

    __table_args__ = (
        CheckConstraint("reserved_tokens >= 0", name="ck_llm_token_reservation_nonnegative_reserved"),
        CheckConstraint("actual_tokens IS NULL OR actual_tokens >= 0", name="ck_llm_token_reservation_nonnegative_actual"),
        Index("ix_llm_token_reservations_window", "settled_at", "created_at"),
    )


class AdvocateDisclaimer(Base):
    __tablename__ = "advocate_disclaimers"

    id = Column(PG_UUID(as_uuid=False), primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(PG_UUID(as_uuid=False), nullable=True, index=True)
    user_email = Column(String, nullable=True, index=True)
    user_name = Column(String, nullable=True)
    notice_text = Column(Text, nullable=True)
    accepted_at = Column(DateTime, default=datetime.utcnow, nullable=False)


class TrackedCase(Base):
    """Litigation matters tracked by advocates and citizens with eCourts sync."""

    __tablename__ = "tracked_cases"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, index=True, nullable=False)
    user_email = Column(String, index=True, nullable=False)
    cnr = Column(String(20), index=True, nullable=False)
    formatted_cnr = Column(String(30), nullable=False)
    case_type = Column(String(100), nullable=False)
    case_number = Column(String(50), nullable=False)
    court_name = Column(String(255), nullable=False)
    court_room = Column(String(100), nullable=True)
    judge = Column(String(255), nullable=True)
    petitioner = Column(String(255), nullable=False)
    respondent = Column(String(255), nullable=False)
    petitioner_advocate = Column(String(255), nullable=True)
    respondent_advocate = Column(String(255), nullable=True)
    current_stage = Column(String(255), nullable=True)
    next_hearing_date = Column(String(50), nullable=True)
    hearing_purpose = Column(String(255), nullable=True)
    case_status = Column(String(50), nullable=False, default="Pending")
    last_order_date = Column(String(50), nullable=True)
    last_order_summary = Column(Text, nullable=True)
    orders_history = Column(Text, nullable=True)
    raw_data = Column(Text, nullable=True)
    sms_phone = Column(String(50), nullable=True)
    email_alert = Column(String(120), nullable=True)
    reminder_status = Column(String(20), nullable=False, default="Active")
    source = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    __table_args__ = (
        UniqueConstraint("user_email", "cnr", name="uq_user_cnr"),
        Index("ix_tracked_cases_user_cnr", "user_email", "cnr"),
    )


class ClientPortalEngagement(Base):
    """Explicit advocate-client engagement; case visibility is granted separately."""
    __tablename__ = "client_portal_engagements"
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    advocate_email = Column(String(255), nullable=False, index=True)
    client_email = Column(String(255), nullable=False, index=True)
    client_name = Column(String(180), nullable=False)
    status = Column(String(20), nullable=False, default="invited", index=True)
    invite_hash = Column(String(64), nullable=False, unique=True, index=True)
    invite_expires_at = Column(DateTime, nullable=False)
    accepted_at = Column(DateTime, nullable=True)
    revoked_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)
    __table_args__ = (UniqueConstraint("advocate_email", "client_email", name="uq_client_portal_engagement"),)


class ClientPortalCaseShare(Base):
    __tablename__ = "client_portal_case_shares"
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    engagement_id = Column(String(36), ForeignKey("client_portal_engagements.id", ondelete="CASCADE"), nullable=False, index=True)
    case_owner_email = Column(String(255), nullable=False)
    case_cnr = Column(String(20), nullable=False)
    shared_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    __table_args__ = (
        ForeignKeyConstraint(["case_owner_email", "case_cnr"], ["tracked_cases.user_email", "tracked_cases.cnr"], ondelete="CASCADE"),
        UniqueConstraint("engagement_id", "case_owner_email", "case_cnr", name="uq_client_case_share"),
    )


class ClientPortalUpdate(Base):
    __tablename__ = "client_portal_updates"
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    engagement_id = Column(String(36), ForeignKey("client_portal_engagements.id", ondelete="CASCADE"), nullable=False, index=True)
    case_owner_email = Column(String(255), nullable=False)
    case_cnr = Column(String(20), nullable=False)
    body = Column(Text, nullable=False)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)


class ClientPortalDocument(Base):
    __tablename__ = "client_portal_documents"
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    engagement_id = Column(String(36), ForeignKey("client_portal_engagements.id", ondelete="CASCADE"), nullable=False, index=True)
    case_owner_email = Column(String(255), nullable=False)
    case_cnr = Column(String(20), nullable=False)
    filename = Column(Text, nullable=False)
    content_type = Column(String(160), nullable=False)
    size = Column(Integer, nullable=False)
    content_encrypted = Column(LargeBinary, nullable=False)
    source_document_id = Column(String(36), nullable=True, index=True)
    direction = Column(String(20), nullable=False)  # client_upload / advocate_share / request
    status = Column(String(30), nullable=False, default="pending_review")
    note = Column(Text, nullable=True)
    created_by_email = Column(String(255), nullable=False)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)


class ClientPortalMessage(Base):
    __tablename__ = "client_portal_messages"
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    engagement_id = Column(String(36), ForeignKey("client_portal_engagements.id", ondelete="CASCADE"), nullable=False, index=True)
    case_owner_email = Column(String(255), nullable=True)
    case_cnr = Column(String(20), nullable=True)
    sender_email = Column(String(255), nullable=False, index=True)
    body = Column(Text, nullable=False)
    read_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)


class ClientPortalAppointment(Base):
    __tablename__ = "client_portal_appointments"
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    engagement_id = Column(String(36), ForeignKey("client_portal_engagements.id", ondelete="CASCADE"), nullable=False, index=True)
    case_owner_email = Column(String(255), nullable=True)
    case_cnr = Column(String(20), nullable=True)
    requested_by_email = Column(String(255), nullable=False)
    scheduled_at = Column(DateTime, nullable=True)
    mode = Column(String(30), nullable=False, default="Online")
    status = Column(String(30), nullable=False, default="requested")
    note = Column(Text, nullable=True)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)


class ClientPortalAudit(Base):
    __tablename__ = "client_portal_audit"
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    engagement_id = Column(String(36), ForeignKey("client_portal_engagements.id", ondelete="CASCADE"), nullable=False, index=True)
    actor_email = Column(String(255), nullable=False, index=True)
    action = Column(String(60), nullable=False, index=True)
    target_id = Column(String(100), nullable=True)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow, index=True)


class AdvocateChamber(Base):
    """Private chamber owned by one authenticated advocate account."""

    __tablename__ = "advocate_chambers"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    owner_email = Column(String(255), nullable=False, unique=True, index=True)
    name = Column(String(180), nullable=False)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)


class ChamberMember(Base):
    """A role-bearing member or pending invite within a private chamber."""

    __tablename__ = "chamber_members"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    chamber_id = Column(String(36), ForeignKey("advocate_chambers.id", ondelete="CASCADE"), nullable=False, index=True)
    email = Column(String(255), nullable=False, index=True)
    full_name = Column(String(180), nullable=False)
    designation = Column(String(120), nullable=False, default="Associate Advocate")
    role = Column(String(40), nullable=False, default="Associate Advocate")
    status = Column(String(20), nullable=False, default="invited", index=True)
    invited_by_email = Column(String(255), nullable=False)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        UniqueConstraint("chamber_id", "email", name="uq_chamber_member_email"),
        CheckConstraint("role IN ('Senior Advocate','Associate Advocate','Junior Advocate','Intern','Administrative Staff')", name="ck_chamber_member_role"),
        CheckConstraint("status IN ('invited','active','inactive')", name="ck_chamber_member_status"),
    )


class ChamberInvite(Base):
    """Hashed, expiring invitation token; raw token is only returned once."""

    __tablename__ = "chamber_invites"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    chamber_id = Column(String(36), ForeignKey("advocate_chambers.id", ondelete="CASCADE"), nullable=False, index=True)
    email = Column(String(255), nullable=False, index=True)
    role = Column(String(40), nullable=False)
    token_hash = Column(String(64), nullable=False, unique=True, index=True)
    expires_at = Column(DateTime, nullable=False)
    accepted_at = Column(DateTime, nullable=True)
    revoked_at = Column(DateTime, nullable=True)
    created_by_email = Column(String(255), nullable=False)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)


class ChamberCaseAllocation(Base):
    """Allocation points to the existing Case Tracker owner/CNR composite key."""

    __tablename__ = "chamber_case_allocations"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    chamber_id = Column(String(36), ForeignKey("advocate_chambers.id", ondelete="CASCADE"), nullable=False, index=True)
    case_owner_email = Column(String(255), nullable=False)
    case_cnr = Column(String(20), nullable=False)
    assignee_email = Column(String(255), nullable=False, index=True)
    assigned_by_email = Column(String(255), nullable=False)
    progress = Column(String(20), nullable=False, default="allocated")
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        ForeignKeyConstraint(["case_owner_email", "case_cnr"], ["tracked_cases.user_email", "tracked_cases.cnr"], ondelete="CASCADE", name="fk_chamber_allocation_tracked_case"),
        UniqueConstraint("chamber_id", "case_owner_email", "case_cnr", "assignee_email", name="uq_chamber_case_assignee"),
        CheckConstraint("progress IN ('allocated','in_progress','under_review','completed')", name="ck_chamber_case_progress"),
    )


class ChamberTask(Base):
    """Persistent chamber task, optionally linked to an existing tracked matter."""

    __tablename__ = "chamber_tasks"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    chamber_id = Column(String(36), ForeignKey("advocate_chambers.id", ondelete="CASCADE"), nullable=False, index=True)
    case_owner_email = Column(String(255), nullable=True)
    case_cnr = Column(String(20), nullable=True)
    title = Column(String(1200), nullable=False)
    description = Column(Text, nullable=False, default="")
    category = Column(String(40), nullable=False, default="Other")
    assignee_email = Column(String(255), nullable=False, index=True)
    priority = Column(String(20), nullable=False, default="Normal")
    status = Column(String(20), nullable=False, default="Pending", index=True)
    due_at = Column(DateTime, nullable=True, index=True)
    created_by_email = Column(String(255), nullable=False)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        ForeignKeyConstraint(["case_owner_email", "case_cnr"], ["tracked_cases.user_email", "tracked_cases.cnr"], ondelete="SET NULL", name="fk_chamber_task_tracked_case"),
        CheckConstraint("category IN ('Legal Research','Document Drafting','Court Filing','Hearing Preparation','Client Follow-up','Evidence Review','Administrative Work','Other')", name="ck_chamber_task_category"),
        CheckConstraint("priority IN ('Low','Normal','High','Urgent')", name="ck_chamber_task_priority"),
        CheckConstraint("status IN ('Pending','In Progress','Under Review','Completed')", name="ck_chamber_task_status"),
        Index("ix_chamber_tasks_case", "chamber_id", "case_owner_email", "case_cnr"),
    )


class CaseIntelligenceDocument(Base):
    """Private file and extracted text for a case intelligence workspace."""

    __tablename__ = "case_intelligence_documents"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    chamber_id = Column(String(36), ForeignKey("advocate_chambers.id", ondelete="CASCADE"), nullable=False, index=True)
    case_owner_email = Column(String(255), nullable=False)
    case_cnr = Column(String(20), nullable=False)
    logical_key = Column(String(36), nullable=False, default=lambda: str(uuid.uuid4()), index=True)
    version = Column(Integer, nullable=False, default=1)
    category = Column(String(40), nullable=False, default="Other")
    filename = Column(String(1200), nullable=False)
    content_type = Column(String(100), nullable=False)
    size = Column(Integer, nullable=False)
    sha256 = Column(String(64), nullable=False)
    content = Column(LargeBinary, nullable=False)
    extracted_text = Column(Text, nullable=False, default="")
    uploaded_by_email = Column(String(255), nullable=False)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)

    __table_args__ = (
        ForeignKeyConstraint(["case_owner_email", "case_cnr"], ["tracked_cases.user_email", "tracked_cases.cnr"], ondelete="CASCADE", name="fk_intelligence_document_tracked_case"),
        CheckConstraint("category IN ('FIR','Complaint','Chargesheet','Court Order','Judgment','Witness Statement','Application','Affidavit','Evidence','Other')", name="ck_case_document_category"),
        UniqueConstraint("logical_key", "version", name="uq_case_document_version"),
        Index("ix_case_intelligence_documents_case", "chamber_id", "case_owner_email", "case_cnr"),
    )


class ChamberDocumentReview(Base):
    """Append-only review history for a specific uploaded document version."""

    __tablename__ = "chamber_document_reviews"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    document_id = Column(String(36), ForeignKey("case_intelligence_documents.id", ondelete="CASCADE"), nullable=False, index=True)
    reviewer_email = Column(String(255), nullable=False)
    assigned_to_email = Column(String(255), nullable=True, index=True)
    status = Column(String(24), nullable=False, default="pending")
    comments = Column(Text, nullable=False, default="")
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)

    __table_args__ = (CheckConstraint("status IN ('pending','approved','requires_changes')", name="ck_document_review_status"),)


class ChamberActivity(Base):
    """Minimal audit trail without copying document contents into the log."""

    __tablename__ = "chamber_activity"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    chamber_id = Column(String(36), ForeignKey("advocate_chambers.id", ondelete="CASCADE"), nullable=False, index=True)
    actor_email = Column(String(255), nullable=False, index=True)
    event_type = Column(String(40), nullable=False, index=True)
    target_id = Column(String(64), nullable=True)
    summary = Column(String(500), nullable=False)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow, index=True)


class CaseIntelligenceReport(Base):
    """Persisted structured analysis, source document IDs, and verified-source metadata."""

    __tablename__ = "case_intelligence_reports"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    chamber_id = Column(String(36), ForeignKey("advocate_chambers.id", ondelete="CASCADE"), nullable=False, index=True)
    case_owner_email = Column(String(255), nullable=False)
    case_cnr = Column(String(20), nullable=False)
    report_kind = Column(String(32), nullable=False, default="case_analysis")
    source_document_ids = Column(Text, nullable=False, default="[]")
    analysis_json = Column(Text, nullable=False)
    created_by_email = Column(String(255), nullable=False)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)

    __table_args__ = (
        ForeignKeyConstraint(["case_owner_email", "case_cnr"], ["tracked_cases.user_email", "tracked_cases.cnr"], ondelete="CASCADE", name="fk_intelligence_report_tracked_case"),
        Index("ix_case_intelligence_reports_case", "chamber_id", "case_owner_email", "case_cnr", "created_at"),
    )


class CaseIntelligenceNote(Base):
    """Advocate-authored evidence, issue, argument, and private observation entries."""

    __tablename__ = "case_intelligence_notes"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    chamber_id = Column(String(36), ForeignKey("advocate_chambers.id", ondelete="CASCADE"), nullable=False, index=True)
    case_owner_email = Column(String(255), nullable=False)
    case_cnr = Column(String(20), nullable=False)
    document_id = Column(String(36), ForeignKey("case_intelligence_documents.id", ondelete="SET NULL"), nullable=True)
    note_type = Column(String(24), nullable=False, default="observation")
    title = Column(String(1200), nullable=False)
    content = Column(Text, nullable=False)
    created_by_email = Column(String(255), nullable=False)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        ForeignKeyConstraint(["case_owner_email", "case_cnr"], ["tracked_cases.user_email", "tracked_cases.cnr"], ondelete="CASCADE", name="fk_case_intelligence_note_tracked_case"),
        CheckConstraint("note_type IN ('fact','evidence','issue','argument','research','observation','missing_information')", name="ck_case_intelligence_note_type"),
    )


class CourtAPIKey(Base):
    """External Court Data and eCourts API Provider Credentials."""

    __tablename__ = "court_api_keys"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    provider = Column(String(64), nullable=False, default="surepass", index=True)
    label = Column(String(120), nullable=False)
    api_key = Column(Text, nullable=False)
    masked_key = Column(String(32), nullable=False)
    base_url = Column(String(255), nullable=True)
    is_active = Column(Boolean, nullable=False, default=True, index=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    last_used_at = Column(DateTime, nullable=True)

class NotificationProvider(Base):
    """External SMS & Email Notification Credentials (Resend, SMTP, Twilio, Fast2SMS)."""

    __tablename__ = "notification_providers"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    channel = Column(String(32), nullable=False, index=True)  # "email" or "sms"
    provider = Column(String(64), nullable=False, index=True)  # "resend", "smtp", "twilio", "fast2sms"
    label = Column(String(120), nullable=False)
    config_json = Column(Text, nullable=False)  # JSON encoded credentials
    masked_key = Column(String(64), nullable=False)
    is_active = Column(Boolean, nullable=False, default=True, index=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    last_used_at = Column(DateTime, nullable=True)


class Lawyer(Base):
    """Verified advocates and legal professionals registered on TRANA."""

    __tablename__ = "lawyers"

    id = Column(PG_UUID(as_uuid=False), primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(PG_UUID(as_uuid=False), nullable=True, index=True)
    full_name = Column(String, nullable=False)
    email = Column(String, nullable=True, index=True)
    phone = Column(String, nullable=True)
    bar_reg_no = Column(String, unique=True, index=True, nullable=True)
    state_bar_council = Column(String, nullable=True)
    year_of_enrollment = Column(Integer, nullable=True)
    aibe_cop_number = Column(String, nullable=True)
    bar_association = Column(String, nullable=True)
    specialisation = Column(String, nullable=False, default="Criminal Defence and Bail")
    experience_years = Column(Integer, nullable=False, default=1)
    city = Column(String, nullable=False, default="New Delhi")
    state = Column(String, nullable=True, default="Delhi")
    chamber_address = Column(Text, nullable=True)
    courts = Column(Text, nullable=True)  # JSON-encoded array of court names
    bio = Column(Text, nullable=True)
    sanad_document_url = Column(Text, nullable=True)
    id_card_document_url = Column(Text, nullable=True)
    offers_call = Column(Boolean, nullable=False, default=True)
    offers_chat = Column(Boolean, nullable=False, default=True)
    offers_in_person = Column(Boolean, nullable=False, default=False)
    consultation_fee = Column(Integer, nullable=False, default=0)
    approved = Column(Boolean, nullable=False, default=False)
    verification_status = Column(String(32), nullable=False, default="PENDING_VERIFICATION", index=True)
    verification_notes = Column(Text, nullable=True)
    verified_at = Column(DateTime, nullable=True)
    verified_by = Column(String, nullable=True)
    internal_rating = Column(Float, nullable=False, default=5.0)
    clients_referred = Column(Integer, nullable=False, default=0)
    consultations_count = Column(Integer, nullable=False, default=0)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)


class FounderEmail(Base):
    """Encrypted Founder / Admin emails authorized for platform administration."""

    __tablename__ = "founder_emails"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    encrypted_email = Column(Text, nullable=False)
    email_hash = Column(String(64), unique=True, index=True, nullable=False)
    label = Column(String(120), nullable=True, default="Founder")
    added_by = Column(String(120), nullable=True)
    is_active = Column(Boolean, nullable=False, default=True, index=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)


class PeerConnection(Base):
    """Real-time professional network connection invitations and links between advocates and scholars."""

    __tablename__ = "peer_connections"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    from_user_id = Column(String, index=True, nullable=False)
    from_user_name = Column(String, nullable=False)
    from_user_role = Column(String, nullable=False, default="lawyer")
    from_user_role_label = Column(String, nullable=True)
    from_user_city = Column(String, nullable=True)
    to_user_id = Column(String, index=True, nullable=False)
    to_user_name = Column(String, nullable=False)
    to_user_role = Column(String, nullable=False, default="lawyer")
    to_user_role_label = Column(String, nullable=True)
    to_user_city = Column(String, nullable=True)
    status = Column(String(32), nullable=False, default="pending", index=True)
    note = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)


class Act(Base):
    """Statutory Acts in the TRANA Legal Library."""

    __tablename__ = "acts"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    short_name = Column(String(64), unique=True, index=True, nullable=False)  # e.g. "BNS 2023", "POCSO 2012"
    full_name = Column(String(255), nullable=False)
    year = Column(Integer, nullable=False)
    category = Column(String(64), nullable=False, default="core_criminal")  # core_criminal or special_criminal
    status = Column(String(32), nullable=False, default="active")  # active, repealed, amended
    commencement_date = Column(String(64), nullable=True)
    description = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)


class ActVersion(Base):
    """Historical or amended versions of legislation."""

    __tablename__ = "act_versions"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    act_id = Column(String, ForeignKey("acts.id", ondelete="CASCADE"), nullable=False, index=True)
    version_label = Column(String(120), nullable=False)
    effective_date = Column(String(64), nullable=True)
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)


class LegalSection(Base):
    """Statutory provisions with official text, AI explanations, and legal ingredients."""

    __tablename__ = "legal_sections"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    act_id = Column(String, ForeignKey("acts.id", ondelete="CASCADE"), nullable=False, index=True)
    act_short_name = Column(String(64), index=True, nullable=True)
    section_number = Column(String(32), index=True, nullable=False)  # e.g. "303", "303(2)", "479"
    title = Column(String(255), nullable=True)
    chapter = Column(String(120), nullable=True)
    bare_text = Column(Text, nullable=False)  # Official statutory Gazette text
    simple_explanation = Column(Text, nullable=True)  # Plain language AI explanation
    ingredients = Column(Text, nullable=True)  # JSON-encoded array of essential elements
    punishment = Column(Text, nullable=True)
    illustrations = Column(Text, nullable=True)  # JSON-encoded illustrations
    commencement_date = Column(String(64), nullable=True)
    applicability_notes = Column(Text, nullable=True)
    source_url = Column(String(255), nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    __table_args__ = (
        Index("ix_legal_sections_act_sec", "act_id", "section_number"),
    )


class SectionJudgment(Base):
    """Connected Supreme Court and High Court precedents for statutory sections."""

    __tablename__ = "section_judgments"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    section_id = Column(String, ForeignKey("legal_sections.id", ondelete="CASCADE"), nullable=False, index=True)
    case_name = Column(String(255), nullable=False)
    court = Column(String(120), nullable=True)  # Supreme Court, Delhi High Court, etc.
    year = Column(Integer, nullable=True)
    citation = Column(String(120), nullable=True)
    key_principle = Column(Text, nullable=False)
    full_url = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)


class SectionMapping(Base):
    """Concordance mappings between old and new criminal laws."""

    __tablename__ = "section_mappings"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    source_act = Column(String(64), nullable=False, index=True)  # "IPC 1860", "CrPC 1973", etc.
    source_section = Column(String(32), nullable=False, index=True)
    target_act = Column(String(64), nullable=False, index=True)  # "BNS 2023", "BNSS 2023", etc.
    target_section = Column(String(32), nullable=False, index=True)
    mapping_type = Column(String(32), nullable=False, default="equivalent")  # equivalent, partial, no_equivalent
    title = Column(String(255), nullable=True)
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    __table_args__ = (
        Index("ix_mapping_src_tgt", "source_act", "source_section", "target_act", "target_section"),
    )


class StudentBookmark(Base):
    """Student bookmarked provisions and personal study notes."""

    __tablename__ = "student_bookmarks"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, index=True, nullable=False)
    user_email = Column(String, index=True, nullable=True)
    section_id = Column(String, index=True, nullable=False)
    act_short_name = Column(String(64), nullable=False)
    section_number = Column(String(32), nullable=False)
    section_title = Column(String(255), nullable=True)
    note = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)


class SimulationTemplate(Base):
    """Interactive trial and hearing templates for law students."""

    __tablename__ = "simulation_templates"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    title = Column(String(255), nullable=False)
    difficulty = Column(String(32), nullable=False, default="beginner")  # beginner, intermediate, advanced
    category = Column(String(64), nullable=False, default="criminal_trial")  # bail_hearing, trial, cross_exam
    scenario_text = Column(Text, nullable=False)
    role = Column(String(64), nullable=False, default="defense_counsel")  # defense_counsel, prosecutor, magistrate
    facts_json = Column(Text, nullable=True)  # JSON array of case facts
    evidence_json = Column(Text, nullable=True)  # JSON array of exhibits
    witnesses_json = Column(Text, nullable=True)  # JSON array of witnesses
    evaluation_rubric_json = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)


class SimulationSession(Base):
    """Individual student simulation session."""

    __tablename__ = "simulation_sessions"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, index=True, nullable=False)
    user_email = Column(String, index=True, nullable=True)
    template_id = Column(String, ForeignKey("simulation_templates.id"), nullable=False, index=True)
    status = Column(String(32), default="active", nullable=False)  # active, completed, evaluated
    score = Column(Integer, nullable=True)
    feedback = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    completed_at = Column(DateTime, nullable=True)

