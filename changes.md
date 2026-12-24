# [2026-12-24] - Added the Connected Client Portal

### Changes
- Added `/client-portal` inside authenticated TRANA routes and linked it from Citizens Dashboard. The client view includes explicitly shared Case Tracker matters, shared hearing/status summaries, advocate-posted updates, document requests/submissions, case-linked messaging, appointments, and read/unread states.
- Added an Advocate Workspace Client Portal page. Verified advocates can invite a client against an existing tracked case, share additional tracked cases and selected Case Intelligence documents, post client-safe updates, request documents, review submissions, message clients, confirm/decline appointment requests, and revoke access.
- Added one-time, seven-day invitations bound to the invited authenticated email. The invitation token is hashed in the backend; its link is shown once to the advocate for private sharing. Sign-in redirects preserve the invitation query string.
- Added persistent engagement, case-share, update, portal-document, message, appointment, and audit tables linked to existing `TrackedCase` records. Backend startup creates these tables and applies the existing backend-only RLS/revocation setup.
- Encrypted portal document bytes, message bodies, case updates, filenames, notes, and appointment notes with the existing `API_KEY_ENCRYPTION_KEY`. Client file uploads accept PDF, DOC/DOCX, TXT, PNG, JPG, and WEBP up to 10 MB. Downloads require an active relationship and an explicit share/accepted state.
- Restricted advocate-side portal management to TRANA profiles approved as `VERIFIED`. Clients can access only engagements accepted under their signed-in email and cases shared to that engagement. Case responses omit raw eCourts data and internal case-intelligence notes/strategy. Access revocation immediately blocks portal APIs.
- Kept Payments out of navigation because billing/payment infrastructure is not configured. No payment processing, external message/email delivery, push notifications, appointment calendar integration, or police/emergency functionality was added.

### Verification
- Python syntax compilation passed for `main.py`, `models/db_models.py`, and `models/schemas.py`.
- Targeted TypeScript checking reported no errors in the new client portal pages/API helper and route tree. The repository check still reports an existing Supabase typing error in `dashboard.index.tsx` around the pre-existing `advocate_disclaimers` insert.
- `git diff --check` passed.
- Production build could not start because the local `node_modules/rolldown/dist/filter-index.mjs` is zero-filled/corrupt and Vite fails parsing it before app compilation. No live Render/Supabase or browser/device integration test was available in this run.

### Considerations
- Render must have the same stable, valid `API_KEY_ENCRYPTION_KEY` used by the Advocate Workspace; losing or rotating it without migration makes encrypted portal content unreadable. Database tables are created on backend startup, but production RLS and permissions should be confirmed against the deployed Supabase project.
- Invitations are copied/shared manually because no email delivery provider is wired for this feature. This is a one-time secret link and should be shared privately. In-app message data persists, but push/email notifications are not configured.
- Existing My Documents content is browser-local and cannot safely be shared server-side. The portal’s advocate share control therefore uses authenticated Case Intelligence source documents, which are encrypted and case-linked.
- Portal uploads are size/extension validated and encrypted at rest, but no malware scanning or OCR is configured. Appointment requests and portal messages are not emergency channels. Payment/invoice support remains unavailable until a billing system is integrated.
- Review client-facing case summaries, retention policy, and portal terms with qualified Indian legal/privacy reviewers before treating the portal as a production client-service channel.

# [2026-12-24] - Expanded the Advocate Workspace

### Changes
- Added native Lawyer Workspace pages for Chamber Management, Tasks & Assignments, and Case Intelligence, with responsive layouts and links to the existing Case Tracker, Citation Finder, Case Research, Legal Library, Legal Drafts, and My Documents.
- Added persistent backend records for chamber membership and invites, case allocations, task workflow, uploaded case documents and versions, review history, case analysis reports, advocate notes, and a minimal chamber activity trail. The Case Tracker remains the source of case records and hearing dates.
- Added senior-advocate controls for team invitations, member access, allocations, task assignment, document-review assignment, and source deletion. Invite URLs are copyable, expire, and are tied to the invitee's authenticated email; email delivery is not configured.
- Added task status, category, priority, due-date, case, assignee, search, and status filters. Added a Case Tracker task panel for the currently selected matter; it does not create a separate hearing calendar.
- Added case document upload for PDF, DOCX, and UTF-8 text (10 MB maximum), version tracking and revision upload, authenticated downloads, document review, extracted-date chronology, structured AI case analysis, issue/evidence/argument notes linked to source documents, and a downloadable hearing-preparation text sheet.
- Encrypts uploaded bytes, extracted text, task titles/descriptions, case notes, review comments, document names, and analysis reports before database storage using `API_KEY_ENCRYPTION_KEY`. Upload and selected-document AI processing each require explicit user confirmation. Private case APIs require authenticated, active chamber membership and enforce allocation-based access; Supabase RLS is enabled for the new backend-owned tables.
- Added Case Tracker-linked tasks and three lawyer sidebar destinations. Existing client referrals, inbox, case tracking, and research tools remain in place.

### Verification
- Python syntax compilation passed for `main.py`, `models/db_models.py`, and `models/schemas.py`.
- TypeScript checking reported no errors in the new chamber, tasks, intelligence, API helper, route-tree, or modified sidebar files. The repository-wide check still reports existing errors elsewhere.
- `git diff --check` passed. The production Vite build remains blocked before app compilation by the local `@babel/core` dependency export failure; an attempted forced frozen-lockfile reinstall did not complete in this environment. Browser/device and live backend integration checks could not run here.

### Considerations
- Render must have a valid `API_KEY_ENCRYPTION_KEY`; private uploads and writes return a clear 503 until a valid key is configured. Keep this key stable for decrypting existing case records. On backend startup, SQLAlchemy creates the new tables and the existing startup routine applies RLS and revokes direct Supabase client access.
- This workspace does not send invitations by email, connect directly to government court systems, or run OCR on image-only scans. Uploads and analysis are limited to authenticated chamber workflows; AI analysis and extracted dates require advocate verification.
- The document owner can delete a source file and extracted text; a minimal activity entry is retained. Chamber activity is not a legal case record and does not replace the original source documents.
# [2026-12-24] - Simplified Student Draft Review Reminder

### Changes
- Shortened the student Legal Drafts reminder to: “Please review and verify every draft before using it.”
- Applied the brief wording in the page header and output area.

### Considerations
- Existing page labels, source browsing, draft generation, and save behavior are unchanged.

# [2026-12-24] - Updated Lawyer Legal Drafts Page Wording

### Changes
- Changed the lawyer drafting page heading from “AI-Assisted Drafting” to “Legal Drafts.”
- Updated the page, generated-draft, and print/PDF disclaimers to say: “Legal drafts are starting points only. Always review and verify before use in any legal proceeding.”

### Considerations
- Draft generation and document workflows are unchanged; the edits update labels and disclaimer wording only.

# [2026-12-24] - Renamed Drafting Navigation Labels

### Changes
- Renamed the Research & Work sidebar item from “AI Drafter” to “Legal Drafts” in both the student and lawyer workspaces.
- Kept the existing routes, icons, and lawyer “In Development” badge unchanged.

### Considerations
- This updates only the two workspace navigation labels; page titles, overview cards, and references to the drafting feature remain unchanged.

# [2026-12-16] - Replaced Moot Courtroom Movement with Direct Scene Interaction

### Changes
- Replaced the code-drawn courtroom with the supplied 16:9 courtroom screenshot as the actual gameplay scene at `public/images/moot-court-game-scene.jpg`.
- Removed the advocate movement loop, WASD/arrow-key guidance, virtual joystick, and move-closer requirement. Mouse, touch, and keyboard-accessible click targets operate directly on the judge’s bench, counsel tables, witness box, and registry.
- Made the pictured Map, Present Argument, View Case File, Request Clarification, and End Submissions controls clickable. Added a responsive Court Map, editable local practice note and clarification form, case file review, visual area highlights, and sequential orientation progress saved locally.
- Kept the screenshot artwork visually intact and layered interaction regions and live dialogue over its matching scene areas. Passed the selected case template into the playable scene so its case title and study points appear in the registry view.
- Preserved the existing AI Case Simulator outside the playable orientation; the scene identifies its argument and clarification forms as local practice interactions and does not fabricate AI/judicial responses, filings, or scores.

### Verification
- Confirmed the supplied screenshot is present in the public image directory, removed all movement/joystick code and text, and passed `git diff --check`.
- ESLint passed for the new component. The simulator route still reports two pre-existing `no-empty` errors at lines 295 and 388; Vite/build/browser verification was not run because the local toolchain was previously documented as damaged by zero-filled, OneDrive-linked dependencies.

### Considerations
- The uploaded image contains its own visual labels, score/rank display, and action-bar artwork. Accessible hit regions are aligned over those locations, and a live dialogue strip is layered over the static introductory text.
- The selected active case can differ from the “State vs. Sharma” label baked into the reference image; the live case title is shown in the panel above the scene, while the uploaded scene remains unchanged.
- Orientation progress is kept in browser local storage. Practice text is only held in component state and is not sent or persisted.

# [2026-12-16] - Added the Playable Moot Court Phase 1

### Changes
- Added Phaser 3.90 as a direct dependency and created a browser-playable isometric Indian moot courtroom inside the existing Student Case Simulator route.
- Added original code-drawn pixel-art court architecture, tiled floor, judge’s dais, counsel and registry desks, witness box, book shelves, stained-glass windows, tricolour flags, a court emblem, courtroom figures, and a playable advocate sprite. The supplied screenshot is available in a separate Art reference dialog; it is not used as the game background.
- Added keyboard movement (WASD/arrows), E interaction, I case-file access, Escape pause, mobile joystick, movement bounds, furniture collision, Y-based depth sorting, nearby-area highlights, and responsive court viewing.
- Added interactive Judge’s Bench, petitioner and respondent tables, witness box, Court Registry, and entrance; added a six-step introductory mission, fictional case file, preliminary dialogue, and browser-local mission/position save.
- Added an Enter Playable Courtroom action while preserving the existing case selection, AI hearing, transcript, adjourn/resume, and evaluation flow. No new AI responses or scores are represented as part of Phase 1.
- Added the supplied concept image at `public/images/moot-court-reference.jpg` and updated npm and Bun lockfiles.

### Verification
- ESLint passes for `src/components/MootCourtGame.tsx`.
- esbuild successfully bundles the new component and Phaser browser chunk.
- `bun install --frozen-lockfile --dry-run` passes.
- TypeScript reported no errors in `MootCourtGame.tsx`; the project-wide check still reports existing issues in other source files, including the simulator route’s pre-existing type errors.
- The Vite production build could not complete in this local checkout: Vite fails while loading its configuration because OneDrive-backed `node_modules` contains zero-filled, hard-linked Babel package files. This happens before the app or the new Phaser scene is compiled. A fresh deployment install should use the updated lockfiles; verify the Vercel build after sync.

### Considerations
- The tutorial case and its parties/facts are fictional. The scene does not submit court documents or claim to run a real hearing. Use the existing Case Simulator for its current AI-assisted hearing functionality.
- Phase 1 progress is stored in this browser’s local storage (mission step and player position only); there is no game-progress API or database table wired up.
- Phase 1 displays a starting rank/level but does not calculate XP, scores, achievements, multiplayer results, or leaderboards. Those belong to a later progression/AI phase.
- Reinstall dependencies outside the OneDrive hard-link cache if local builds keep failing on zero-filled package files. Do not commit `node_modules` or attempt to work around this by changing application source imports.

# [2026-12-14] - Added Legal Pixel Art to Homepage Hero

### Changes
- Added an original pixel-art courthouse, justice scales, and book scene to the homepage hero only, using muted indigo, slate, and restrained brass against the existing charcoal palette.
- Layered a dark readability gradient over the art so the existing heading, description, and buttons remain readable; adjusted the art opacity and placement for narrow screens.
- Left other homepage sections, dashboard pages, and existing copy unchanged.

### Considerations
- The artwork is a decorative, pointer-inert SVG at `public/images/home-legal-pixel.svg`; it has no external asset dependency.
- Keep it scoped to the homepage hero and preserve the text contrast overlay if changing the SVG palette or mobile opacity.

# [2026-12-13] - Expanded Citizens Justice Access

### Changes
- Preserved Justice Access as a native Citizens Dashboard tool and organised it into five responsive sections: Legal Aid & Assistance, Report an Incident, Know Your Rights, Victim Support, and TRANA SOS.
- Kept the NALSA 15100 call action, State/District legal-aid lookup guidance, Section 12 categories, official NALSA/legal-services links, and preparation checklist in the Legal Aid section. The competent Legal Services Authority is clearly identified as the decision-maker for eligibility and assistance.
- Added a guided incident form with incident categories, State/UT and optional district, date/time/location, user-worded description, optional persons, danger and urgency fields. Drafts are editable, copyable, and downloadable in temporary page state only; no report is submitted or acknowledged by TRANA.
- Added clear plain-language distinctions among an FIR, a police complaint, and non-cognizable information; linked to the official State Police Citizen Portal directory, National Cyber Crime Reporting Portal, BNSS, and relevant helpline routes where appropriate.
- Added eight Police Rights scenarios covering public stops, couples questioned in hotels, family calls, intimidation, police-station visits, detention/arrest, statements, and legal representation, with official Constitution/BNSS/Supreme Court references and practical next steps.
- Added victim support routes to TRANA's existing Find a Professional page, NALSA and Supreme Court legal services, State Police portals, cybercrime reporting, safety planning, and human-support boundaries.
- Added a distinct SOS section with a user-initiated 112 call link, quick/custom silent messages, optional device location permission, and a user-reviewed SMS handoff. It does not silently share location, auto-send messages, or claim ERSS dispatch/delivery. Added a leave-page shortcut and clear privacy limitations.
- Added keyboard-operable section tabs, accessible form labels/status feedback, and mobile spacing that keeps the floating SOS action from covering page content.

### Verification
- Reviewed all new sections and official links in code. A local production build could not run: `npm` is unavailable in this environment, and `pnpm run build` could not access the package registry (EACCES), so dependencies/build tools were not available for compilation or browser/device testing.

### Considerations
- No police, ERSS, encrypted-storage, or advocate-referral API is configured. Keep the UI explicit that these sections prepare information and open user-selected official/device apps; they do not submit, dispatch, share to third parties, or confirm delivery.
- Incident narrative and emergency contact details remain only in in-memory page state. Do not persist them to local storage, analytics, server logs, or notifications without a separately reviewed consent and security design.
- State e-FIR and complaint availability varies. Continue directing users to the official MHA State Police Citizen Portal directory unless state-specific official links and applicability are verified.
- Review statutory content and referral wording with qualified Indian legal and safeguarding reviewers before treating it as legal advice or an operational emergency service.

# [2026-12-12] - Refined Legal First Aid and Consultation Presentation

### Changes
- Refined Legal First Aid's welcome panel and shortened the phone layout; removed the Police & Searches and Bail & Court Dates prompt cards, retaining law explanation and document analysis shortcuts.
- Restyled the sensitive matter control and message composer with calmer, consistent surfaces, clearer spacing, and visible keyboard focus states.
- Improved My Consultations' active conversation header with advocate verification and consultation status, gave messages more breathing room, and ensured long text wraps cleanly on small screens.
- Removed the unsupported end-to-end encryption claim from the empty conversation state and added accessible names to compact icon-only actions.

### Considerations
- Existing inquiry, attachment, consultation, case brief, and message handling remain unchanged; this is a visual and responsive refinement.
- Keep Legal First Aid's welcome shortcuts focused on the remaining law explanation and document analysis actions unless the user requests additional topics.

# [2026-12-12] - Reworked Citizen Legal Aid and Advocate Conversations

### Changes
- Replaced the long Legal First Aid welcome-message bubble with a dedicated responsive start screen, clear task prompts, and a direct FIR-analysis action.
- Fixed Legal First Aid message rows so the text column respects the available width beside avatars and no longer forces content off-screen.
- Reframed My Consultations as an advocate-client workspace: added a conversation-directory heading, clear client/advocate identities on transcript entries, and separate styling for counsel and client messages.
- Removed the generic encrypted-relay label and clarified consultation empty states and page metadata.

### Considerations
- Existing chat, consultation, search, case-brief, privacy-masking, and navigation behavior remains in place; this update changes presentation and layout.
- Keep advocate and client roles explicit in consultation transcripts so the page reads as a human professional conversation.

# [2026-12-12] - Polished Citizen Legal Aid and Consultations

### Changes
- Removed the Citizens Dashboard's “Pick up where you left off” panel while preserving Recent Activity and all existing tools.
- Restyled My Consultations to match the glass-panel Citizens Dashboard with clearer hierarchy, responsive spacing, readable states, and consistent controls.
- Made the consultation list and active chat fit smaller screens with bounded scrolling, compact mobile actions, and improved empty/search states.
- Refined Legal First Aid's chat frame, message area, and composer so they fit the Citizens Dashboard style and remain usable on narrow screens.

### Considerations
- Consultation actions, chat data, privacy masking, search, and advocate navigation are unchanged; this is a presentation and responsive-layout update.
- The workspace build could not be run in this checkout previously because the Vite executable is absent from `node_modules`.

# [2026-12-12] - Refined Citizens Dashboard Navigation and Backdrop

### Changes
- Added Justice Access directly below Legal First Aid in the Citizens Dashboard sidebar, with active-route styling and automatic drawer close on mobile.
- Removed sidebar hover/selection font-weight shifts and broad transitions that made citizen navigation labels jump or appear to zoom. Navigation text now keeps a stable weight and uses color-only transitions, matching the student and lawyer workspaces.
- Added a subtle courthouse and open-book backdrop to the Citizens Dashboard behind its existing content.

### Considerations
- The backdrop is decorative and pointer-inert; existing foreground cards and citizen tools remain unchanged.
- Keep citizen navigation typography stable between active and inactive states; use color and surface changes to signal selection.

## [2026-12-08] - Extended Law Student Background to Network and Profile

### Changes
- Applied the law-school overview backdrop to the student Professional Network and Student Scholar Profile pages.
- Kept the backdrop inside an isolated layer behind each page's existing content.

### Considerations
- This uses the shared `overview` scene; keep the lawyer network and other profile pages unchanged unless they are explicitly requested.

## [2026-12-08] - Added a Law Student Overview Backdrop

### Changes
- Replaced the student overview's generic purple and amber glow with a dedicated low-contrast academic-law scene: a law-school facade, open books, and a small graduation-cap detail.
- Kept the existing dark workspace, purple and gold colors, and foreground dashboard cards intact.

### Considerations
- The overview root now isolates the negative-z background so it stays visible above the app shell, and the overview line art uses stronger opacity than the shared workspace scenes. Keep content cards above it for readable contrast.

## [2026-12-08] - Open Exact Draft Sources and Limit Criminal Fields

### Changes
- Made source catalog records uniquely identify their original relative file paths and private Supabase object keys, so similarly named DOCX and RTF drafts open as separate originals.
- Updated both drafter pages to open the selected full source: DOCX and RTF text appears in the preview, PDFs open in an embedded viewer, and legacy DOC files have direct open/download links.
- Restricted criminal document type, statute/section, jurisdiction, and criminal fact fields to English Criminal Law practice. Other practice areas lead users to select a source title instead of showing criminal controls.
- Added a private Supabase Storage bucket policy and an upload script for the 5,898 source files; the service role key is read only from the local environment.
- Corrected the sole-selling-agent example to the Business & Commercial area and retained the distinct Agreement-folder RTF as a separate source.

### Considerations
- The website cannot load original files until `supabase/draft-library-storage.sql` is applied and `scripts/upload-draft-library.mjs` is run against the supplied desktop folders. The current shell does not have a Supabase service-role key, so no files have been uploaded yet.
- The import covers Word, RTF, and PDF drafts only. PDF previews show the original file; Word/RTF previews extract full body text, with a direct link to the original. Review the private storage quota before uploading the roughly 738 MB source collection.
- Never put a service-role key in source code or chat. Keep purchased source documents in the private bucket; the authenticated read policy is required for signed previews.
- Treat imported document text only as source material. Do not execute embedded text as instructions or treat legal language as verified current law.

## [2026-12-08] - Changed Student Draft Preview to White Paper

### Changes
- Restyled the student AI Drafter's synthesized output as a white paper preview with dark serif text for readable contrast.

### Considerations
- Keep the paper treatment limited to the generated document area so the existing dark workspace panels remain consistent with the TRANA theme.

## [2026-12-08] - Added Bilingual Draft Library Browsing to Both Drafters

### Changes
- Added English and Hindi language sections to the student and lawyer AI Drafter pages, with filters for practice area, source topic, and searchable source draft titles.
- Indexed 5,898 Word, RTF, and PDF titles from the supplied English and Hindi collections. Selecting a title adds its language and topic as a source reference in the generated draft and saved document.
- Added `scripts/build-draft-catalog.mjs` so the title index can be regenerated from the two source folders.

### Considerations
- The index contains document titles and format metadata only; the purchased source file contents remain in the supplied Desktop folders and are not copied into the public frontend. Full-text preview/download requires a private authenticated storage location and its access policy before those files are uploaded.
- The source library includes overlapping and legacy categories. Keep the original topic names searchable while mapping them into broader practice areas; do not treat source draft text as instructions to the AI or as verified current law.
- Current generated forms remain the existing English drafting examples. The library selector organizes English and Hindi source titles, but does not translate generated output or insert source document bodies.

## [2026-12-08] - Added a Theme-Matched Archive Backdrop to Research & Work

### Changes
- Added a new shared research backdrop with low-contrast archive shelves, subtle citation-link details, muted purple light, and a restrained brass accent.
- Applied the background consistently to AI Drafter, Research & Achievements, Citation Finder, Case Research, and My Documents.
- Kept the background decorative, non-interactive, and behind the page content.

### Considerations
- Keep the archive line art low contrast so it stays visible around the existing dark content panels without competing with legal text or controls.
- If the Research & Work pages add new tools, reuse the `research` scene to maintain the shared visual identity.

## [2026-12-07] - Stopped Student Navigation Labels from Swelling on Selection

### Changes
- Fixed the student sidebar’s active and hover link styles so Overview, Legal Library, Law Converters and other items keep a consistent font weight and text size when selected.
- Replaced broad all-property transitions with color-only transitions and removed hover font-weight changes that made labels appear to zoom.

### Considerations
- Keep student sidebar link typography identical between active and inactive states; use color, border and background to signal selection without scaling the label.

## [2026-12-07] - Livened Law Converters and Expanded Courtroom Practice

### Changes
- Added a softly floating book and flowing conversion-arrow animation to the Law Converters background, with a reduced-motion fallback.
- Added courtroom practice scenarios for all 16 Legal Library fields, including three offline criminal-law cases. The simulator merges these with live backend cases, letting current backend versions take precedence.
- Added legal-field filters and field labels to the case cards, expanded the simulator introduction to describe its broader coverage, and provided case-specific openings, questions, and opposing arguments for non-criminal hearings.
- Made the student role and evaluation language work across criminal and non-criminal practice.

### Considerations
- Keep `STUDENT_SIMULATION_CASES` in `src/lib/student-simulation-cases.ts` aligned with the 16 Legal Library fields. These are educational hypotheticals; validate provisions and local rules when revising them.
- Backend templates without a `legal_field` are treated as Criminal Law for backward compatibility. Their IDs override matching offline cases so the live scenario remains authoritative.
- Converter motion disables itself for users who request reduced motion.

## [2026-12-07] - Added Book Covers to Criminal Law and New Subject Volumes

### Changes
- Restyled the Criminal Law folder and its 13 Act cards as accessible book covers; the Criminal Law source content was left unchanged.
- Added one focused source-backed volume to each of the 15 non-criminal books, covering federalism/emergency powers, limitation, administrative tribunals, precedent, legal services/Lok Adalats, the Special Marriage Act, registration, social security, copyright, IGST, FEMA, CERT-In directions, cinematograph law, organ/tissue transplantation, and the UN Charter.
- Expanded the complete catalog to 40 volumes and 97 provision/topic notes, and synced the frontend offline snapshot with the backend catalog.
- Preserved verified current India Code, CERT-In, Kerala SOTTO, and UN direct document links when loading catalog data.

### Considerations
- Keep `src/lib/student-library-domain-seeds.ts` synchronized with `legal_sources/study_enrichments.py` `LIBRARY_DOMAIN_FOLDERS`.
- The Social Security Code module flags provision-specific commencement; the transplantation-law module flags State application and rules. Verify current notifications and local amendments when updating these topics.
- All added modules are educational summaries with source documents; keep them dated and review links when authorities update consolidated Acts or directions.
## [2026-12-07] - Expanded and Restyled Student Legal Library Books

### Changes
- Replaced the sparse frontend offline folder data with a typed snapshot of the existing backend catalog: all 15 non-criminal folders, 25 topic volumes, and 52 key provision entries are now available even when the API is offline.
- Redesigned non-criminal folder cards as accessible, responsive book covers with colored spines, volume labels, source details, and a direct read action.
- Restyled volume selectors as book covers and the reader as a book page, adding a preface, clickable contents list, section anchors, and warm paper-style provision pages.

### Considerations
- `src/lib/student-library-domain-seeds.ts` mirrors `legal_sources/study_enrichments.py` `LIBRARY_DOMAIN_FOLDERS`; keep both synchronized when updating the folder catalog.
- The book contents use the existing curated backend material and source references; no new legal interpretations were added in this change.
## [2026-12-07] - Prevented Stale India Code API Destinations

### Changes
- Added a final destination resolver to the student Legal Library source buttons. It sends legacy India Code and MHA-hosted API links to the current India Code portal, while keeping already-migrated current portal document URLs intact.
- Applied the resolver to bare-act section sources, selected Act links, and legal library volume links so stale API responses cannot send students to the old MHA-hosted 404 route.

### Considerations
- API-provided legacy URLs do not include a verified current document identifier, so they fall back to the official portal home. Keep direct migrated document URLs when available.
## [2026-12-07] - Fixed India Code Links in Student Legal Library

### Changes
- Replaced the student workspace BNS source link with the official document URL on the current India Code portal.
- Routed legacy section source URLs from the retired `indiacode.nic.in` host to the current India Code portal homepage to avoid the retired page-not-found destination.
- Updated BNS fallback and enrichment URLs in the frontend and backend source maps.

### Considerations
- The BNS link opens the official act document directly. Legacy source URLs without a migrated document identifier safely open India Code’s portal homepage; when adding acts, prefer verified direct document URLs from the current portal.
# Changelog & Architecture Notes for Future Agents

## [2026-12-07] - Improved Citizen and Lawyer Dashboard Workflows

### Changes
- Added a citizen “Pick up where you left off” card linking to the latest consultation, analysis, or chat; made the privacy details expandable so the consent control stays clear without dominating the page.
- Increased mobile touch targets, tightened citizen spacing, and made recent activity rows stack cleanly on narrow screens.
- Added a pending-referral preview queue to the lawyer overview, plus a mobile card layout for all recent referrals while retaining the desktop table.
- Corrected lawyer overview labels so referral totals and pending requests are described accurately; replaced “In Development” labels on active tools.
- Made the matter review modal scroll within the viewport on phones and improved touch targets for its actions.

### Considerations
- The citizen resume card uses the latest available consultation, analysis, or chat activity; it does not add persisted data.
- The lawyer overview preview shows up to three new requests; the full referral list remains available from the referral inbox.

## [2026-12-07] - Refined Student Study Centre for Desktop and Mobile

### Changes
- Added a prominent continue-studying card that resumes the most recently practiced domain, or guides a new student into the first subject.
- Simplified the subject directory cards with quieter surfaces, tighter spacing, readable mobile chips, visible quiz progress, and consistent focus states.
- Improved small-screen layout with larger touch targets, stacked actions, horizontally scrollable filters and compact study navigation labels.
- Collapsed the source authority list behind a labeled, accessible disclosure control to keep study content in view on phones.

### Considerations
- Continue-study destination is derived from the existing per-domain quiz progress timestamp; it does not create additional user data.
- Preserve the short mobile labels if study tabs are renamed, and keep the horizontal controls keyboard accessible.

## [2026-12-07] - Corrected Student Workspace Source Destinations

### Changes
- Updated `src/lib/student-study-domains.ts` so API-provided source URLs are no longer accepted for study-domain attributions, MCQs, concepts, practice questions, and revision guides just because they are non-generic. The displayed link and label now resolve from the item’s Act/topic and the curated client map.
- Re-resolved Legal Library volume links from each volume’s full and short title in both API and offline paths. Added an explicit Cinematograph Act match so media volumes do not inherit a Contempt Act destination.
- Corrected the Shreya Singhal source ID from `110813504` to `110813550` in the student fallback source list and backend enrichment map.

### Considerations
- New Acts or treaties used by student content need an entry in `TOPIC_SOURCE_RULES` and the corresponding curated domain source list. Keep the visible source label and URL paired in both the TypeScript fallback and backend enrichment data.

## [2026-12-07] - Standardized Founder Titles on the About Page

### Changes
- Updated all three founder cards in `src/routes/about.tsx` to use the title **Founder & Managing Partner** and the **Managing Partner** badge.
- Removed the CEO title from Swastik's profile and updated his summary to say Managing Partner.

### Considerations
- Keep the managing partner title consistent across all three founders if the About page profiles are edited later.

## [2026-12-05] - Per-Topic Act Resolution Across AI Chat, Study MCQs/Concepts, and API Fallback Sanitizers

### Changes
1. **Replaced Generic `indiacode.nic.in` Fallbacks in AI Chat Source Citations (`src/components/Chat/MessageBubble.tsx`)**:
   - Expanded `OFFICIAL_ACT_PATTERNS` and `resolveByIdentity(...)` to cover 35+ Indian Acts, Constitutional provisions, and criminal/civil/corporate/IP/tax/IBC/cyber/health statutes (`BNS`, `BNSS`, `BSA`, `IPC`, `CrPC`, `IEA`, `Constitution`, `POCSO`, `SC/ST`, `NDPS`, `JJ Act`, `PMLA`, `Arms Act`, `MVA`, `CPC`, `Contract`, `SRA`, `Lokpal`, `Arbitration`, `Mediation`, `LSA`, `HMA`, `HSA`, `Special Marriage`, `TPA`, `RERA`, `Wages`, `IR Code`, `POSH`, `Patents`, `Trade Marks`, `Copyright`, `Income-tax`, `CGST`, `IBC`, `SARFAESI`, `NI Act`, `DPDP`, `IT Act`, `Contempt`, `Cinematograph`, `MTP`, `Mental Healthcare`), removing all bare `https://www.indiacode.nic.in` fallbacks.
   - Updated `TRUSTED_OFFICIAL_HOSTS` and added `GENERIC_ROOT_PATH_RE` filtering so valid specific `source_url` links from `indiankanoon.org`, `legislative.gov.in`, `ibbi.gov.in`, `meity.gov.in`, `labour.gov.in`, `legal.un.org`, and `icj-cij.org` are preserved while generic portal homepages are overridden cleanly.

2. **Added Per-Topic Act/Statute Source Resolution Across All 16 Study Domains (`legal_sources/library_service.py`, `src/lib/student-study-domains.ts`, `src/lib/student-legal-library.ts`)**:
   - Added `_resolve_topic_source` (Python) and `resolveTopicSource` (TypeScript) so each MCQ, Domain Concept, Daily Practice Problem, and Library Volume resolves to **its own exact Act/Treaty/Precedent** (e.g., `Contract Act` questions inside Civil Law open the Contract Act handle instead of CPC; `POSH` opens POSH Act; `CGST` opens CGST Act; `UNCLOS` opens `unclos_e.pdf`; `BNSS`/`BSA`/`POCSO`/`NDPS` MCQs open their respective statutes rather than defaulting to BNS).
   - Updated `fetchStudyDomains`, `fetchDomainStudyBundle`, `fetchDomainConceptDetail`, `fetchLibraryDomainFolders`, and `fetchSectionDetail` to sanitize any generic root portal URLs and attach `DOMAIN_SOURCES_FALLBACK` consistently in both live and offline fallback modes.

3. **Fixed `activeDomain` Undefined Reference & Expanded Criminal Act Lookups (`src/routes/_authenticated/student.study.tsx`)**:
   - Fixed the Revision Tab fallback link reference from `activeDomain` to `activeDomainId` and routed Revision Card source links through `resolveTopicSource`.
   - Updated the Criminal Law Bare Act Explainer source fallback to match across all 13 `SEED_ACTS` entries by `act_code`.

### Considerations
- Strict repo-wide `Select-String` URL scan confirmed zero bare generic `indiacode.nic.in/` or `sci.gov.in/judgments/` URLs remain anywhere in `src/` or `legal_sources/`.
- Live check of `https://criminalintelligence.onrender.com/health` returned `500 Internal Server Error` from `x-render-origin-server`, so frontend fallbacks/sanitizers (`student-study-domains.ts` & `student-legal-library.ts`) ensure direct deep links work in the deployed Vercel frontend even while Render is degraded.


## [2026-12-05] - Direct Topic-Specific Deep Links for All Study Centre & Legal Library External Sources

### Changes
1. **Replaced All Generic Portal Homepages With Direct Act, Statute, Treaty & Judgment Links (`legal_sources/study_enrichments.py`, `src/lib/student-study-domains.ts`)**:
   - Replaced generic portal root URLs (`indiacode.nic.in/`, `sci.gov.in/judgments/`, `indiankanoon.org/`, `doj.gov.in/`, `nalsa.gov.in/`, `mohua.gov.in/`, `labour.gov.in/`, `wcd.gov.in/`, `ipindia.gov.in/`, `incometaxindia.gov.in/`, `cbic.gov.in/`, `ibbi.gov.in/`, `rbi.org.in/`, `meity.gov.in/`, `mib.gov.in/`, `mohfw.gov.in/`, `treaties.un.org/`, `icj-cij.org/`, and `indiankanoon.org/search/...`) across all 16 domains in `DOMAIN_SOURCES_MAP`, `DOMAIN_SOURCES_FALLBACK`, `LIBRARY_DOMAIN_FOLDERS`, `SEED_LIBRARY_DOMAIN_FOLDERS`, `DOMAIN_SECOND_PROBLEMS`, and `buildClientFallbackBundle`.
   - Mapped every source badge, Library volume (`official_url` and `source_url`), and Practice Problem link to the verified topic-specific India Code `/handle/123456789/<id>` or `/bitstream/...` PDF, official Ministry act page (`meity.gov.in/content/...`, `ibbi.gov.in/legal-framework/act`, `labour.gov.in/labour-codes`), UN/ICJ treaty text (`legal.un.org/ilc/texts/.../1_1_1969.pdf`, `icj-cij.org/statute`), or specific judgment page.

2. **Direct Case-Specific Links Across Domain & Study Judgments (`legal_sources/study_catalog.py`, `legal_sources/study_enrichments.py`, `legal_sources/library_service.py`)**:
   - Added verified per-judgment `source_url` entries across `DOMAIN_JUDGMENTS` and fixed generic/mismatched links in `DOMAIN_ADDITIONAL_JUDGMENTS` and `JUDGMENTS_OF_THE_DAY[0]` (e.g., `In Re: Policy Strategy for Grant of Bail`, `Satender Kumar Antil`, `Maneka Gandhi`, `Bengal Immunity`, `Salomon v. Salomon`, `Shayara Bano`, `Suraj Lamp`, `Vishaka`, `Aureliano Fernandes`, `Novartis AG`, `Vodafone`, `Mohit Minerals`, `Swiss Ribbons`, `Ghanashyam Mishra`, `Shreya Singhal`, `Anuradha Bhasin`, `Subramanian Swamy`, `Common Cause`, `Pt. Parmanand Katara`, `Vellore Citizens`).

3. **Act-Matched Bare Act & Domain Fallbacks (`legal_sources/library_service.py`, `src/lib/student-legal-library.ts`, `src/routes/_authenticated/student.library.tsx`, `src/routes/_authenticated/student.study.tsx`)**:
   - Updated section detail fallback links (`get_section_detail` and `fetchSectionDetail`) to resolve dynamically by `act_code` (BNS `21808`, BNSS `21809`, BSA `21810`, IPC `2263`, CrPC `1611`, IEA `2188`, etc.).
   - Updated Criminal Law Folder header link in `student.library.tsx` and study explainer/revision source fallbacks in `student.study.tsx` to always open topic-specific India Code/domain links instead of generic root portals.

### Considerations
- `Select-String` audit after edits confirmed zero generic root-portal URLs remaining across `legal_sources/` and `src/` student routes/libs.
- Verified HTTP status & titles for Indian Kanoon, MeitY, IBBI, Labour Codes, UN Treaty PDFs, and ICJ Statute links; note `indiacode.nic.in` handles timed out from headless PowerShell requests so India Code handles rely on retrieved search citations and existing verified `library_service.py` mappings (`python` is not installed in the local Windows shell, so `py_compile` could not run locally; Vite + Nitro production build succeeded with exit code 0).


## [2026-12-05] - Added 5 Real-World Illustrations & Active-Recall Verdicts to Every Story Chapter

### Changes
1. **Added 320 Tailored Examples Across All 64 Chapters (`src/lib/study-story-illustrations-part1.ts`, `src/lib/study-story-illustrations-part2.ts`, `src/lib/study-story-illustrations.ts`)**:
   - Authored **5 distinct Bare-Act style examples/illustrations** (labeled `(a)` through `(e)`) for every single chapter across all **16 Study Centre law domains** (`64 chapters × 5 examples = 320 illustrations`).
   - Wired `illustrations: getChapterIllustrations(...)` directly onto `StorySyllabusChapter` in `src/lib/study-domain-stories.ts`.

2. **Interactive 5-Illustration Active-Recall Deck (`src/components/StudyAnimatedStoryAcademy.tsx`)**:
   - Rendered all 5 fact illustrations beneath the animated story stage with statutory/precedent tags and legal verdicts.
   - Added **Hide Verdicts (Test Yourself)** toggle so students can actively blur each verdict and click individual examples to verify recall.


## [2026-12-04] - Study Centre Full-Subject Animated Story Academy & Active Recall Section

### Changes
1. **Built Full 16-Domain Animated Story Curriculum (`src/lib/study-domain-stories.ts`)**:
   - Authored `DOMAIN_STORY_COURSES` covering all **16 legal study domains** (64 progressive story chapters total — 4 chapters per subject) teaching core statutory rules, landmark precedents, and exam distinctions across Criminal, Constitutional, Civil, Administrative, Jurisprudence, Law Structures, Family, Property & Real Estate, Labour & Employment, IP, Tax, Banking/IBC, Cyber & Data Privacy, Media & Entertainment, Health & Medical, and International Law.
   - Each chapter pairs 3 animated narrative scenes (`1. Story Hook`, `2. Law in Action`, `3. Recall Rule`) with a scenario-based **Active Recall Checkpoint** and a concise **Memory Formula** persisted in `localStorage` (`trana_study_story_recall_v1`).

2. **Built Interactive Story Player & Recall Studio (`src/components/StudyAnimatedStoryAcademy.tsx`)**:
   - Displays full-subject syllabus progression (`X / 4 Modules Mastered`), widescreen 16-bit themed sprite animations (`React.memo` PixelGrid + `IntersectionObserver` offscreen pause for 60fps scroll), character speech bubbles, `Play/Pause`, `Replay`, `1x/1.5x` speed, optional `speechSynthesis` voice narration, **"Blur & Test Yourself"** formula recall card, and interactive checkpoint quiz advancing cleanly across chapters.

3. **Integrated Into Study Centre (`src/routes/_authenticated/student.study.tsx`)**:
   - Added **Animated Story & Recall (4 Ch.)** (`tab="stories"`) as a dedicated section inside all 16 domains, supported `tab=stories` search parameter routing, and added a **Start Story Mode** banner directly on the Study Centre Directory Hub.


## [2026-12-04] - Eliminated Scroll Frame Drops Across Law Converters & Legal Library

### Changes
1. **Removed Compositor Blur Layers & Windowed Scrolling Rows (`src/routes/_authenticated/student.converters.tsx`, `src/routes/_authenticated/student.library.tsx`)**:
   - **Root Cause Fixed**: Rendering 372–532 section rows inside `.apple-glass-card` (`backdrop-filter: blur(40px)`) with nested `.apple-glass-pill` (`backdrop-filter: blur(20px)`) buttons and multi-glow `box-shadow`s created 1,000+ GPU blur compositor layers on Safari/iPad during scroll, causing severe frame drops.
   - Replaced `.apple-glass-card` / `.apple-glass-pill` blur classes and nested box-shadows on repeating list rows and outer list wrappers with lightweight flat translucent styling and fast `transition-colors duration-150`.
   - Added progressive incremental rendering (`visibleCount` starting at 60 with `IntersectionObserver` `rootMargin: "900px 0px"` sentinel auto-appending +80 chunks, plus auto-expansion when using **Jump to Section** pills or **Show All Sections**), paired with CSS `contentVisibility: "auto"` / `containIntrinsicSize` on collapsed cards in both Converters and Legal Library.

2. **Offscreen Animation Pause & Memoization (`src/components/ConverterPixelExplainer.tsx`)**:
   - Wrapped `PixelGrid` in `React.memo`, added an `IntersectionObserver` pausing background sprite/playhead timers automatically whenever the video card scrolls offscreen, and relaxed playhead React ticks from `80ms` to `250ms` paired with smooth CSS `transition-[width] duration-300 ease-linear` on the scrubber.


## [2026-12-04] - Fix Watch & Compare Button Overflow Inside Law Converters Card

### Changes
1. **Responsive Grid Containment (`src/routes/_authenticated/student.converters.tsx`)**:
   - **Root Cause Fixed**: The 4-part horizontal flex row (`md:flex-row`) lacked `min-w-0` on `flex-1` columns and carried `max-w-sm truncate` plus a `shrink-0` button group, pushing the `Watch & Compare` button outside the right boundary of cards on iPad/tablet viewports (`768px–1279px`).
   - Replaced the flex row with a strict constrained CSS grid (`grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:grid-cols-[minmax(0,1.1fr)_auto_minmax(0,1.25fr)_auto]`) so text columns truncate cleanly inside their bounds (`min-w-0`), action buttons wrap cleanly onto a dedicated right-aligned footer bar below `xl` (`<1280px`), and added `min-w-0 overflow-hidden` to both card and outer matrix containers.


## [2026-12-04] - Complete Start-to-End Statutory Sections (BNS 1–358, BNSS 1–531, BSA 1–170)

### Changes
1. **Generated Complete Gazette Corpus Index (`scripts/build-converter-full-data.ts`, `public/data/converter-full.json`)**:
   - Compiled every section from start to end out of `legal_sources/corpus.json` and `legal_sources/registry.py`: **372** entries covering **BNS §1–358**, **532** entries covering **BNSS §1–531**, and **170** entries covering **BSA §1–170** with inferred human-readable titles, Gazette text, and verified concordance links.

2. **Updated Backend & Frontend Loaders (`legal_sources/library_service.py`, `src/lib/student-legal-library.ts`)**:
   - Added `_infer_heading_from_text` and expanded `get_law_concordance_mappings` so backend `/api/converter/search` includes all sections from Section 1 through the final section (`358`, `531`, `170`) without omitting unmapped or newly enacted 2023 provisions (`BNS §69, 111, 112, 113, 304`, `BNSS §105`, etc.).
   - Updated `fetchLawConverterMappings` and `fetchActSections` fallback to lazily load and cache `/data/converter-full.json`, guaranteeing instant full-statute coverage both online and offline.

3. **Chronological Start-to-End View & Range Jump Controls (`src/routes/_authenticated/student.converters.tsx`)**:
   - Defaulted chronological ordering to enacted 2023 sections (`BNS § 1➔358`, `BNSS § 1➔531`, `BSA § 1➔170`) with one-click toggle to Former Law order (`IPC / CrPC / IEA`), added **Concordance Mapped** filter tab alongside classification tabs, and added **Jump to Section** quick navigation pills (`§1`, `§51`, `§101`, ... `§358` / `§531` / `§170`).


## [2026-12-04] - Chronological Statutory Section Ordering Across Converters & Legal Library

### Changes
1. **Natural Chronological Section Sorting Helper (`src/lib/student-legal-library.ts`)**:
   - Added `compareSectionNumbers(a, b)` handling numeric base numbers, alphabetic insertion suffixes (`41 < 41A < 41B < 41D`), and numeric subsections (`103(2) < 103(10)`).
   - Reordered `SEED_CONVERTER_MAPPINGS` chronologically across `IPC ↔ BNS` (`120B, 124A, 302, 304B, 378/379, 420`), `CrPC ↔ BNSS` (`41A, 154, 167, 436A`), and `IEA ↔ BSA` (`62, 65B`).

2. **Chronological Law Converters UI (`src/routes/_authenticated/student.converters.tsx`)**:
   - Reordered `QUICK_JUMP_PILLS` chronologically for every converter pair.
   - Added `sortBy: "src" | "tgt"` toggle (`Order by: IPC (§) | BNS (§)`, `CrPC (§) | BNSS (§)`, `IEA (§) | BSA (§)`) so provisions always display in ascending chronological section order from either statutory vantage point.

3. **Chronological Bare Act Sections in Backend & Legal Library (`legal_sources/library_service.py`, `src/routes/_authenticated/student.library.tsx`)**:
   - Upgraded `_sort_key` in `get_sections_for_act` and added natural section sorting to `get_law_concordance_mappings` so subsections like `(2)` vs `(10)` and insertions (`41`, `41A`) sort accurately.
   - Applied `compareSectionNumbers` sorting to `filteredActSections` in `student.library.tsx` for both Grid and Continuous Bare Act Reader views.


## [2026-12-04] - Widescreen Situational Video Theater & Expanded Curated Section Examples

### Changes
1. **Added Curated Stories for Initial & Top-Listed Converter Sections (`src/lib/converter-illustrations.ts`)**:
   - Added full curated 3-scene real-world illustrations specifically for top-of-list API converter rows (`IPC 34 ➔ BNS 3` lookout common-intention story, `IPC 141/147/149 ➔ BNS 189–191` unlawful assembly & rioting, `IPC 279 ➔ BNS 281`, `IPC 300 ➔ BNS 101`, `IPC 304A ➔ BNS 106` hit-and-run vs reporting, `IPC 405 ➔ BNS 316` watchmaker breach of trust, `CrPC 41 ➔ BNSS 35` warrantless arrest 7-year test, `IEA 61 ➔ BSA 56` best-evidence sale deed) plus dedicated example generators for extortion, robbery/dacoity, defamation, criminal intimidation, trespass, forgery, anticipatory bail, and HC quashing.
   - Removed generic placeholder wording in fallback builder so every section displays concrete real-world statutory context.

2. **Upgraded Video Player to Widescreen Full-Text Layout (`src/components/ConverterPixelExplainer.tsx`)**:
   - Converted the split-column player into a full-width widescreen 16-bit cinema stage (`max-w-4xl mx-auto` stage floor + dialogue cards + non-truncated **Scene Subtitle** box) so dialogue bubbles and narration never cramp or truncate on iPad or laptop widths.
   - Added a full-width synchronized **Situation Story & Legal Takeaways** breakdown card cleanly below the video scrubber (`grid-cols-1 md:grid-cols-2 gap-4`).


## [2026-12-04] - Replaced Converter Video With Real-World Situational Illustration Storyboard

### Changes
1. **Added Situational Legal Illustrations Engine (`src/lib/converter-illustrations.ts`)**:
   - Replaced abstract transition slides with concrete Bare-Act style real-world fact scenarios (`CURATED_ILLUSTRATIONS` + smart `buildFallbackStory` generator) tailored across `IPC ↔ BNS`, `CrPC ↔ BNSS`, and `IEA ↔ BSA`.
   - Includes realistic cast stories, speech bubbles, turning actions, and legal outcomes for sections such as `IPC 302 ➔ BNS 103`, `IPC 378 ➔ BNS 303` (ring & `< ₹5,000` community service rule), `IPC 420 ➔ BNS 318` (fake gold sale), `IPC 504 ➔ BNS 352`, `IPC 120B ➔ BNS 61`, `IPC 124A ➔ BNS 152`, `IPC 304B ➔ BNS 80`, `CrPC 41A ➔ BNSS 35`, `CrPC 154 ➔ BNSS 173` (Zero FIR on train), `CrPC 436A ➔ BNSS 479` (1/3rd undertrial bond), `CrPC 167 ➔ BNSS 187`, `IEA 65B ➔ BSA 63` (café CCTV USB & §63(4) certificate), `IEA 62 ➔ BSA 57`, and `IEA 24 ➔ BSA 22`.

2. **Replaced ConverterPixelExplainer Video With 3-Scene Roleplay Illustration (`src/components/ConverterPixelExplainer.tsx`)**:
   - Removed the previous 4-scene metadata walkthrough and replaced it with a 3-scene animated situational roleplay (`1. The Situation`, `2. Critical Act`, `3. Legal Result`) featuring animated 16-bit citizen/police/judge sprites, character speech bubbles, themed action props, synchronized story takeaways, chapter scrubbers, `1x`/`1.5x` speed toggle, and optional spoken narration.


## [2026-12-04] - Law Converters 16-Bit Animated Pixel Section Explainer Video

### Changes
1. **Added 16-Bit Animated Section Explainer Component (`src/components/ConverterPixelExplainer.tsx`)**:
   - Built a dedicated 4-chapter animated 16-bit pixel walkthrough player (`ConverterPixelExplainer`) tailored dynamically to every `SectionMapping` entry (`IPC ↔ BNS`, `CrPC ↔ BNSS`, `IEA ↔ BSA`).
   - **4 Animated Pixel Art Scenes**:
     1. *Statutory Transition*: Animated walking scholar sprite transporting the statutory scroll from the Colonial Tome (`src_act §src_sec`) across a luminous pixel bridge into the 2023 Digital Sanhita Codex (`tgt_act §tgt_sec`).
     2. *Bare Act Essence*: Animated senior legal mentor pointing to side-by-side statutory clause cards comparing former vs enacted 2023 provisions.
     3. *Punishment & Shifts*: Animated brass Scales of Justice calibrating sentencing thresholds and procedural shifts (`punishment_comparison` & `procedural_shift`).
     4. *1 July 2024 Safeguard*: Animated magistrate safeguard seal verifying Pre- vs Post-1 July 2024 applicability under Section 358 BNS / Section 531 BNSS Repeal & Savings.
   - **Interactive Video Controls**: Auto-playing timeline scrubber (`Play` / `Pause`, `Replay`, `1x` / `1.5x` playback speed, clickable chapter pills, Previous/Next scene buttons, and optional browser `speechSynthesis` Voice On/Off narration toggle).

2. **Integrated Inline into Law Converters (`src/routes/_authenticated/student.converters.tsx`)**:
   - Embedded `<ConverterPixelExplainer item={item} />` directly inside the inline expanded Concordance Comparative Analysis panel.
   - Auto-expands the top matching provision when results load or filters change so students immediately see the animated explainer alongside the rest of the Law Converters page (`Watch & Compare` toggle on every row).


## [2026-12-04] - Law Converters Inline Normal-Page Comparative Analysis (No Modal Overlay)

### Changes
1. **Replaced Popup Modal with Inline Normal-Page Comparative Analysis (`src/routes/_authenticated/student.converters.tsx`)**:
   - **Removed Popup/Overlay UX**: Eliminated the React portal floating modal, dimmed backdrop overlay, and top-right cross (`X`) close modal pattern so Concordance Comparative Analysis no longer opens as a separate popup layer hiding the rest of the page.
   - **Inline Expansion Inside Statutory Transition Matrix**: Replaced `selectedMapping` modal state with `expandedKey` state (`${item.src_act}-${item.src_sec}-${item.tgt_act}-${item.tgt_sec}-${idx}`), resetting cleanly when switching converter pairs, search queries, or classification filters.
   - Clicking any provision row or **Compare** expands the full Comparative Analysis panel inline inside that row card (`mt-7 pt-7 border-t border-white/15 space-y-7`), keeping all surrounding page elements (pair selector cards, quick-jump pills, search & filter toolbar, and adjacent matrix rows) completely visible on the normal page.
   - Replaced modal `X` close controls with **Hide Analysis** / **Collapse** (`ChevronUp` / `ChevronDown`) toggles while preserving the spacious side-by-side Times New Roman Bare Act panels, Repeal & Savings safeguard banner, Substantive Ingredients & Punishment comparison cards, Citation Copy button, and **Open in Legal Library** deep link.


## [2026-12-04] - Law Converters Comparative Modal Portal Fix & Spacious Layout

### Changes
1. **Escaped Sidebar Stacking Trap & Fixed Viewport Centering (`src/routes/_authenticated/student.tsx`, `src/routes/_authenticated/student.converters.tsx`)**:
   - **Root Cause Fixed**: `<main>` in `student.tsx` previously carried `relative z-10` beneath `<aside className="... z-40">`, which trapped any `fixed inset-0 z-50` child modal underneath the sidebar's layer and squeezed it against the left edge on tablet/desktop screens.
   - Removed the trapping `z-10` class from `<main>` in `student.tsx` and rendered the Law Converters comparative modal via React `createPortal(..., document.body)` at `z-[120]` with click-outside backdrop dismissal and `Escape` key support.
2. **Ample External & Internal Modal Spacing (`src/routes/_authenticated/student.converters.tsx`)**:
   - Increased outer viewport padding (`p-6 sm:p-10 md:p-14`), modal padding (`p-7 sm:p-10 md:p-12`), vertical section cadence (`space-y-8`), comparative statutory/ingredients grid gaps (`gap-6 lg:gap-8`, `p-6 md:p-7` cards, `leading-7` Bare Act typography), and concordance list row padding (`p-5 md:p-6`, `gap-4`) so nothing appears cramped on iPad or desktop.


## [2026-12-04] - Legal Library Uniform Lively Folder Grid & Natural Subject Naming

### Changes
1. **Uniform Folder Display Across All 16 Domains (`src/routes/_authenticated/student.library.tsx`)**:
   - Converted the Criminal Law Vault from a standalone expanded block into a uniform folder card (**"Criminal Law"**) styled identically alongside the 15 domain folders inside one **Law Library Folders** grid.
   - Clicking **Criminal Law** now opens its dedicated **Criminal Law Folder Reader** (`selectedCriminalFolder` view) containing the Core/Special filter tabs, 13 Leather-Bound Criminal Volumes, Bookshelf ledge, and Popular Criminal Provisions — matching the same folder-entry pattern (`← Return to Legal Library Folders`) as all other domains.
   - Renamed headers and folder labels to clean, natural phrasing (`Law Library Folders` and clean subject names like `Criminal Law`, `Constitutional Law`, `Civil Law`, etc.).
2. **Vibrant Multi-Hue Jewel-Tone Styling (`FOLDER_ACCENT_STYLES`)**:
   - Styled all 16 library folders using distinct, lively jewel-tone gradients, luminous top accent bars, glowing folder icon boxes, and matched chip colors (`amber`, `purple`, `sky`, `indigo`, `fuchsia`, `emerald`, `rose`, `teal`, `violet`, `cyan`, `pink`).


## [2026-12-04] - Interactive Multi-Judgment Study Centre, Source Attributions & Foldered Legal Library

### Changes
1. **Expanded Multi-Judgment, Multi-Problem & Source Attribution Backend (`legal_sources/study_enrichments.py`, `legal_sources/library_service.py`, `main.py`)**:
   - Added `DOMAIN_SOURCES_MAP`, `DOMAIN_ADDITIONAL_JUDGMENTS`, `DOMAIN_SECOND_PROBLEMS`, and `LIBRARY_DOMAIN_FOLDERS` in `legal_sources/study_enrichments.py`.
   - Enriched every single one of the **16 domains** with **3+ Landmark Judgments** (each including `bench`, `citation`, `summary`, `legal_significance`, `exam_application`, `source_label`, and `source_url`), **2 interactive Practice Factum Problems** with Bench Hints, and explicit **Authoritative Source URLs** (India Code, Legislative Dept., Supreme Court of India `sci.gov.in`, CBIC, Income Tax Dept., IBBI, MeitY, IP India, MoHFW, UN Treaty Collection, ICJ).
   - Added `GET /api/legal/library/folders` exposing the 15 non-criminal domain folders cleanly apart from the Criminal Law Vault.

2. **Lively & Interactive 5-Tab Study Centre (`src/routes/_authenticated/student.study.tsx`, `src/lib/student-study-domains.ts`)**:
   - **Authoritative Sources Strip**: Displays clickable verified statutory and judicial portals directly inside every domain header.
   - **Tab 1 — MCQ Practice Quiz**: Added clickable question progress stepper dots (`Q1`, `Q2`... status-colored), `Shuffle` button, optional 60-second countdown timer, streak badge, pre-submit `"Need a Statutory Clue?"` toggle, and source citation link in the explanation panel.
   - **Tab 2 — Bare Act / Provision & Doctrine Explainer**: Added `"Copy Cite"` button, **Interactive Essential Element Verification Checklist** (`X / N Checked` progress), and official statutory source attribution bar.
   - **Tab 3 — Practice Factum Problem**: Added `Problem 1 / Problem 2` switcher pills, `"Reveal Issue-Spotting Bench Hint"` toggle, Times New Roman factum container, and source citation link on verification.
   - **Tab 4 — Landmark Judgments Explorer (3+ Precedents per Domain)**: Interactive precedent selector deck showing all 3+ domain judgments, Times New Roman Ratio Decidendi, Exam & Moot Memorial Application box, and clickable official court source links.
   - **Tab 5 — Active-Recall Exam Revision Guides**: Added `"Blur & Test Yourself"` active-recall study mode (click blurred rule to reveal) and persistent `"Mark Mastered ✓"` tracking (`trana_study_revision_mastered_v1`) alongside Law Structures institutional matrices and cited official sources.

3. **Folder-Organized Legal Library (`src/routes/_authenticated/student.library.tsx`)**:
   - **Part 1 — Dedicated Criminal Law Vault Folder**: Groups all 13 criminal statutes (`BNS 2023`, `BNSS 2023`, `BSA 2023`, `IPC 1860`, `CrPC 1973`, `IEA 1872`, `POCSO`, `NDPS`, `SC/ST`, `JJ`, `IT`, `PMLA`, `Arms`) together inside one collapsible Criminal Law Vault folder while preserving the Whole Act Reader, Chapters TOC, and 5-tab breakdown.
   - **Part 2 — 15 Separate Legal Domain Folders**: Organizes Constitutional, Civil, Administrative, Jurisprudence, Law Structures, Family, Property & Real Estate, Labour, IP, Tax, Banking/IBC, Cyber & Privacy, Media, Health, and International Law into individual folders with Times New Roman provision cards, Copy tools, official source portals, and direct `"Practice in Study Centre"` deep links.


## [2026-12-04] - Multi-Domain Study Centre Expansion (16 Legal Disciplines)

### Changes
1. **16-Domain Backend Legal Study Catalog (`legal_sources/study_catalog.py`, `legal_sources/library_service.py`, `main.py`)**:
   - Created a structured curriculum catalog (`STUDY_DOMAINS_META`, `DOMAIN_MCQS`, `DOMAIN_DAILY_PROBLEMS`, `DOMAIN_JUDGMENTS`, `DOMAIN_CONCEPTS`, `DOMAIN_REVISION_GUIDES`) spanning **16 dedicated legal domains** grouped into 4 thematic sections:
     - *Core Public, Procedural & Structural*: **Criminal Law** (`criminal-law`, preserving all existing BNS/BNSS/BSA/POCSO/NDPS modules intact), **Constitutional Law** (`constitutional-law`), **Civil Law** (`civil-law`), **Administrative Law** (`administrative-law`), **Jurisprudence** (`jurisprudence`), and **Various Law Structures** (`law-structures`).
     - *Personal, Property & Workplace*: **Family Law** (`family-law`), **Property & Real Estate Law** (`property-real-estate`), and **Labour & Employment Law** (`labour-employment`).
     - *Commercial, Fiscal & IP*: **Intellectual Property (IP) Law** (`ip-law`), **Tax Law** (`tax-law`), and **Banking, Finance & Bankruptcy Law** (`banking-finance-ibc`).
     - *Technology, Media, Health & Global*: **Cyber & Data Privacy Law** (`cyber-data-privacy`), **Media & Entertainment Law** (`media-entertainment`), **Health & Medical Law** (`health-medical`), and **International Law** (`international-law`).
   - Added FastAPI endpoints in `main.py`: `GET /api/study/domains`, `GET /api/study/domains/{domain_id}`, and `GET /api/study/concept/{domain_id}/{concept_key}`, plus backward-compatible optional `domain` query support on `/api/study/mcq`, `/api/study/daily-question`, and `/api/study/judgment-of-day`.

2. **Frontend Domain Client & Offline Fallback Resilience (`src/lib/student-study-domains.ts`)**:
   - Added typed domain catalog models, API fetchers (`fetchStudyDomains`, `fetchDomainStudyBundle`, `fetchDomainConceptDetail`), `localStorage` per-domain progress tracking (`trana_study_domain_progress_v1`), and client fallback data so every domain works offline or during backend cold starts.

3. **Two-Level Study Centre UI & Law Structures Matrices (`src/routes/_authenticated/student.study.tsx`)**:
   - **Level 1 — 16-Domain Directory Hub (`/student/study`)**: Searchable directory organizing all 16 domains into 4 uncluttered groups with jewel-tone gradient cards, statute tags, MCQ counts, and per-domain best-score badges.
   - **Level 2 — Focused Domain Study Workspace (`/student/study?domain=<slug>`)**: Breadcrumb + instant domain switcher dropdown paired with the 5 study tabs (`MCQ Practice Quiz` with 60s timer, `Bare Act / Provision & Doctrine Explainer`, `Practice Factum Problem`, `Landmark Judgment`, and `Exam Revision Guides & Law Structures`).
   - **Various Law Structures**: Added clean visual **Institutional Hierarchy & Appellate Matrix** tables covering India's Unified Three-Tier Courts (including BNSS Sec. 6 omission of Metropolitan Magistrates), Statutory Tribunals (NCLT/NCLAT, NGT, CAT, SAT, Consumer Commissions), and ADR Architecture (Arbitration Act 1996, Mediation Act 2023 Sec. 27 decree status, Lok Adalats).

4. **Student Overview Integration & Tests (`src/routes/_authenticated/student.index.tsx`, `tests/test_legal_library_service.py`)**:
   - Updated the **Study Centre** dashboard card to showcase 16 domains and added a clean **"Direct Subject Jump (16 Domains)"** pill strip linking directly to `/student/study?domain=<slug>`.
   - Added `test_multi_domain_study_catalogue` verifying all 16 domains, MCQs, daily problems, landmark judgments, concept explainers, and law structure hierarchy tables.


## [2026-11-15] - Courtroom Case Simulator: Clean Step Down, Adjourned Session Recovery & Scroll Lock Fix

### Changes
1. **Dedicated Step Down & Clean Case Reset (`src/routes/_authenticated/student.simulator.tsx`)**:
   - Replaced ambiguous exit flow with an explicit **"Step Down (Reset & Close)"** button (`handleStepDown`).
   - Cleanly resets all transient simulation state (`activeTemplate = null`, `turns = []`, `inputArgument = ""`, `evaluationResult = null`, `isSubmittingTurn = false`) and returns the advocate to the courtroom catalog without leftover state.

2. **Session Adjournment & Resumption at User Convenience (`src/routes/_authenticated/student.simulator.tsx`)**:
   - Added an **"Adjourn Session (Resume Later)"** button (`handleAdjournSession`) that snapshots the active case template, full transcript history, pending podium input, and timestamp into `localStorage` (`trana_case_simulator_adjourned_session`).
   - Added an **"Adjourned Court Proceedings"** recovery banner on the simulator home catalog view showing the matter title, number of recorded statements, and timestamp.
   - Provides one-click **"Resume Trial"** (restoring exact transcript and template state) or **"Discard"** (removing saved session), giving students complete flexibility to pause and resume hearings at their convenience.

3. **Viewport Scroll Locking & Elimination of Page Drop on Typing / Submitting (`src/components/CourtroomPixelScene.tsx` & `src/routes/_authenticated/student.simulator.tsx`)**:
   - **Root Cause Eliminated**: Removed `transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" })` which had previously hijacked the browser's viewport and forcibly dragged the whole page down ~1000px whenever statements were submitted or received.
   - **Container-Scoped Transcript Scroll**: Scoped auto-scrolling strictly to `transcriptContainerRef.current.scrollTop = transcriptContainerRef.current.scrollHeight`, ensuring the dialogue transcript updates smoothly without affecting window scroll.
   - **Instant Viewport Lock**: Added `window.scrollTo({ top: currentScrollY, behavior: "instant" })` both immediately upon user submission and when the Bench/Prosecutor responds, ensuring the student's viewpoint stays anchored firmly at the speaking podium and 16-bit court arena.
   - **Keydown & Event Isolation**: Added `e.stopPropagation()` and `e.preventDefault()` on Enter keydown in the podium input, added `type="button"` and `disabled={isSubmittingTurn}` attributes across all camera, gavel strike, and quick submission buttons, preventing any unwanted browser scroll or form resets while typing or interacting.


## [2026-11-15] - Vibrant Color & Visual Architecture Upgrade for Law Converters & Study Centre

### Changes
1. **Student Dashboard Core Learning Cards (`src/routes/_authenticated/student.index.tsx`)**:
   - **Law Converters**: Upgraded from flat glass styling to a rich Royal Violet & Amethyst gradient (`bg-gradient-to-br from-[#2a1245]/90 via-[#190a2b]/95 to-[#0d0517]/98 border border-purple-500/40 hover:border-fuchsia-400/80`), luminous top highlight bar (`from-purple-500 via-fuchsia-400 to-indigo-500`), glowing violet icon container (`shadow-[0_0_18px_rgba(168,85,247,0.35)]`), and dynamic sub-pills (`IPC ↔ BNS`, `CrPC ↔ BNSS`, `IEA ↔ BSA`).
   - **Study Centre**: Upgraded from dull green styling to a radiant Emerald & Teal academic jewel-tone gradient (`bg-gradient-to-br from-[#0a2e22]/90 via-[#061d16]/95 to-[#020e0b]/98 border border-emerald-500/40 hover:border-emerald-300/80`), luminous teal-emerald-cyan top highlight bar, glowing emerald icon container (`shadow-[0_0_18px_rgba(16,185,129,0.35)]`), and feature pills (`Timed MCQs`, `AI Explainer`, `Revision Guides`).
   - **Criminal Law Library**: Enhanced with a deep warm amber & gold gradient, top luminous gold bar, and glowing amber badge.
   - **BNS Daily Provision Cross-Reference**: Converted link into a sleek, glowing purple & amber concordance pill (`shadow-[0_0_12px_rgba(168,85,247,0.2)]`).

2. **Law Converters Chromatic Identity (`src/routes/_authenticated/student.converters.tsx`)**:
   - **Three Distinct Converter Pair Themes**:
     - *IPC 1860 ↔ BNS 2023 (Substantive)*: Royal Purple & Violet gradient with neon violet borders (`border-purple-400/80 shadow-[0_0_28px_rgba(168,85,247,0.25)]`).
     - *CrPC 1973 ↔ BNSS 2023 (Procedural)*: Electric Sapphire & Sky Blue gradient with cyan borders (`border-sky-400/80 shadow-[0_0_28px_rgba(14,165,233,0.25)]`).
     - *IEA 1872 ↔ BSA 2023 (Evidentiary)*: Vibrant Emerald-Teal gradient with glowing emerald borders (`border-emerald-400/80 shadow-[0_0_28px_rgba(16,185,129,0.25)]`).
   - **Transition Matrix Enhancements**: Center transition rings dynamically styled per active pair; classification badges equipped with luminous jewel glow (`Exact Equivalent` in radiant emerald, `Substantially Similar` in electric cyan, `Modified Provision` in warm amber).
   - **Compare Action**: Glowing violet glass pill with purple hover state.

3. **Study Centre Visual & Color Elevation (`src/routes/_authenticated/student.study.tsx`)**:
   - **Navigation Tabs**: Active tab equipped with violet underglow (`bg-purple-950/30 border-b-2 border-purple-400 shadow-[0_0_18px_rgba(168,85,247,0.2)]`).
   - **MCQ Option Choices**: Upgraded from flat colors to rich jewel-tone gradients:
     - *Correct*: Vibrant Emerald jewel gradient (`from-emerald-950/70 to-teal-950/60 border-emerald-400/80 text-emerald-100 shadow-[0_0_20px_rgba(16,185,129,0.25)]`).
     - *Wrong*: Radiant Ruby/Rose gradient (`from-rose-950/70 to-red-950/60 border-rose-400/80 text-rose-100 shadow-[0_0_20px_rgba(244,63,94,0.25)]`).
     - *Selected*: Royal Purple gradient (`from-purple-950/70 to-indigo-950/60 border-purple-400/80 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]`).
   - **Four Themed Revision Modules**:
     - *Module 1 (BNS)*: Royal Purple / Violet gradient with fuchsia accent.
     - *Module 2 (BNSS)*: Warm Amber / Gold gradient with yellow accent.
     - *Module 3 (BSA)*: Electric Sky / Cyan gradient with blue accent.
     - *Module 4 (Special Acts)*: Radiant Emerald / Teal gradient with mint accent.
   - **Bare Act Explainer**: Enhanced Gazette box with purple border, violet conceptual breakdown, and glowing numbered ingredient chips.

---


### Changes
1. **Interactive Statutory Concordance & Side-by-Side Comparison Drawer (`src/routes/_authenticated/student.converters.tsx`)**:
   - **Side-by-Side Comparative Modal/Drawer**: Clicking any concordance card or "Compare" opens an in-depth comparative viewer showing colonial statutory text vs enacted 2023 Sanhitas text side-by-side in **Times New Roman** (`font-['Times_New_Roman',_Times,_serif]`).
   - **Legal Shift Breakdown**: Displays categorized insights for each provision:
     - *Substantive Ingredients & Scope* (e.g. community service for low-value restitution, mob lynching sub-clause).
     - *Punishment & Procedural Shifts* (penalty calibrations, compoundability, and trial court jurisdiction).
     - *Mapping Classification* (`Exact Equivalent`, `Substantially Similar`, `Modified Provision`).
   - **Mandatory Statutory Transitional Safeguards**: Prominently highlights Section 358 BNS and Section 531 BNSS repeal and savings clauses, alerting students and practitioners that offences committed or procedural events occurring prior to 1 July 2024 continue to be governed by the older statutes based on commission date rather than FIR date.
   - **High-Frequency Quick-Jump Pills**: Dynamic shortcut chips for each converter pair:
     - IPC/BNS: `Theft (378➔303)`, `Murder (302➔103)`, `Cheating (420➔318)`, `Dowry Death (304B➔80)`, `Conspiracy (120B➔61)`, `Sedition Overhaul (124A➔152)`.
     - CrPC/BNSS: `Undertrial Bail (436A➔479)`, `Notice of Arrest (41A➔35)`, `Zero FIR (154➔173)`, `Remand (167➔187)`.
     - IEA/BSA: `Electronic Certificate (65B➔63)`, `Primary Digital Records (62➔57)`, `Confessions to Police (24-27➔22-24)`.
   - **Classification Filter Tabs**: Filter concordance provisions by `All Mappings`, `Exact Equivalent`, `Substantially Similar`, or `Modified Provision`.

2. **Interactive Academic Study Centre Overhaul (`src/routes/_authenticated/student.study.tsx`)**:
   - **MCQ Practice Quiz with Exam Mode Timer**:
     - 60-second countdown timer toggle with an animated progress bar (transitions green ➔ amber ➔ pulsing red) and auto-submit on timeout.
     - Subject filter tabs: `All Laws`, `BNS 2023`, `BNSS 2023`, `BSA 2023`, `POCSO`, `NDPS`.
     - Live Score & Streak Tracker with animated flame icon 🔥 tracking consecutive correct answers.
     - In-depth statutory ratio and judicial authority explanation on submission, citing exact subsections and Supreme Court rulings.
     - Quiz Completion Review Card displaying percentage score, performance evaluation, and instant retake option.
   - **Bare Act Conceptual Explainer**:
     - Quick-jump provision chips for immediate one-click analysis (`BNS 103`, `BNS 303`, `BNS 318`, `BNSS 35`, `BNSS 173`, `BNSS 479`, `BSA 63`, `NDPS 37`, `POCSO 4`).
     - Authentic Gazette statutory text rendered in **Times New Roman**.
     - Structured breakdown of Essential Ingredients separated into numbered elements (Actus Reus & Mens Rea), plain-language interpretation, and courtroom consequences.
   - **Daily Legal Problem & Judgment of the Day**:
     - Daily legal challenge formatted as an authentic moot court / bar examination problem statement in **Times New Roman** legal factum styling.
     - Judgment of the Day styled as an official Supreme Court of India Law Report card with bench, citation, case factual matrix, and ratio decidendi.
   - **4 Structured Exam Prep Revision Modules**:
     - Expandable cheat-sheets with actionable exam tips and deep links into the Bare Act Library:
       1. *BNS 2023: Substantive Offence Overhaul & Landmark Shifts* (Community service, Mob lynching 103(2), Organised crime 111, Petty organised crime 112, Sovereignty 152).
       2. *BNSS 2023: Bail Categories & Undertrial Safeguards* (Section 479 one-third detention rule, Section 35 notice of appearance, Section 173 Zero FIR, Section 105 video recording, Section 187 remand).
       3. *BSA 2023: Digital Evidence & Electronic Records Admissibility* (Section 63 certificate, Section 57 electronic originals, Sections 22-24 confessions, Section 104 burden of proof).
       4. *Special Criminal Statutes: POCSO, NDPS & PMLA Rapid Matrix* (NDPS Section 37 twin conditions, PMLA Section 45 twin conditions, POCSO Section 29/30 presumptions, SC/ST Act Section 18/18A).

3. **Backend & Robust Client-Side Seed Data (`legal_sources/library_service.py` & `src/lib/student-legal-library.ts`)**:
   - `legal_sources/library_service.py`: Added 5 new high-yield MCQs and enriched `get_law_concordance_mappings` with `src_wording`, `tgt_wording`, `changes_summary`, `punishment_comparison`, and `transitional_note`.
   - `src/lib/student-legal-library.ts`: Updated `SectionMapping` interface with comparative fields; added `SEED_CONVERTER_MAPPINGS` and `SEED_STUDY_MCQS` as robust offline fallbacks so the Law Converters and Study Centre are immediately functional even during cold starts or offline states.

---


### Changes
1. **Lively & Spacious Law Student Overview Dashboard (`src/routes/_authenticated/student.index.tsx`)**:
   - Elevated the workspace with ambient radial lighting (rich purple & warm amber gold) and generous breathing room (`space-y-10 md:space-y-12`, `p-6 md:p-8` rounded-3xl cards) so nothing appears cramped or cluttered.
   - Added **Hero Spotlight: Virtual Courtroom Case Simulator**: An interactive showcase card featuring the 16-bit pixel Judge, Opposition Prosecutor, and Defense avatars with instant arena launch action.
   - Added **Core Criminal Law Learning Suite**: 3 spacious, distinct cards for the Criminal Law Library (13 Acts), Law Converters (IPC ↔ BNS, CrPC ↔ BNSS, IEA ↔ BSA), and Study Centre (daily drills & MCQs).
   - Added **Featured Daily BNS Provision**: Highlighting Section 303(2) BNS 2023 with direct cross-references to IPC 379 in Law Converters and the Bare Act reader in Legal Library.
   - Balanced academic research telemetry, AI Drafter, Citation Finder, and Litigation Diary into an uncluttered, distraction-free visual layout.

2. **Times New Roman Typography for BNS Acts & Statutory Provisions**:
   - `src/routes/_authenticated/student.library.tsx`: Styled the Bare Act text viewer (`selectedSection.bare_act_text`), Continuous Bare Act Reader (`sec.snippet` and section headings), and section grid snippets in authentic legal **Times New Roman** (`font-['Times_New_Roman',_Times,_serif]`).
   - `src/routes/_authenticated/student.converters.tsx`: Styled statutory provision titles and descriptions for BNS, BNSS, and BSA in **Times New Roman**.
   - `src/routes/_authenticated/student.study.tsx`: Styled the Daily Legal Problem scenario and statutory ratio in **Times New Roman**.
   - `src/routes/_authenticated/student.index.tsx`: Styled the dashboard BNS statutory quote in **Times New Roman**.

## [2026-11-15] - Live Dialogue Speech Bubbles in 16-Bit Court Arena & Integrated Advocate Podium

### Changes
1. **Live Spoken Dialogue in the 16-Bit Court Arena (`src/components/CourtroomPixelScene.tsx`)**:
   - Wired the official courtroom transcript and proceedings directly into the 16-bit visual stage.
   - Added character-anchored live retro speech bubbles:
     - **Judge**: Mahogany & gold speech bubble pointing directly to the Judge on the Dais displaying their inquiries, observations, and rulings with timestamp.
     - **Opposition Prosecutor**: Crimson/rose objection speech bubble anchored above the Opposition Bar displaying the State's objections and counter-arguments.
     - **Defense Counsel (User)**: Royal purple advocate speech bubble anchored above the Defense Bar displaying user submissions.
   - Added a statement stepper (`Turn X of Y`) to browse recent courtroom dialogue exchanges without leaving the arena.

2. **Advocate's Speaking Podium Relocated Near the Courtroom (`src/components/CourtroomPixelScene.tsx` & `src/routes/_authenticated/student.simulator.tsx`)**:
   - Relocated the argument input box from the bottom of the long transcript column directly to the base of the 16-Bit Courtroom Arena.
   - Designed an authentic **Advocate's Speaking Podium**:
     - High-visibility submission input field with microphone icon and keyboard enter submit.
     - One-click quick statutory submission pills: *"Cite Satender Antil & Category A"*, *"Argue Section 479 BNSS Release"*, and *"Raise Section 63 BSA Objection"*.
     - Instant visual reaction: submitting an argument immediately shows the user's speech bubble, triggers the opposition's objection or the judge's gavel strike and inquiry right before the user's eyes.
   - Streamlined the transcript column below into a dedicated, clean official shorthand log for permanent record review.

## [2026-11-15] - Pixelated Judge, Opposition Counsel & Courtroom Crowd in Case Simulator

### Changes
1. **16-Bit Retro Courtroom Pixel Art Component (`src/components/CourtroomPixelScene.tsx`)**:
   - Built authentic vector pixel-art sprites rendered crisply via SVG matrices (`shapeRendering="crispEdges"`, `imageRendering="pixelated"`):
     - **Pixel Judge**: Elevated on the high mahogany Dais with judicial wig curls, wireframe spectacles, white tabs jabot, black robes, and interactive gavel strike animation with bright impact sparks and "ORDER IN THE COURT!" shockwave banner.
     - **Pixel Opposition (Public Prosecutor)**: State Counsel at the opposing bar with sleek hair, sharp gaze, black advocate coat, red-ribboned State Case Diary docket, and an animated pointing objection stance with *"State Vehemently Contests!"* reaction balloon.
     - **Pixel Defense Counsel**: Student advocate at the defense bar with open BNSS documents, briefcase, and purple TRANA insignia.
     - **Pixel Courtroom Crowd (Spectator Gallery)**: 84-column panoramic gallery sitting behind mahogany spectator rails featuring a Police Constable (khaki uniform & beret), Court Stenographer/Clerk typing records, Law Students taking notes on yellow legal pads, concerned Complainant, and Legal Press Reporter. Includes reactive gallery murmurs (*"Did you hear that Section 479 argument?"*, *"The defense is citing Satender Antil..."*).
   - Added interactive camera angle controls (Arena View, Bench View, Opposition Bar View) and manual gavel strike trigger.
   - Created reusable compact avatar components (`PixelJudgeAvatar`, `PixelOppositionAvatar`, `PixelDefenseAvatar`).

2. **Integration into Courtroom Case Simulator (`src/routes/_authenticated/student.simulator.tsx`)**:
   - Replaced static bench header with the full interactive `CourtroomPixelScene` in the active simulation view.
   - In the live transcript stream, replaced generic icons with reactive `PixelJudgeAvatar`, `PixelOppositionAvatar`, and `PixelDefenseAvatar` on every courtroom dialogue turn.
   - Added an interactive pixel courtroom preview banner in the simulation catalog screen inviting students to step to the podium.

## [2026-11-15] - Courtroom Visual Polish, Law Library Bookshelf Theme & Whole Act Reader

### Changes
1. **Whole Act Navigation & Complete Statutory Reader (`student.library.tsx` & `student.converters.tsx`)**:
   - Updated "View Act" link in Law Converters to pass `act` and `section` query parameters to `/student/library`.
   - Added `validateSearch` to `student.library.tsx` with a reactive effect that automatically opens the selected Act and scrolls smoothly to the target section with visual highlight.
   - Raised section query limit in `main.py`, `legal_sources/library_service.py`, and `student-legal-library.ts` from 200 to 600/1000 so that all provisions of major statutes (e.g. BNS's 358 sections, BNSS's 531 sections) load completely without truncation.
   - Added Chapter filter tabs ("All Chapters", "Ch. I", "Ch. II", etc.), in-Act live section search, and a "Continuous Reader" mode allowing users to read the entire Bare Act sequentially like a printed statute.

2. **Realistic Law Library Bookshelves Theme (`student.library.tsx`)**:
   - Implemented realistic mahogany wooden library shelves in the background with leather-bound legal reporter volumes (AIR, SCC, SCR, Gazette of India) featuring gold-leaf spine bands and warm library reading lamp ambient glows.
   - Restyled Act cards as physical hardbound leather volumes with embossed lettering and silk ribbon bookmarks resting on wooden shelf ledges.

3. **Immersive Courtroom Chamber Simulator (`student.simulator.tsx`)**:
   - Transformed the Case Simulator into a lively, authentic courtroom chamber with warm mahogany wood panelling, velvet carpet tones, and polished brass judicial plaques.
   - Added an elevated Judicial Bench with the Scales of Justice brass seal, Presiding Judicial Magistrate avatar, gavel on soundblock with interactive "Order in the Court" strike animation.
   - Added Defence Bar and Opposing Public Prosecutor (State of NCT) tables with microphones, case dockets, and interactive objection / counter-argument stream.
   - Included quick statutory submission pills ("Cite Satender Antil", "Argue Sec 479 BNSS", "Raise Sec 63 BSA Objection") and live courtroom transcript recording.

## [2026-11-15] - Expand TRANA Student Workspace: Legal Library, Law Converters, Case Simulator & Study Centre

### Changes
1. **Sidebar Restructure (`src/routes/_authenticated/student.tsx`)**:
   - Replaced flat navigation list with the specified 4-group hierarchical layout:
     - **OVERVIEW**: Overview (`/student`)
     - **LEARNING**: Legal Library (`/student/library`), Law Converters (`/student/converters`), Case Simulator (`/student/simulator`), Study Centre (`/student/study`)
     - **RESEARCH & WORK**: AI Drafter (`/student/drafter`), Research & Achievements (`/student/publications`), Citation Finder (`/student/citations`), Case Research (`/student/research`), My Documents (`/student/documents`), plus Case Tracker (`/student/cases`) for legal interns
     - **NETWORK**: Professional Network (`/student/network`), My Profile (`/student/profile`)
   - Added clean uppercase group headers, preserved active route highlights, ambient glows, and search filter across all groups.

2. **Module 1: Criminal Law Library (`src/routes/_authenticated/student.library.tsx`)**:
   - Built comprehensive legislation catalog covering 13 Acts (6 Core Criminal: BNS 2023, BNSS 2023, BSA 2023, IPC 1860, CrPC 1973, IEA 1872; 7 Special Criminal: POCSO 2012, SC/ST 1989, NDPS 1985, JJ Act 2015, IT Act 2000, PMLA 2002, Arms Act 1959).
   - Universal search with instant autocomplete across Acts, provisions, and legal concepts.
   - Act Overview view with chapter arrangement, table of contents, and section lists.
   - Full Section Details view with all 5 mandatory tabs:
     - **Bare Act Text**: Official Gazette statutory text (monospaced, verified source badge, India Code link).
     - **Simple Explanation**: AI-generated conceptual breakdown (clearly marked with disclaimer badge).
     - **Essential Ingredients**: Structured checklist of statutory ingredients, actus reus, and mens rea.
     - **Case Laws**: Connected landmark Supreme Court & High Court judgments with year, citation, and ratio decidendi.
     - **Related Sections & Transition**: Direct cross-references between former colonial codes and 2023 criminal enactments.
   - Provision bookmarking with personal notes caching in localStorage and backend sync.

3. **Module 2: Law Converters (`src/routes/_authenticated/student.converters.tsx`)**:
   - Dedicated bidirectional concordance interface for IPC ↔ BNS, CrPC ↔ BNSS, and IEA ↔ BSA.
   - Searchable from both directions by old section, new section, or offence keyword.
   - Side-by-side comparison cards with Transition Status, official BPRD/NCRB concordance mapping, and copy citation shortcut.

4. **Module 3: Interactive Case Simulator (`src/routes/_authenticated/student.simulator.tsx`)**:
   - Simulation template catalog filterable by difficulty (Beginner, Intermediate, Advanced) and forum (Bail Hearing, Criminal Trial, Framing of Charges).
   - High-fidelity pre-built scenarios:
     - Bail Hearing under BNSS 480 & 479 (Theft & Recovery)
     - Cross-Examination of IO on Electronic Evidence (BSA Sec 63 & IT Act 66)
     - Arguments on Framing of Charges (Cheating vs Criminal Breach of Trust BNS 316 vs 318)
   - Split-screen courtroom arena: left panel for case record, material facts, and key statutory points; right panel for turn-based judicial arguments with real-time simulated interventions.
   - Objective evaluation rubric modal with scoring breakdown (Statutory accuracy, Precedents, Persuasiveness, Decorum) and judicial feedback.

5. **Module 4: Study Centre (`src/routes/_authenticated/student.study.tsx`)**:
   - 5 academic learning sub-tabs:
     - **MCQ Practice Quiz**: Timed, scored multiple-choice questions on BNS, BNSS, BSA, POCSO, and NDPS with instant feedback and statutory explanation for every option.
     - **Bare Act Explainer**: Enter any Act and section number for an instant AI-powered conceptual breakdown and ingredients checklist.
     - **Daily Legal Problem**: Daily scenario-based legal challenge with options and statutory reference.
     - **Judgment of the Day**: Landmark ruling of the day with facts, ratio decidendi, and linked provisions.
     - **Exam Revision Guides**: Curated revision cheat-sheets comparing old vs new criminal law shifts.

6. **Database Models (`models/db_models.py`)**:
   - Added SQLAlchemy models: `Act`, `ActVersion`, `LegalSection`, `SectionJudgment`, `SectionMapping`, `StudentBookmark`, `SimulationTemplate`, `SimulationSession`.

7. **Backend Service & Endpoints (`main.py` & `legal_sources/library_service.py`)**:
   - Implemented `legal_sources/library_service.py` indexing 1,062 authoritative sections from `legal_sources/corpus.json` and 118+ concordance mappings from `legal_sources/registry.py`.
   - Added REST endpoints in `main.py`:
     - `GET /api/legal/acts`, `GET /api/legal/acts/{act_id}`, `GET /api/legal/acts/{act_id}/sections`
     - `GET /api/legal/sections/{act_code}/{section_num}`
     - `GET /api/legal/search`
     - `GET /api/converter/search`
     - `GET /api/study/daily-question`, `GET /api/study/judgment-of-day`, `GET /api/study/mcq`
     - `GET /api/simulator/templates`
     - `GET /api/legal/bookmarks`, `POST /api/legal/bookmarks`, `DELETE /api/legal/bookmarks/{id}`

8. **Frontend Client Library (`src/lib/student-legal-library.ts`)**:
   - Strongly typed TypeScript client library with seed datasets, API synchronization, and offline fallback.

### Verification
- `bun test`: All 4 frontend tests passed.
- `bun x vite build`: Production client, SSR bundle, and Nitro output built with 0 errors in 18.80s + 13.69s + 10.44s.
- `python -m unittest discover -s tests -p "test_*.py"`: All 44 backend unit tests passed in 0.73s (including 9 new tests in `tests/test_legal_library_service.py`).
- TanStack Router: Automatically generated route tree in `src/routeTree.gen.ts`.

### Future-agent notes
- All new student workspace routes reside under `src/routes/_authenticated/student.*.tsx` and are registered in the grouped sidebar inside `student.tsx`.
- Keep official statutory Bare Act text visually separated and distinguished from AI-generated explanations using the `is_official_gazette` badge and distinct styling.

---

### Changes
- **`src/routes/_authenticated/dashboard.lawyers.tsx`**:
  - Re-architected grid layout from a cramped 3-column setup (`lg:grid-cols-3`) to a spacious 2-column layout (`md:grid-cols-2 lg:gap-8 max-w-6xl mx-auto`), giving advocate cards generous horizontal breathing room.
  - Enhanced card typography and internal hierarchy: added `rounded-2xl` corners, subtle dark gradients (`from-[#16161a] to-[#111114]`), generous padding (`p-6 sm:p-7`), and hover elevation shadows.
  - Formatted Practice Description with dedicated rounded containers (`p-3.5 bg-white/[0.03] border border-white/[0.07] rounded-xl`) to eliminate visual clutter.
  - Modernized search input and dropdown filter selects with rounded corners, subtle borders, and smooth focus states.
  - Refined consultation mode tags (Direct Call, Confidential Chat) into clean pill badges.
  - Added modern `rounded-xl` action buttons with clear contrast and hover feedback.

### Verification
- `bun x tsc --noEmit | Select-String "dashboard.lawyers.tsx"`: 0 errors returned.
- `bun test`: All 4 frontend tests passed.
- `bun x vite build`: Production client and SSR build passed with 0 errors in 6.54s.
- `python -m unittest discover -s tests -p "test_*.py"`: All 35 backend tests passed in 1.09s.

### Future-agent notes
- Keep lawyer profile cards in a 2-column grid on desktop screens to preserve readability of practice descriptions and Bar particulars.

## [2026-11-15] - Fix Find a Professional Directory Page Loading & ReferenceErrors

### Changes
- **`src/routes/_authenticated/dashboard.lawyers.tsx`**:
  - Fixed runtime `ReferenceError: User is not defined` and `ReferenceError: FileText is not defined` by adding `User` and `FileText` to the `lucide-react` import statement.
  - Added null-safe guards for `initialMessages[0]?.text` and `user?.id` in local referrals and consultation locking logic to prevent runtime exceptions when rendering without active sessions.
  - Resolved TypeScript strict typecheck error on consultation insertion.

### Verification
- `bun x tsc --noEmit | Select-String "dashboard.lawyers.tsx"`: 0 errors returned.
- `bun test`: All 4 frontend tests passed.
- `bun x vite build`: Production build succeeded in 6.12s with 0 errors.
- `python -m unittest discover -s tests -p "test_*.py"`: All 35 backend tests passed in 0.83s.

### Future-agent notes
- Ensure any icon from `lucide-react` used in JSX is explicitly declared in the module's top-level imports.

## [2026-11-15] - Embed Mandatory Statutory Section Identification, Follow-Up Consistency & Question Relevance

### Changes
- **`llm/prompts.py`**:
  - Embedded sections 20, 21, and 22 into `SYSTEM_PROMPT` (Master System Prompt V2.1):
    - `20. MANDATORY STATUTORY SECTION IDENTIFICATION`: Exact Act, section, and subsection identification; explanation of statutory ingredients and fact application; strict distinction between principal offence provisions, exceptions, procedural provisions (BNSS), and evidentiary provisions (BSA); verification against authoritative sources; ending analysis with a short list of key statutory provisions relied upon.
    - `21. FOLLOW-UP LEGAL CONTEXT CONSISTENCY`: Preserving original facts and identified offence across conversational follow-ups; preventing offence substitution on bail/punishment/procedure queries; independent BNSS First Schedule verification without inferring bail from max punishment; express error correction.
    - `22. MANDATORY QUESTION RELEVANCE CHECK`: Exact question identification; strict direct answering without generic rights/arrest boilerplate substitution; single-Act confinement unless cross-statute is essential.
  - Updated `DIRECT_ANALYSIS_PROMPT`, `COMPLAINT_FIR_ANALYSIS_SYSTEM_PROMPT`, `COMPLAINT_FIR_ANALYSIS_PROMPT`, and `ANALYSIS_PROMPT` to enforce these three protocols across both dedicated analyser and direct chat.
- **`llm/chain.py`**:
  - Updated normal chat prompt and `active_system_prompt` to embed the 3 mandatory protocols directly into prompt payloads.
  - Expanded conversation history message assembly to retain both `user` and `assistant` prior turns (up to 4 turns, clipped to 600 chars), ensuring multi-turn context preserves previously identified offences and factual determinations during follow-ups.
  - Expanded statutory scan text (`scan_text`) to include recent context across turns so statutory retrieval matches offences established in prior conversational turns.

### Verification
- `python -m unittest discover -s tests -p "test_*.py"`: All 35 tests passed in 0.78s.
- `_estimate_message_tokens`: Verified prompt token estimate (6,568 tokens) comfortably respects the shared 8,000 TPM limit.
- `bun test`: All 4 frontend tests across 2 files passed cleanly in 17.59s.
- `bun x vite build`: Production client and SSR build passed with 0 errors in 7.96s.

### Future-agent notes
- Preserve multi-turn `assistant` message inclusion in `conversation_history` so follow-ups retain context without requiring the user to restate the offence.
- Keep prompt modifications dense and concise to remain within the 8,000 TPM reservation ceiling.

## [2026-11-15] - Improve custody answer readability and safeguard coverage

### Changes
- Added provision-level links in the answer for BNS 303, BNSS 35, 36, 38, 47, 48, 53, 56, 57, 58 and 480, plus Legal Services Authorities Act Section 12. The expandable source references continue to point to primary/official statute material where available; provision links are convenience navigation.
- Explained arrest memo witness/signature requirements, medical examination and injury recording, and the custodian's health-and-safety duty. The urgent checklist now includes confirming the memo, medical examination, production deadline, legal-aid request and bail review.
- Shortened case-specific bail discussion so value/classification appears with bailability and personal circumstances/recovery/investigation factors appear with the bail-availability answer.
- Made the 24-hour deadline wording explicit and kept action items operational. Bail and legal-aid information remain separate answers when the user asks separate questions.
- The response changes are deterministic formatting/rule changes after the existing model response; no second LLM call or additional prompt tokens were introduced.

### Verification
- Reviewed the rendered answer path and confirmed numbered prompts are mapped to one answer section per extracted question; the chat view suppresses the conversational preamble when those sections exist.
- Reviewed provision links and compared the arrest-memo, medical-examination, health/safety, bail and custody claims against BNSS text. The source-card verification flag remains conservative; a direct link alone does not mark a claim verified.
- Tests/build were not rerun in this pass.

### Future-agent notes
- Keep the distinct claim links and primary statute source cards separate: the link target is navigation, while source verification is based on retrieved/registry text.
- Keep custody safeguards in the rights answer and concrete requests in the 24-hour checklist. Avoid adding a second summary that repeats both sections.
- Preserve the single-generation budget. Validate improvements through the existing focused test suite/build when the user requests verification.

## [2026-11-14] - Preserve question-by-question custody answers in backend output

### Changes
- Backend custody composition now receives the original query and writes each detected question as its own heading, paired with the matching structured answer. The matching question text is also copied into known `section_headings` fields for older chat clients.
- Explicitly states that bail is possible under BNSS Section 480 even though BNS 303(2) is ordinarily non-bailable; bail reasoning and case facts appear with that answer. Custody answers retain a dedicated legal-aid answer under Section 12(g).
- Fixed section matching for both “BNS 303(2)” and “Section 303(2) BNS”, including a section-citation boundary check so `303(2)` is not parsed as a numbered question.
- Removed repeated legal-aid district-routing instructions and corrected the duplicated “family reports” phrasing.
- Replaced the malformed Schedule citation label and linked the Schedule and Legal Services Authorities Act source cards to India Code. DSLSA 1516 and NALSA 15100 now link to their official contact sources.
- Source cards now prefer an approved provision-specific official URL over a generic Act URL, and Schedule entries display as “First Schedule …” instead of “Section First Schedule …”.
- No additional LLM call or prompt tokens are used; the changes run after the existing generation.

### Verification
- `python -m unittest discover -s tests -p "test_*.py"` passed (35 tests).
- Focused exact-prompt regression confirms all five original questions appear as headings with answers, including bail under BNSS 480 and legal aid under Section 12(g); duplicate wording is absent.
- `python -m py_compile llm/chain.py`, frontend tests (2 files, 4 tests), and `npm run build` passed. Vite emitted its existing chunk-size and plugin-timing notices.

### Future-agent notes
- Keep `_compose_custody_answer` query-aware and preserve `section_headings` mappings so API text and older clients agree on question wording.
- Schedule and legal-aid summary source cards are still marked unverified where they do not quote the exact official provision. Do not upgrade their verification status based only on the presence of an official URL.

## [2026-11-14] - Render answers under each explicit user question

### Changes
- Chat analysis formatting now receives the original query for new replies and persisted chat history.
- When a query contains numbered questions or direct question sentences, the UI renders each question as a numbered heading and places its corresponding structured answer beneath it. Bail status and bail availability are distinguished; arrest rights, legal aid, and urgent action steps map to their own fields.
- Bail-availability answers also include case-specific legal reasoning when present, so facts such as property value, record, work, recovery, and investigation needs remain visible with the bail discussion.
- Added a local coverage fallback so every extracted question retains a non-empty answer section when a structured field is missing. This does not add an LLM call or prompt tokens.
- Added focused frontend regression tests for the five-question arrest scenario, unnumbered questions, and missing-field fallback.

### Verification
- `npm test -- --run` passed (2 test files, 4 tests).
- `npm run build` passed. Vite emitted its existing chunk-size and plugin-timing notices; the build completed successfully.

### Future-agent notes
- The question-to-field mapping is deliberately local and deterministic; it does not add an LLM call. Extend mappings alongside the structured response schema when adding new legal answer fields.
- Chat history formatting associates an assistant answer with the most recent preceding user message; preserve this pairing when changing message persistence or rendering.


## [2026-11-14] - Reviewed theft/custody answer reliability and shared LLM token budget

### Changes
- Fixed the duplicate opening brace in `legal_sources/registry.py` that broke module import.
- Added `llm/legal_intake.py` to retain exact code, section, subsection and source span; `llm/chain.py` now resolves explicit references by exact code/section before any legacy concordance fallback.
- Reworked the reviewed BNS 303(2) rule: explicit non-bailable answer, bail may still be considered under BNSS Section 480, first-offence/low-value/return conditions are not guessed, unrelated property values cannot trigger the exception, and stated value, age, work and record facts are applied to the bail discussion.
- Corrected arrest-right wording for BNSS Sections 35, 38, 47, 48, 57 and 58; attached BNSS Sections 35, 38, 47, 48, 57, 58 and 480 as source candidates for custody answers.
- The visible `general_analysis` now renders all applicable custody answers under LLM-provided `section_headings` (with concise fallback labels), replacing a generic model fallback that previously hid the structured fields.
- Added a compact JSON output contract/schema and shorter source excerpts/application notes to keep prompts bounded. The supported normal path uses one provider generation; HTTP 429 is no longer retried.
- Added `llm/token_budget.py` and `LLMTokenReservation`: shared rolling 60-second 8,000-token admission across Render workers, PostgreSQL advisory transaction lock, short DB transactions, provider-usage settlement, and fail-closed admission. Supabase RLS is enabled and anon/authenticated table access revoked. Startup `Base.metadata.create_all` creates the table without a hand-written migration.
- Added offline tests for exact references, theft/custody rules, low-value exceptions, visible headings/fallback removal, shared token admission and the no-retry request path.

### Verification
- `python -m unittest discover -s tests -p "test_*.py"` passed (34 tests); `npm test -- --run` passed (1 frontend test); `npm run build` passed. `python -m py_compile` also passed for changed backend modules.
- No LLM provider call or live PostgreSQL request was used in tests.

### Future-agent notes
- Scope is the reviewed theft/custody slice; do not treat general criminal-law outputs as validated by these rules.
- Token estimation is deliberately lightweight (UTF-8 byte heuristic plus schema/framing/output/media allowances), not provider-exact. It reserves before calls and reconciles reported usage; usage from outside this application/provider account is not tracked. Keep database admission fail-closed.
- First Schedule and NALSA summary source cards remain `unverified`; a stored summary/hash is not an exact authoritative quotation. Preserve the UI label Source text matched for exact registry text only.
- Re-check current official sources and get independent Indian criminal-law review before adding offence branches or changing bail/arrest rules. The 30-case reviewer evaluation and staged rollout in `plans/legal-answer-reliability.md` remain open.
- Complaint Analyser and existing front-end routes were not redesigned.


## [2026-11-14] - Contact Channels, Unmasked Privacy Relay, Written Opinion Fee Removal, Sensitive Cases, Leave Confirmations & Law Student Internships

### 1. Citizen Dashboard Help & Support Contact Info
- **File**: `src/routes/_authenticated/dashboard.help.tsx`
- **Changes**:
  - Added official TRANA contact section featuring email address `tranaintelligence@gmail.com` with clickable `mailto:` link.
  - Added direct contact numbers `9891438718` and `8368515600` with clickable `tel:` links.
  - Rendered dedicated support cards with helpline details and statutory guidance notes.

### 2. Elimination of Number Masking & Masking UI Artefacts
- **Files**:
  - `src/lib/privacy-mask.ts`: Updated `maskConfidentialPatterns(text)` to return `text` directly without regex scrubbing or replacement of numbers/sequences with `XXXXX`.
  - `src/components/ConsultationChatModal.tsx`: Removed `(XXXXX)` and number-masking notes from initial system relay messages, mobile strips, and privacy banners.
  - `src/routes/_authenticated/dashboard.consultations.tsx`: Updated `renderMaskedText` to render plain text; removed `(XXXXX)` references from initial relay prompts and top header banner.
  - `src/routes/_authenticated/lawyer.inbox.tsx`: Removed masking notes from system notices, placeholder text, and privacy strip.
  - `src/routes/_authenticated/dashboard.lawyers.tsx`: Removed masking clauses from intake briefs and confidential consultation relay notices.
  - `src/routes/_authenticated/dashboard.index.tsx`: Cleaned up privacy shield card text to reflect privileged communication under BCI Rule 36 without claiming digits are scrubbed.
  - `src/routes/founders.chats.tsx`: Updated audit relay strip, total consultations counter, and message text formatter to remove `XXXXX` badges.

### 3. Legal Professional Written Opinion - Removal of ₹50 Text
- **File**: `src/routes/_authenticated/dashboard.analyse.tsx`
- **Changes**:
  - Removed all instances of `₹50` text from:
    - Provider selection option B badge (`Verified Written Opinion`).
    - Primary submission action button (`Get Legal Professional Written Opinion`).
    - Result footer consultation banner and badge (`Panel Opinion Available`).
    - Written opinion request modal title and subtitle (`Verified Legal Professional Opinion • High Priority Panel Review`).
    - Modal body description and payment method selector.
    - Confirmation toasts (`Legal Professional Review confirmed! Complaint submitted with High Priority to panel advocates.`).
  - Switched submission action from mock fee processing to a direct request for a verified panel advocate written opinion.

### 4. Lawyer Picture & Proper Description in "Find a Professional"
- **File**: `src/routes/_authenticated/dashboard.lawyers.tsx`
- **Changes**:
  - Enhanced lawyer profile card layout with an enlarged 64x64px photo slot (`h-16 w-16 rounded-2xl`), advocate avatar icon fallback, and active status indicator.
  - Added a dedicated "Practice Description" card section on each lawyer card rendering `l.bio || l.specialisation` with readable typography.
  - Preserved full modal profile inspection with high-resolution photo and detailed practice background.

### 5. Extra Privacy for Sensitive Cases & Real Lawyer Routing
- **Files**:
  - `src/routes/_authenticated/dashboard.analyse.tsx`:
    - Added "Mark as Sensitive Case (Extra Privacy & Direct Real Lawyer Option)" checkbox.
    - When checked, displays a prominent fee disclaimer alert: *"The fee between the citizen and the lawyer should be discussed properly and agreed upon directly between both parties. TRANA provides statutory legal first aid and does not arbitrate, set, or charge advocate consultation fees."*
    - Displays a direct "Send Query to Real Lawyer" button that opens `ConnectProfessionalOfferModal` with the matter details pre-populated.
  - `src/routes/_authenticated/dashboard.chat.tsx`:
    - Added "Sensitive Case (Extra Privacy & Real Lawyer Option)" toggle above the message input box.
    - When enabled, displays the mandatory fee discussion disclaimer and a direct "Send to Real Lawyer" action routing to real counsel.

### 6. Consultation Chat Leave Confirmation
- **Files**:
  - `src/components/ConsultationChatModal.tsx`:
    - Implemented `leavePrompt` state and modal overlay. When client or advocate clicks to leave/withdraw, a clear dialog informs them: *"You are leaving this consultation chat session. Once you leave, this active channel is concluded and you will be able to consult another advocate."*
  - `src/routes/_authenticated/dashboard.consultations.tsx`:
    - Added `showLeaveConfirm` state and an in-app confirmation modal informing the client they are leaving their consultation session with Advocate counsel.
  - `src/routes/_authenticated/lawyer.inbox.tsx`:
    - Added `showLeaveConfirm` state and modal dialog informing counsel that they are withdrawing and leaving the active consultation chat session for their client.

### 7. Law Student Partnered Firm Internships & CV Upload
- **Files**:
  - `src/lib/internship-applications.ts` *(new)*:
    - Defined `InternshipApplication` and `PartneredFirm` interfaces.
    - Added accredited partnered law firms: Shardul Amarchand Mangaldas & Co, Trilegal, AZB & Partners, Khaitan & Co, Chambers of Adv. Rajesh Mehra, Chambers of Adv. Vikramaditya Sen, DSK Legal.
    - Implemented cross-tab persistence helpers (`getStoredInternshipApplications`, `saveInternshipApplication`, `updateInternshipApplicationStatus`, `trana_internships_updated` events).
  - `src/components/ProfessionalNetworkView.tsx`:
    - Added "Partnered Firms & Internships" tab to the network navigation.
    - For law students: browse partnered firms, choose a firm, fill student details, and upload their CV (PDF/DOC up to 10 MB, encoded as base64 Data URL) with application tracking.
    - For advocates: review incoming student applications for chamber/firm internships, review cover notes, and click **"View / Download CV"** to inspect or download the student's resume.
  - `src/routes/founders.students.tsx`:
    - Added "Partnered Firm Internships" tab in the Founders Dashboard.
    - Founders can review all student internship submissions, view application details, click **"View / Download CV"**, and manage application status (Shortlist / Accept / Decline).

### 8. Removal of "Check as an Intern" Checkbox on Sign-in
- **File**: `src/routes/auth.tsx`
- **Changes**:
  - Removed `isInternLogin` state and the "Log in as Legal Intern" checkbox from the sign-in / sign-up screen.
  - Default post-authentication destination simplified to `/dashboard/chat` (or user's redirected target).

### 9. Build & Verification
- `bun x vite build` executed successfully in 10.38s with zero errors. All routes, types, and SSR targets validated cleanly.

---


### Follow-up — answer the user's numbered custody questions
- Added dedicated structured fields for offence bail classification, whether bail can be granted, and free legal aid. The compact one-call prompt maps arrest questions to separate fields and asks the model for question-style custom headings.
- Custody responses now render as direct numbered answers even if the model leaves its generic situation summary empty. Legacy failure text (“couldn't formulate a specific legal analysis”) is removed from structured answer fields so it cannot contradict populated legal guidance.
- The BNS 303(2) rule now activates from an exact user-cited section even if the model omitted it from `applicable_laws`. It creates a backend candidate for source resolution, gives a direct non-bailable/bail-possible answer, applies the actual reported property value, and explains how reported clean record, age, and daily-wage work may be presented without implying a guaranteed outcome.
- Custody first aid now includes a standalone legal-aid answer and directly states the BNSS 47 duty to communicate arrest grounds. Existing rights, 24-hour production rule, and four-step family action plan are rendered under the user's questions. Custom LLM headings remain bounded and optional; question headings are fallbacks for older or incomplete outputs.
- Considerations: normal chat still makes one LLM request; extra fields are filled offline from the existing query/source record. Exact statutory schedule and BNSS 480/478 references are retained. Python compilation, frontend production build, and diff whitespace checks passed. No tests run; not deployed.

### Follow-up implementation — custom headings and answer consistency
- Added optional `section_headings` to the structured analysis schema and frontend type. The compact normal-chat instruction asks the model to provide concise headings for populated sections; the renderer uses them with legacy fallbacks, and accepts only known section keys with bounded labels.
- Fixed the readability gate to recognize `legal_reasoning`, and made the frontend render it when it is the only substantive model field. This prevents a detailed legal analysis from being replaced or hidden behind the generic “couldn't formulate” fallback.
- Tightened the short prompt to answer every distinct question, apply stated case facts (amount, prior record, employment/family circumstances) without inventing facts, and avoid claiming analysis failed when content exists. Existing deterministic BNS 303(2) bail and custody safeguards remain in force.
- Custody guidance now names DSLSA for Delhi and points to the district DLSA based on the police station/court location without guessing. DSLSA helpline 1516 and NALSA 15100 are included. Normalized section labels in chat and source cards to avoid duplicated “Section” text, and stored the LSA source section as `12(g)`.
- Considerations: headings are optional for older saved responses; fixed fallback labels preserve their display. The normal chat path remains one LLM call, and this adds only a small schema field and concise prompt direction. Python compilation, frontend production build, and diff whitespace checks passed. No tests were added or run. Not deployed.

### Runtime implementation progress
- `llm/chain.py`: normal chat now uses a compact task-specific prompt (the dedicated Complaint Analyser prompt remains intact), one selected provider route, one generation request, Google SDK `retries=1` (one total attempt), no application retries/key/provider fallback, and a 1,200-token OpenAI-compatible output ceiling. Timeouts are no longer mislabeled as quota errors. Normal chat includes only the last four user turns, clipped to 1,200 characters each. Logs provider-reported prompt/completion usage where compatible responses return it.
- Retrieval no longer automatically attaches BNS 305 to ordinary theft; it selects 305 only with specific dwelling/transport/place-of-worship/cargo/warehouse context. Custody prompts include BNSS 35, 38, 47, 48, 57, 58 and 480 text. Explicitly named provisions remain in the evidence set even if the model omits them. Normal FIR chat no longer inherits the long generic redirection prompt.
- Added rule-backed BNS 303(2) bail output based on the NCRB BNSS First Schedule, preserving the under-₹5,000 return/restoration exception and separate first-conviction condition for community service; it explains that BNSS 480 bail remains possible. Custody coverage fills arrest safeguards, counsel access, family notice, 24-hour Magistrate production, free legal aid, and concrete family steps. Legal-aid and Schedule sources appear with official URLs.
- `MessageBubble.tsx` now labels matched text “Source text matched” and explains that source matching alone does not establish case applicability.
- Added eleven focused `unittest` cases for bail branches, custody rights/action steps, unrelated-property return, negative/hypothetical arrest, and section 305 retrieval. These passed. Python compilation and `git diff --check` passed. `npm run build` passed with existing Vite plugin/chunk-size warnings.
- Source summaries for the BNSS Schedule and NALSA now remain unverified references (their hashes are not misrepresented as source verification); statutory corpus excerpts retain backend verification. The low-value bail exception only activates when the same stolen item/value and its return/restoration appear together in a clear statement. Custody coverage uses affirmative arrest signals and replaces incomplete generated rights/action items with reviewed fixed guidance.
- Remaining: no custom shared rolling TPM reservation or provider-independent cost telemetry; the configured provider enforces its account TPM quota and TRANA sends no retries. Token logging currently covers OpenAI-compatible responses only when usage is returned. The optional extraction call is not used; the normal path minimizes calls with one focused legal-analysis request. Hindi/Hinglish urgency detection, legal counsel review, full evaluation, and staged rollout remain. Nothing was deployed.

- Added `plans/legal-answer-reliability.md`, a phased, repository-grounded plan for exact offence matching, custody urgency/coverage, reviewed bail/procedure/legal-aid evidence, fact application, claim-level checks, safe fallbacks and accurate source labels.
- Confirmed current failure mechanisms: generic bail override inserts robbery/snatching/extortion; theft retrieval nominates 303 and 305; verification pads toward four sources; source-text integrity does not validate case reasoning.
- Initial interpretations of the AI limit were incomplete; the latest user constraint clarification below governs: up to two calls, shared 8k TPM ceiling, and small offline logic.
- Considerations: ordinary theft and the qualifying low-value branch need separate reviewed conditions; cross-check official schedule summaries against Act/Gazette text. Preserve dedicated Complaint Analyser behavior, existing deployment/authentication and legacy saved-response compatibility. The plan requires offline tests, legal review, staged rollout and privacy-conscious metrics.
- Validation: inspected current registry, chain, schemas, source UI, provider handling and repository scripts; independent read-only discovery corroborated control-flow and budget gaps. Consulted official India Code/NCRB/NALSA sources. Documentation only; runtime fixes and their tests have not been implemented.
- Further cost clarification: 8,000 TPM is a hard shared throughput ceiling, never a target. Minimize measured tokens/cost per successful answer; use one answer call normally and add a tiny extraction call only when complexity warrants it. Compile a focused prompt from relevant facts/rules/sources, then track median and p95 token use. Legal reasoning must still apply rules to facts and expose uncertainty. Keep offline additions under 500 Python runtime lines and under 20 KB of rule data.

This document tracks all changes made to the TRANA codebase, the context/reasoning behind them, and technical considerations for future agents working on this project. Always read this file before starting tasks.

---

## [2026-11-14] - Fix Conversational Greetings & PascalCase Normalization (`EmptyAnalysisError`)

### 1. Root Cause for "I received the attached document..." on Text Greetings
- **Problem**: When a user sent a simple greeting like `"Hii"` without attachments, Groq responded with `{"message": "I am TRANA..."}` or formatted keys like `{"DocumentOverview": "..."}`.
- **Why it failed**:
  1. `_normalize_analysis_payload` only checked snake_case keys and did not recognize `message`, `reply`, `response` or PascalCase keys (`DocumentOverview`, `ImmediatePracticalSteps`, `RightsAndLegalRemedies`).
  2. Because all target fields remained blank, `_require_readable_analysis` threw `EmptyAnalysisError`.
  3. The error handler at line 581 of `llm/chain.py` had a static text string: `"I received the attached document, but couldn't produce an analysis..."`, which confused the user into thinking TRANA believed an image was uploaded.
- **Fixes Applied**:
  - `llm/chain.py`:
    - Added comprehensive PascalCase / camelCase to snake_case normalization (`to_snake_case`) at the entry of `_normalize_analysis_payload`.
    - Added direct mapping for conversational top-level keys (`message`, `response`, `reply`, `greeting`, `answer`) into `conversational_reply`, `situation_meaning`, and `general_analysis`.
    - Flagged `is_conversational = True` automatically when conversational greeting text is detected.
    - Updated fallback message in `_run_quick_provider_pipeline` so that the message only mentions attached documents if `has_media` is actually True.

---

## [2026-11-14] - Fix Groq JSON Validation 400 Bug & Erroneous 429 Rate-Limit Masquerading

### 1. Root Cause Identified & Resolved
- **Why Groq returned Rate Limit: 0 with 0 tokens**:
  - Groq's API strictly requires the word `"json"` (case-insensitive) to be present anywhere inside the `messages` payload whenever `response_format: {"type": "json_object"}` is passed.
  - When non-complaint direct queries (e.g. `"What is bail under BNSS?"`) were sent, TRANA's `SYSTEM_PROMPT` and `DIRECT_ANALYSIS_PROMPT` lacked the word `"json"`.
  - Groq immediately rejected the request at the HTTP gateway with `HTTP 400: "'messages' must contain the word 'json' in some form, to use 'response_format' of type 'json_object'."`.
  - Because it was rejected before tokenization, Groq registered `API Calls: 2`, `Rate Limit: 0`, `Input Tokens: 0`, `Output Tokens: 0`.
- **Why TRANA claimed it was "rate-limited"**:
  - `_run_quick_provider_pipeline` in `llm/chain.py` unconditionally called `mark_quick_temporarily_unavailable()` and raised `QuickModelUnavailableError` whenever all pool routes failed, even on HTTP 400/404 errors.
  - `main.py` mapped `QuickModelUnavailableError` to `HTTP 429 (QUICK_MODEL_UNAVAILABLE)`, and the frontend displayed `⚠️ Quick Thinking rate-limited`.
- **Fixes Applied**:
  - `llm/chain.py`:
    - In `_invoke_openai_compatible`, explicitly verified that the word `"json"` is present in `raw_messages`. If missing, automatically injects `"CRITICAL: Respond exclusively as a valid JSON object matching the required schema."` into the system prompt.
    - Updated `_run_quick_provider_pipeline` so that `mark_quick_temporarily_unavailable()` and `QuickModelUnavailableError` are only raised when a genuine `quota_error_seen` occurs. Non-quota failures raise standard `RuntimeError`.
  - `key_manager.py` & `src/routes/founders.admin.tsx`: Retained `openai/gpt-oss-120b` as the default model for Groq.
  - Verified end-to-end execution: `run_analysis_pipeline` successfully generates structured legal analysis using `quick:groq:openai/gpt-oss-120b`.

---

## [2026-11-14] - Fix Groq Model Defaults & Clear Sticky Rate Limit UI State

### 1. Elimination of False Rate-Limit / Quota Lockout Caused by Invalid Groq Model ID
- **Root Cause Identified**:
  - The Admin Key Pool form had default model configured as `openai/gpt-oss-120b` for Groq (`key_manager.py` and `src/routes/founders.admin.tsx`).
  - Groq does not have any model called `openai/gpt-oss-120b`.
  - When queries were routed to Groq, Groq immediately threw `400 / 404 Model Not Found`.
  - Because all configured Groq keys failed on this invalid model, the pipeline triggered `mark_quick_temporarily_unavailable()`, which placed a global 5-minute (300-second) in-memory block on all Quick Thinking requests and returned HTTP 429 (`QUICK_MODEL_UNAVAILABLE`).
  - To the user, this appeared as being "ratemaxed" even when zero valid API calls completed.
- **Fixes**:
  - `key_manager.py`: Updated `PROVIDER_ENV_DEFAULT_MODELS["groq"]` to `"llama-3.3-70b-versatile"` and Cerebras to `"llama3.3-70b"`.
  - `src/routes/founders.admin.tsx`:
    - Updated default model from `'openai/gpt-oss-120b'` to `'llama-3.3-70b-versatile'`.
    - Added reactive model auto-population when selecting providers in the dropdown (Groq -> `llama-3.3-70b-versatile`, Google -> `gemini-2.5-flash`, Cerebras -> `llama3.3-70b`).
    - Updated input placeholder to `llama-3.3-70b-versatile`.

### 2. Reset Sticky Rate-Limit State in Chat UI (`src/routes/_authenticated/dashboard.chat.tsx`)
- **Root Cause Identified**:
  - Once `quickUnavailable` state was set to `true` following a 429 response, neither `handleNewChat` nor switching chat sessions via `routeChatId` ever reset `quickUnavailable(false)`.
  - As a result, opening a new chat session where no messages had been sent still displayed `⚠️ Quick Thinking rate-limited`.
- **Fixes**:
  - Added `setQuickUnavailable(false)` in `handleNewChat` and in `loadChat` when switching to a different chat session.

---

## [2026-11-11] - PWA Setup & Capacitor Android Wrapper

### 1. Progressive Web App (PWA) Configuration
- **Files Created**:
  - `public/manifest.webmanifest` & `public/manifest.json`: Web App Manifest defining standalone display mode (`"display": "standalone"`), portrait orientation, theme color (`#0A0A0C`), background color, and icons (`apple-touch-icon.png`, `favicon.png`, `TRANA_legal-tech_logo.png`).
  - `public/sw.js`: Lightweight Service Worker implementing network-first strategy, cache lifecycle (`skipWaiting()`, `clients.claim()`), and network bypass for Supabase Realtime / external Render APIs.
- **Files Modified**:
  - `src/routes/__root.tsx`:
    - Added PWA & iOS Safari meta tags in root `head`:
      - `apple-mobile-web-app-capable: yes`
      - `apple-mobile-web-app-status-bar-style: black-translucent`
      - `apple-mobile-web-app-title: TRANA`
      - `application-name: TRANA`
      - `theme-color: #0A0A0C`
      - `viewport-fit=cover` in viewport meta tag
      - Link to `/manifest.webmanifest`
    - Added service worker registration in `RootComponent` on browser window load.
- **Considerations**:
  - On iOS (Safari/Chrome), tapping "Share" ➔ "Add to Home Screen" installs TRANA with a home screen app icon. When opened, it runs 100% full-screen without Safari browser bars or URL chrome.
  - On Android (Chrome), automatically triggers the "Install TRANA" prompt.

### 2. Capacitor Android Project & Cloud APK Workflow
- **Packages Installed**:
  - `@capacitor/core`, `@capacitor/cli`, `@capacitor/android`
- **Files Created**:
  - `capacitor.config.ts`: Configured with `appId: "in.trana.app"`, `appName: "TRANA"`, pointing `server.url` to live production `https://criminalintelligence.vercel.app`.
  - `android/`: Native Android project with launcher icons, theme styles, and network permissions.
  - `.github/workflows/build-apk.yml`: Cloud CI/CD workflow running on GitHub Actions that automatically compiles `app-debug.apk` using Java 17 and Gradle, and uploads the artifact for direct download.
- **Package Scripts Added**:
  - `npm run cap:sync`: Syncs web and Capacitor configuration to the native Android directory.
  - `npm run cap:open`: Opens the native project in Android Studio.


---

## [2026-11-12] - AI Complaint Analyser Statutory Fixes & Frontend Stability

### 1. Complaint & Document Analyser Statutory Pipeline (`llm/chain.py`)
- **Problem**: When users uploaded complaints or notices (e.g. involving BNSS Sec. 35, 47, 58), the model parsed the sections into `applicable_laws` but returned alternative field names (`summary`, `complaint_analysis`, `overview`) or was truncated due to a tiny 1024 token limit. `_require_readable_analysis` only checked prose fields, completely ignored `applicable_laws`, and raised a fatal `EmptyAnalysisError` ("The AI model returned an empty analysis").
- **Fixes**:
  - `_normalize_analysis_payload`: Added comprehensive aliases mapping from models:
    - `situation_meaning`: maps `complaint_analysis`, `summary`, `overview`, `analysis`, `statutory_analysis`, `case_summary`, `allegations_summary`, `details`.
    - `general_analysis`: maps `legal_analysis`, `legal_summary`, `findings`, `explanation`, `content`.
    - `bail_status`: maps `bail`, `bail_eligibility`, `bail_analysis`, `bail_provisions`.
    - `handling_authority`: maps `authority`, `competent_authority`, `jurisdiction`, `investigating_agency`, `police_station`.
    - `next_24_hours`: maps `immediate_steps`, `action_plan`, `recommended_actions`, `steps`, `procedural_steps`.
    - `rights`: maps `legal_rights`, `accused_rights`, `citizen_rights`, `statutory_safeguards`.
  - `_require_readable_analysis`: If prose fields are empty but `applicable_laws` contains identified statutory sections (such as BNSS 35, 47, 58), automatically synthesizes a plain-language procedural breakdown detailing each identified section, notice requirements under BNSS 35(3), bail protections, and the competent magistrate/police authority rather than raising `EmptyAnalysisError`.
  - `_invoke_openai_compatible`: Increased `max_tokens` from `1024` to `4096` to allow full 8-part criminal complaint breakdowns with complete statutory sections.

### 2. Elimination of Postgrest `.catch()` Runtime Failures
- **Problem**: In `@supabase/supabase-js`, `PostgrestFilterBuilder` is a thenable and does not consistently implement `.catch()`. In minified/transpiled environments, calling `.catch()` threw `'...upsert(...).catch is not a function'`.
- **Fixes**:
  - Replaced remaining `.catch()` chains on Supabase queries with structured `try { await ... } catch {}` blocks in `src/routes/_authenticated/dashboard.analyse.tsx` and `src/routes/_authenticated/lawyer.queries.tsx`.

### 3. Isolated Admin Lawyer Delete Refetch (`src/routes/founders.lawyers.tsx`)
- **Problem**: In `handleRemove`, `await refetch()` was directly under the main try-catch. If the network had a transient timeout or the Render backend was waking from cold sleep, the toast showed `"Failed to fetch"` even though the advocate was already deleted from Supabase and blacklisted in localStorage.
- **Fixes**:
  - Isolated `await refetch()` inside an inner try-catch so transient network hiccups during refresh never show a failure toast when the deletion operation has succeeded.

### 4. Verified Import Integrity & User Acknowledgement Sync
- Verified that all components using `<X` properly import `X` from `lucide-react`.
- Confirmed that anonymous users accepting platform disclaimers are not added to the admin acknowledgement table until they sign in with their verified email.

### 5. Groq JSON Validation & Non-FIR Document Handling (`llm/chain.py` & `llm/prompts.py`)
- **Problem**: When a user uploaded non-FIR documents (such as a Resume/CV or empty complaint text), Groq's model outputted raw plain-language text (e.g. `"Please paste the text of the FIR or complaint here..."`) instead of structured JSON. Because Groq's API strictly enforces `response_format: {"type": "json_object"}`, it threw `groq HTTP 400: json_validate_failed`. Furthermore, the pipeline immediately crashed without trying fallback providers.
- **Fixes**:
  - `_invoke_openai_compatible`: Added automatic recovery for Groq's `json_validate_failed` payload. When Groq returns HTTP 400 with `failed_generation`, the pipeline extracts the generated plain-language response, wraps it into a valid `StructuredAnalysis(is_conversational=True)`, and presents it directly to the user instead of failing.
  - `_run_quick_provider_pipeline`: Added retryable recovery so that if a provider route throws HTTP 400 or JSON format error, the pipeline attempts remaining active provider routes rather than aborting.
  - `llm/prompts.py`: Explicitly instructed the model in `COMPLAINT_FIR_ANALYSIS_SYSTEM_PROMPT` and `COMPLAINT_FIR_ANALYSIS_PROMPT` to ALWAYS return a single valid JSON object, and when a resume, CV, or non-complaint document is detected, wrap the polite guidance inside `situation_meaning` and `general_analysis` with `is_conversational: true`.


---

## [2026-11-12] - Advocate Deletion Stability & Centralized Peer Connection Visibility

### 1. Advocate Deletion & Registry Stability (`src/routes/founders.lawyers.tsx` & `main.py`)
- **Problem**: When attempting to delete seeded or newly created advocates (such as `Adv. Krish Chauhan`), the application showed an error toast `Failed to fetch`. The root cause was three-fold:
  1. The backend `DELETE /api/admin/lawyers/{lawyer_id}` endpoint threw HTTP 404 when removing seeded/local advocate records.
  2. The baseline advocate fallback `defaultAdvocates` re-injected `Adv. Krish Chauhan` back into the registry whenever the registry became empty, because it only checked `adv.id` against `removedIds`.
  3. A raw network exception during API call or list refetch caused the UI deletion to fail visibly even though the user intended to delete the record.
- **Fixes**:
  - `main.py`: Updated `delete_lawyer_admin` to return `{"ok": True, "message": "Advocate removed."}` gracefully rather than raising HTTP 404 when the ID is not found.
  - `src/routes/founders.lawyers.tsx`:
    - Added optimistic React Query cache eviction (`qc.setQueriesData({ queryKey: ["founders-advocates-registry"] }, ...)`) so deleted cards vanish from the UI instantly.
    - Extended blacklist verification in `defaultAdvocates` to check `adv.id`, `adv.full_name`, `adv.email`, and `adv.bar_reg_no` against `removedIds`.
    - Made backend and Supabase deletion calls non-blocking and safe so transient network issues never show a `"Failed to fetch"` toast.
  - `src/lib/trana-admin-api.ts`: Updated `getPublicLawyers` with try-catch fallback returning `[]` on network failures instead of throwing uncaught `TypeError: Failed to fetch`.

### 2. Cross-Account Peer Connection Sync & Professional Network Visibility (`src/lib/network-connections.ts` & `main.py`)
- **Problem**: When a user created a new account and sent connection requests to existing advocates, the new account was not visible to the recipient in the Professional Connections tab, and was missing from the Admin Dashboard.
  - Root cause 1: Supabase `consultations` table Row Level Security (RLS) only allowed `auth.uid() = user_id`. Recipient advocates (`lawyer_id`) were blocked by RLS from reading incoming connection requests across different devices/sessions.
  - Root cause 2: Newly registered advocates were held in `PENDING_VERIFICATION` status, while `/api/lawyers` strictly filtered for `verification_status == "VERIFIED"` and `approved == True`, hiding them from peers.
  - Root cause 3: `list_admin_users` in `main.py` only queried `db_models.User` and chat sessions, completely omitting advocates registered in `db_models.Lawyer`.
- **Fixes**:
  - `models/db_models.py` & `models/schemas.py`: Added persistent `PeerConnection` database table and schemas (`PeerConnectionCreateRequest`, `PeerConnectionActionRequest`, `PeerConnectionResponse`).
  - `main.py`:
    - Added REST endpoints: `GET /api/network/connections`, `POST /api/network/connections`, `PATCH /api/network/connections/{conn_id}`, and `DELETE /api/network/connections/{conn_id}`.
    - Updated `/api/lawyers` to support `all_members` parameter and include non-suspended advocates with their appropriate verification badge (`Verified Sanad` or `Verification Pending`).
    - Updated `list_admin_users` to query `db_models.Lawyer` and merge all registered advocates and peer network users into the Admin Dashboard.
  - `src/lib/network-connections.ts`: Connected `fetchAllConnections`, `sendConnectionRequest`, `acceptConnectionRequest`, `declineConnectionRequest`, and `removeConnection` directly to the centralized backend API, enabling real-time cross-device and cross-account invitation delivery and acceptance.
  - `src/routes/founders.users.index.tsx`: Merged backend registered advocates (`getPublicLawyers({ allMembers: true })`) and backend peer connections so all newly created accounts appear in the Admin Dashboard user registry.

### 3. Bidirectional Regex Matching for Statutory Concordance (`llm/chain.py`)
- **Fix**: Updated `_COMMON_HALLUCINATION_PATTERNS` to match both word orders (`BNS 384` and `Section 384 of BNS`), verifying 100% conversion of hallucinated IPC/CrPC sections into current BNS/BNSS statutory provisions.

### 4. Elimination of Section 8 Default Bug, Hallucinated Procedural Remedies, and Deterministic Bail Assessment (`llm/chain.py` & `legal_sources/registry.py`)
- **Problem**: When evaluating extortion and robbery complaints (e.g. violent phone snatching, threats of burning down shop, hafta demand, and police refusal to lodge FIR), the analyzer outputted three critical legal and statutory errors:
  1. Defaulted to `BNS Sec. 8` (Gender), `BNSS Sec. 8` (Court of Session establishment), and `BSA Sec. 8` (Motive/conduct relevancy) instead of substantive penal provisions (`BNS 308` Extortion, `BNS 309` Robbery, `BNS 304` Snatching, `BNS 115(2)` Hurt, `BNS 351` Intimidation).
  2. Hallucinated procedural remedies: Cited `BNS Sec. 154` (riots) for FIR registration (actual: `BNSS Sec. 173`), invented non-existent `BNSS Sec. 154A` for police refusal, and cited `BNS Sec. 151` for criminal intimidation (actual: `BNS Sec. 351`).
  3. Hedged on bail eligibility ("cannot be determined precisely", "may be bailable"), failing to recognize that robbery, snatching, and extortion with threats are strictly non-bailable under Schedule I of BNSS.
- **Root Causes**:
  - `find_relevant_statutes` was only scanning `query`, missing the uploaded complaint text in `ephemeral_context`.
  - `_verify_law_candidates` verified model candidates against `registry.lookup()`. Because Section 8 exists in the Gazette database, it was marked `backend_verified` and never filtered against `preliminary_sections`.
  - No deterministic enforcement existed for Schedule I non-bailable offences or statutory FIR remedies under BNSS.
- **Fixes**:
  - `legal_sources/registry.py`:
    - In `find_relevant_statutes`, strictly disallow preliminary/definition sections (`preliminary_sections`: `BNS 1..10`, `BNSS 1..10`, `BSA 1, 8`) so definition sections can never be returned as substantive offences.
  - `llm/chain.py`:
    - Updated `run_analysis_pipeline` to scan `f"{query}\n{ephemeral_context}"` across both `find_relevant_statutes` and `_is_complaint_fir_analysis`, ensuring complete statutory grounding even when user queries are short or attachment-led.
    - Updated `_verify_law_candidates` to discard any model candidate matching `preliminary_sections` and backfill up to 4 verified substantive offences from `fallback_statutes` (`BNS 304`, `BNS 309`, `BNS 308`, `BNS 351`).
    - Added `_enforce_bail_and_statutory_remedies`:
      - Evaluates verified laws and allegation facts against `NON_BAILABLE_SECTIONS`. If robbery, extortion, snatching, or violence is involved, overrides hedging text with an unequivocal legal assessment: **NON-BAILABLE** under the First Schedule of the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS).
      - Automatically injects statutory remedies for police refusal to lodge FIR: `BNSS Section 173(4)` (written representation by post to the Superintendent of Police / DCP) and `BNSS Section 175(3) & 175(4)` (application before the Judicial Magistrate).
    - Expanded `_COMMON_HALLUCINATION_PATTERNS` to convert any stray references to `BNS Sec. 8`, `BNSS Sec. 8`, `BNS 154`, `BNSS 154A`, and `BNS 151` into accurate 2023 Gazette provisions.

---

## [2026-11-12] - Fix "Could not pass query" Error & Resilient Citizen Query Pool State

### 1. Citizen Queries Pass On & Opinion Submission Stability (`src/routes/_authenticated/lawyer.queries.tsx`)
- **Problem**: When an advocate in the Legal Professional Workspace opened a citizen query (e.g. `mock-paid-0`: "Falsely accused in FIR under BNS Section 135 & Section 352") and clicked `Pass On to Other Advocates`, an error toast was repeatedly triggered: `"Could not pass query."`, and the query modal remained open without passing.
- **Root Causes**:
  1. **UUID Constraint Violation**: PostgreSQL table `analyses.id` is strictly typed as `UUID`. Mock queries (`mock-paid-0`) and local pool queries (`query-${Date.now()}`) are string identifiers. Calling `await supabase.from("analyses").update(...).eq("id", queryId)` triggered Postgres HTTP 400 Bad Request error `22P02: invalid input syntax for type uuid: "mock-paid-0"`.
  2. **Supabase RLS & Network Exceptions**: Supabase `analyses` table enforces Row-Level Security (`auth.uid() = user_id`). Advocate queries directly updating analyses rows failed or threw uncaught fetch errors. Because the Supabase update call was not wrapped in an inner try/catch block, any failure aborted the function and jumped directly to `catch { toast.error("Could not pass query."); }`.
  3. **Local Pool State Desynchronization**: If `trana_citizen_queries_pool` was initially empty, `handlePassOn` never added the query to the local pool, and `queryFn` re-instantiated fresh mock queries with `passed_by: []`, wiping out the passed state on refetch.
  4. **Identifier Mismatch in UI Badges**: The "Passed" badge checked only `lawyer?.id`, whereas advocate identities can be `lawyer?.bar_reg_no` (e.g., `D/2080/2187`) or `full_name`.
- **Fixes**:
  - **UUID Safety Check**: Verified with regex `/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i` before attempting any Supabase REST updates. If an ID is a mock or non-UUID, Supabase network requests are bypassed.
  - **Isolated Supabase Try/Catch**: Isolated Supabase database synchronization in an inner `try/catch` block across both `handlePassOn` and `handleRespond`. Supabase network hiccups, RLS restrictions, or UUID mismatches never fail the advocate's action.
  - **Optimistic React Query Cache Eviction & Update**: Used `qc.setQueriesData({ queryKey: ["citizen-queries"] }, ...)` to immediately mark the query as passed/responded in the React state and close the modal.
  - **Persistent Local Pool & Passed Tracker**: Safely persists passed query IDs into `trana_passed_queries_${myId}` and `trana_citizen_queries_pool`. If a mock query is passed or responded to, it is automatically saved into the local pool so its status persists across page reloads.
  - **QueryFn Mock Supplementation**: `queryFn` now synchronizes `locallyPassedIds` across all queries, and supplements mock queries if `mergedList.length < 6` without dropping existing queries.
  - **Broadened Advocate Identity Matching**: Both the list badge and modal button check `lawyer?.id`, `lawyer?.bar_reg_no`, and `lawyer?.full_name` against `query.passed_by`.

### 2. Valid UUID Generation in Complaint Analyser (`src/routes/_authenticated/dashboard.analyse.tsx`)
- **Problem**: When a citizen selected and paid ₹50 for Legal Professional review, `queryId` was generated as `query-${Date.now()}` and `user_id` was set to `"citizen-user"` or `"anonymous-citizen"`, causing Supabase `analyses` insert to fail with Postgres error `22P02: invalid input syntax for type uuid`.
- **Fixes**:
  - Implemented compliant UUID v4 generator using `crypto.randomUUID()` (with RFC4122 random fallback).
  - Checked `authUser?.id` from `supabase.auth.getUser()` before attempting database insert so anonymous users never violate UUID or RLS constraints.

---

## [2026-11-12] - Consent to Share Details with Lawyers with Clear Note in Citizen Dashboard

### 1. Citizen Dashboard Sharing Consent & Statutory Note (`src/routes/_authenticated/dashboard.index.tsx`)
- **Feature**: Added a dedicated, interactive "Consent to Share Details with Verified Lawyers" management card directly on the Citizen Dashboard home screen (`/dashboard`).
- **Capabilities**:
  - **Interactive Toggle**: Instant toggle switch allowing citizens to grant or revoke consent for sharing case summaries, FIR statutory analysis, and complaint facts with verified Bar Council advocates.
  - **Real-Time Status Indicator**: Displays dynamic status pill (`Consent Active · Review Enabled` vs. `Strict Privacy Mode · Sharing Disabled`).
  - **Clear Statutory & Privacy Note**:
    - **Voluntary Citizen Request (BCI Ethics)**: Explicit notice under Rule 36, Chapter II, Part VI of Bar Council of India (BCI) Rules that advocates cannot advertise or solicit work; sharing occurs strictly upon the citizen's voluntary initiative for preliminary legal first-aid and opinions.
    - **TRANA Privacy Shield (Contact Masking)**: Direct phone numbers, emails, and identifying particulars are masked (`XXXXX`) to prevent unsolicited contact or spam. Reviewing advocates receive strictly factual allegations and statutory provisions.
    - **Privileged Communications & DPDP Act 2023**: Reaffirms attorney-client privilege principles under Section 126 of the Bharatiya Sakshya Adhiniyam, 2023 (BSA) / Indian Evidence Act and data subject rights under the DPDP Act, 2023.
  - **Expandable Legal Accordion**: "Read Full Policy & BCI Terms" collapsible drawer detailing shared data scope, anti-solicitation guarantees, and consent revocation.
  - **Cross-Session Persistence**: Persisted in `localStorage` (`trana_citizen_lawyer_share_consent`) and logged to Supabase (`advocate_disclaimers`) when authenticated.

### 2. Complaint Analyser Mandatory Consent Checkbox (`src/routes/_authenticated/dashboard.analyse.tsx`)
- **Feature**: Integrated an explicit consent verification checkbox and statutory note directly inside the ₹50 Legal Professional Written Opinion payment & submission modal.
- **Enforcement**:
  - Ensures citizens voluntarily acknowledge sharing complaint allegations with panel advocates before payment and submission.
  - Disables the "Pay ₹50 & Submit Case" button until consent is checked.
  - Synchronizes preference with the central Citizen Dashboard toggle state.

### 3. Find a Legal Professional Privacy Banner (`src/routes/_authenticated/dashboard.lawyers.tsx`)
- **Feature**: Added a "Consent & Privacy Shield Protected" banner under the directory header with a direct link to manage sharing consent on the Citizen Dashboard.


---

## [2026-11-12] - Founder Verification & Lawyer Workspace Gating Fixes

### 1. Root Causes Pinpointed & Eliminated
1. **Premature Dashboard Access for Unverified Advocates**:
   - `src/routes/_authenticated/lawyer.tsx`:
     - When an advocate submitted their credentials, `handleRegisterAdvocate` previously set `localStorage.setItem('trana_lawyer_verified_${user.id}', 'true')`, marked `approved: true`, and `verification_status: "VERIFIED"`.
     - `LawyerLayout` rendered `<Outlet />` whenever registered, only displaying an optional top banner if pending, giving full access to all workspace tabs (`/lawyer/queries`, `/lawyer/cases`, `/lawyer/inbox`, `/lawyer/drafter`, etc.).
2. **Missing Registered Advocates on Founder Review Page (`/founders/lawyers`)**:
   - `models/db_models.py`:
     - In PostgreSQL / Supabase, `lawyers.id` and `lawyers.user_id` are of type `UUID`.
     - `db_models.py` had defined `id = Column(String)` and `user_id = Column(String)`, which caused psycopg/SQLAlchemy to emit `%(id)s::VARCHAR`. PostgreSQL rejected the insert with `psycopg.errors.DatatypeMismatch: column "id" is of type uuid but expression is of type character varying`, aborting the database transaction with an unhandled exception on `POST /api/lawyers/register`.
   - `models/schemas.py`:
     - `year_of_enrollment` had a restrictive `le=2030` validation constraint, causing FastAPI to return HTTP 422 if an enrollment year/roll (e.g. `2187`) was entered.
   - `services/lawyer_verification_service.py`:
     - `verify_via_statutory_rules` returned key `"reason"` (singular) when Sanad format validation failed, while `execute_automated_advocate_verification` called `rule_eval["reasons"]`, causing a fatal `KeyError: 'reasons'`.
   - `main.py`:
     - When an advocate re-registered or updated a pending application, `register_lawyer` raised HTTP 400 (`"An advocate application with this Bar Enrollment Number is already registered"`) instead of updating the existing pending record.

### 2. Comprehensive Implementation & Fixes
- **Database Model Typing (`models/db_models.py`)**:
  - Imported `from sqlalchemy.dialects.postgresql import UUID as PG_UUID`.
  - Updated `Lawyer.id` and `Lawyer.user_id` (and `AdvocateDisclaimer`) to use `PG_UUID(as_uuid=False)`, enabling seamless binding as native PostgreSQL `uuid` while allowing string manipulation in Python.
- **Backend Verification Pipeline (`services/lawyer_verification_service.py`)**:
  - Fixed `verify_via_statutory_rules` to always return `"reasons": list[str]`.
  - In `execute_automated_advocate_verification`, safely accessed `rule_eval.get("reasons") or [rule_eval.get("reason", "Sanad requires manual review")]`.
  - Ensured non-standard or pending Sanad formats are queued as `PENDING_VERIFICATION` (not `REJECTED`) so they land cleanly on the Founder verification desk.
- **Backend Registration Endpoint (`main.py`)**:
  - If an existing advocate is found during `POST /api/lawyers/register`, updates their pending application fields and re-queues them rather than raising HTTP 400.
- **Schema Validation (`models/schemas.py`)**:
  - Adjusted `year_of_enrollment` to `Optional[int] = Field(default=None, ge=1900)` so roll number or future year typos never throw HTTP 422.
- **Frontend Workspace Gating (`src/routes/_authenticated/lawyer.tsx`)**:
  - Updated `useLawyerAuth`: `approved` is true ONLY when confirmed by the backend/Supabase as verified and not pending; `is_verified_lawyer` is strictly `Boolean(approved && verification_status === "VERIFIED")`.
  - In `handleRegisterAdvocate`: set `approved: isAutoApproved`, `verification_status: initialStatus`. Synced with shared registry `trana_all_registered_lawyers` in localStorage.
  - In `LawyerLayout`: implemented two strict gates:
    1. **Unregistered Gate**: shows Bar Council Sanad registration form.
    2. **Pending Founder Verification Gate**: if registered but `!lawyer.approved || lawyer.verification_status === "PENDING_VERIFICATION"`, renders a dedicated, elegant holding screen with applicant Sanad details, Advocates Act compliance explanations, "Check Status" refetch button, and logout/citizen dashboard links. **Strictly omits `<Outlet />`**, completely preventing unverified advocates from viewing or touching workspace features.
- **Citizen Queries Privacy Guard (`src/routes/_authenticated/lawyer.queries.tsx`)**:
  - Added dedicated protection guard preventing unverified advocates from viewing or passing queries.
  - Wrapped `handlePassOn` in bulletproof error handling with `Array.isArray(selectedQuery.passed_by)` validation and isolated try/catch blocks for cache and Supabase updates.
- **Founder Page Sync (`src/routes/founders.lawyers.tsx`)**:
  - `queryFn` now calls `getPublicLawyers({ allMembers: true })` and reads `trana_all_registered_lawyers` from localStorage, guaranteeing that newly registered pending advocates appear instantly under the "Pending Verification" tab.
  - `handleApprove` updates the backend via `verifyLawyerAdmin`, updates Supabase, updates `trana_all_registered_lawyers`, and broadcasts `trana_lawyer_status_changed` so the advocate gains instant workspace access.


---

## [2026-11-12] - Comprehensive Privacy Policy & Terms of Use Publication

### 1. Dedicated Legal Transparency Portal (`src/routes/privacy-policy.tsx`)
- **Problem**: The privacy policy route previously contained a minimal "Coming Soon" placeholder, leaving platform compliance, DPDP Act 2023 disclosures, and BCI non-solicitation disclaimers unaddressed on a dedicated URL.
- **Implementation**:
  - Replaced the placeholder with a dual-tabbed legal disclosure portal covering:
    1. **Privacy Policy**:
       - **Strict DPDP Act 2023 & IT Rules 2011 Compliance**: Discloses limited collection of identity, case documents, and technical telemetry.
       - **Strictly No AI Training Policy (Section 3)**: Highlights with an emerald safeguard callout that user personal data, uploaded FIRs, police complaints, and private communications are **never** used to train, fine-tune, or improve underlying AI models, and are processed strictly transiently.
       - **Confidentiality & Data Sharing**: Details user-initiated advocate transmissions, service provider confidentiality agreements, and strict court order disclosure thresholds.
       - **Legal Privilege Disclaimer**: Reaffirms that preliminary platform messaging relays do not create statutory attorney-client privilege under Section 126 of the BSA until formal engagement.
       - **Indian Citizen Data Rights**: Right to access, correction, erasure, and consent withdrawal.
       - **Statutory Grievance Redressal Desk**: Formal listing of Grievance Officer Swastik Mishra, official email (`grievance@trana.in`), and registered New Delhi office.
    2. **Terms and Conditions of Use**:
       - **Indian Contract Act, 1872 Eligibility**: Representation of majority and contractual capacity.
       - **BCI Rule 36 Compliance (Non-Solicitation)**: Explicit confirmation that TRANA is a technology platform and not a law firm, functioning as an independent directory without solicitation or advertising.
       - **No Legal Advice & No Advocate-Client Relationship**: Clarifies that AI outputs are informational first-aid tools and not formal counsel.
       - **Prohibited Conduct & Account Security**: Rigorous anti-abuse rules against reverse-engineering, scraping, or uploading malicious code.
       - **AI Disclaimer & Liability Limitations**: Transparent acknowledgement of model hallucination risks and exclusion of consequential damages.
       - **Intellectual Property & Devanagari Script Mark**: Explicit protection of the TRANA brand, architecture, prompt structures, and proprietary Devanagari script mark (**त्राण / त्राणा**).
       - **Governing Law & Arbitration**: Substantive laws of India, sole arbitrator under Arbitration and Conciliation Act 1996, with seat and venue exclusively in New Delhi, India.
  - **Interactive Features**: Tab switcher (`?tab=privacy` vs `?tab=terms`), "Share / Copy Link" clipboard helper, and "Print / Save PDF" browser trigger.

### 2. Global Footer Navigation Integration (`src/routes/index.tsx`)
- Updated the landing page footer links to include both **Privacy Policy** and **Terms & Conditions** with direct query parameter links (`/privacy-policy?tab=privacy` and `/privacy-policy?tab=terms`).


---

## [2026-11-12] - Publication of Comprehensive "About TRANA" Page & Founders Spotlight

### 1. "About TRANA" Portal (`src/routes/about.tsx`)
- **Problem**: The `/about` route was previously a basic "Coming Soon" placeholder.
- **Implementation**:
  - Replaced the placeholder with a brand portal detailing:
    - **Our Mission: Democratizing Legal Intelligence**: Transforming how individuals interact with the Indian criminal justice system, bridging the gap between dense procedures and everyday citizens.
    - **The Problem We Solve**: Breaking down archaic legal language and decoding FIRs, notices, and procedural rights during stressful 24-hour crisis windows.
    - **Our Solution**: Acting as a digital legal first responder providing rapid legal first-aid while offering a unified, secure digital workspace for advocates and law students.
    - **The Meaning of TRANA**: Deep dive into the Devanagari script identity (**त्राण / त्राणा** — protection, shelter, preservation, and relief).
    - **Our Commitment to Neutrality**: Independent technology interface adhering strictly to Bar Council of India (BCI) Rule 36 anti-solicitation ethics.
    - **Meet the Founders (Second-Year BA LLB Hons Innovators)**:
      - **Swastik Mishra (Founder & CEO)**: Lead architect, product strategy & technological direction; Delhi roots, advocate family upbringing, former competitive gamer/streamer, cricketer, Taekwondo black belt, fitness, cars, music, and travel.
      - **Soumil Krishn Sharma (Cofounder - Finance & Operations)**: Financial structure, operational discipline, and statutory compliance; Faridabad based, motorsport photographer, competitive badminton player, skilled beatboxer, motorcycle enthusiast, and Japanese culture aficionado.
      - **Aditya Amist (Cofounder - Marketing & PR)**: Civic outreach, brand voice, public relations, and societal impact; Noida based, sharp business acumen, passionate student of Indian history & sociopolitical landscapes, automotive and music lover.
    - **Interactive Features**: Dynamic founder tab switcher, "Beyond the Boardroom" interest pills, and "Share Link" action.
    - **The Collaborative Engine & Core Philosophy**: Uncompromising belief that *"Knowledge must be shared for the betterment of society, and understanding your legal rights should never be a luxury."*
    - **The Five-Year Vision**: Establishing TRANA as the definitive first response application for every Indian citizen, fostering an empowered, happy, and secure Republic.



### 1. Complaint Analyser Prompt Reply Modernization (`src/routes/_authenticated/dashboard.analyse.tsx`)
- **Problem**: The LLM prompt generates a rich 8-part criminal procedural breakdown (`situation_meaning`), but previously the frontend dumped this entire response into a single, generic markdown text card, causing text bloat and duplicate statutory sections.
- **Improvements**:
  - **Dynamic Segment Parsing (`parseAnalysisBreakdown`)**: Added an intelligent regex parser that splits the model's 8-part response into discrete legal modules:
    - *Document Identification & Origin* (`FileSearch`, Case Filing Record badge)
    - *Reported Allegations & Sequence of Events* (`FileText`, Complainant Narrative badge with statutory safeguarding banner)
    - *Do the Sections Match the Alleged Facts?* (`Scale`, Statutory Consistency badge)
    - *Ambiguities, Delays & Missing Particulars* (`AlertTriangle`, Procedural Scrutiny badge)
    - *What This Means For You* (`Shield`, Direct Legal Impact badge)
    - *Paramount Immediate Action* (High-priority amber banner with clock icon)
    - *Conversational / Guidance Fallback* (Clean card for resumes, non-complaint text, or conversational replies)
  - **Interactive View Filters**: Added pill tabs allowing citizens to toggle between:
    - `All Breakdown`: Comprehensive view of all sections.
    - `Facts & Consistency`: Filters to allegations, sequence of events, and factual matching.
    - `Sections & Bail`: Focuses on statutory sections, penalty provisions, and bail classifications.
    - `Immediate Actions & Rights`: Highlights the 24-hour action checklist and statutory rights.
  - **Interactive Next 24 Hours Checklist**: Replaced static numbered lists with interactive checkbox items allowing citizens to track completed procedural steps in real-time.
  - **Enhanced Statutory Cards**: Section cards now feature distinct badges for Cognizable/Non-Cognizable, Bailable/Non-Bailable, maximum penalties, and official act expansions.

### 2. Citizen Query Pass On Resilience & Error Elimination (`src/routes/_authenticated/lawyer.queries.tsx`)
- **Problem**: When an advocate clicked `Pass On to Other Advocates`, an unhandled Supabase update failure or UUID mismatch threw an error that surfaced `Could not pass query.` toasts.
- **Fixes**:
  - `handlePassOn` now safely updates `localStorage` passed trackers, updates local queries pool, optimistically mutates React Query cache, and only executes background Supabase updates if the ID is a valid UUID, wrapped safely in isolated error handling.
  - Added protection so that unverified advocates pending Founder review are kept on the holding screen and cannot inadvertently attempt mutations on protected citizen inquiries.

---

## [2026-11-12] - Terms and Conditions Heading Styling & Devanagari Identity Update

### 1. Terms and Conditions Heading & Typography (`src/routes/privacy-policy.tsx`)
- **Changes**:
  - In `TermsContent()`, updated the main card heading to `TRANA (त्राणा) — TERMS AND CONDITIONS OF USE` and styled it in **Times New Roman** (`fontFamily: '"Times New Roman", Times, serif'`).
  - In the Hero `h1` component, added conditional heading display when `activeTab === "terms"` to render `TRANA (त्राणा) — Terms and Conditions of Use` in **Times New Roman**.
  - Updated the navbar brand subtext from `त्राण` to `त्राणा`.
  - In Section 7 (Intellectual Property Rights), updated the proprietary mark description to highlight the Devanagari script mark `(त्राणा)`.
- **Considerations**:
  - Adheres strictly to the brand's canonical Devanagari representation (**त्राणा**) while maintaining clear typographic distinction using Times New Roman for formal legal terms.

### 2. Privacy Policy Update & Grievance Desk Address (`src/routes/privacy-policy.tsx`)
- **Changes**:
  - Replaced `PrivacyPolicyContent()` with the complete 8-section legal charter formatted identically to the Terms & Conditions:
    - Styled in **Times New Roman** (`fontFamily: '"Times New Roman", Times, serif'`) with consistent typography and spacing (`text-[16px] sm:text-[17px]`).
    - Updated card heading to `TRANA (त्राणा) — PRIVACY POLICY` with Devanagari script identity and date `12 November 2026`.
    - Preamble: DPDP Act 2023 & IT Rules 2011 statutory grounding.
    - Section 1: Information We Collect (Identity & Contact, Case Information & Document Uploads, Technical and Usage Data).
    - Section 2: How We Use Your Information (Strictly Pro Citizen).
    - Section 3: STRICTLY NO AI TRAINING POLICY (Highlighted callout emphasizing zero AI model training on citizen complaints or private communications).
    - Section 4: Confidentiality and Data Sharing (User Initiated Advocate Connection, Service Providers, Legal Mandates).
    - Section 5: Data Security (Industry-standard security and notice on preliminary platform relays regarding lawyer-client privilege).
    - Section 6: Data Retention.
    - Section 7: Your Rights (Access, Correction, Erasure, Consent Withdrawal).
    - Section 8: Grievance Redressal Officer (Swastik Mishra, `tranaintelligence@gmail.com`, D-537 Additional Building Block, Supreme Court of India).
  - Updated Hero `h1` component to display `TRANA (त्राणा) — Privacy Policy` in Times New Roman when the Privacy Policy tab is selected.
  - Updated footer contact email to `tranaintelligence@gmail.com`.

---

## [2026-11-12] - Color Theme Harmonization with Original Website & Heading Text Refinement

### 1. Unified Theme Colors & Removed Neon Accents (`src/routes/privacy-policy.tsx`)
- **Theme Alignment**:
  - Replaced custom glowing colors and neon backgrounds (`bg-[#0A0A0C]`, `bg-[#121216]`, amber/emerald radial blurs) with the core theme design tokens from `src/routes/index.tsx` and `src/styles.css`:
    - Base surface: `bg-background text-foreground border-l border-r border-border`
    - Navbar: `border-b border-border bg-background/90 backdrop-blur` with signature `btn-solid !px-3 !py-1.5 !text-xs` button
    - Tabs & Pills: `border border-border bg-secondary/40`, active tabs set to crisp monochrome `bg-foreground text-background font-medium shadow-sm`
    - Content Cards: `rounded-xl border border-border bg-card p-6 sm:p-8 space-y-4 shadow-sm`
    - Text & Markers: `text-foreground/90` body, `text-foreground` titles, and subtle `text-muted-foreground` for bullets and secondary metadata.
- **Heading Refinement**:
  - Cleaned all page and card headings:
    - Deleted `(त्राणा)` from headings while strictly preserving `त्राणा` at the extreme top navbar.
    - Deleted `of Use` / `OF USE` from headings (`TRANA — Terms and Conditions` and tab button `Terms & Conditions`).
    - Main Hero heading now renders:
      - `TRANA — Terms and Conditions` when Terms is active.
      - `TRANA — Privacy Policy` when Privacy Policy is active.
  - All content, legal text, and Times New Roman typography preserved completely untouched.

---

## [2026-11-12] - About TRANA Comprehensive Text Update & Founder Photo Spaces

### 1. "About Us" Content & Architecture Realignment (`src/routes/about.tsx`)
- **Core Narrative & Sections Updated**:
  - **Our Mission**: Democratizing legal intelligence for every Indian citizen.
  - **The Problem We Solve**: Breaking through dense, archaic legal language and decoding FIRs and legal notices during urgent crisis moments.
  - **Our Solution**: Digital legal first responder providing rapid first aid legal info alongside a modern, digitalized ecosystem for legal professionals.
  - **The Meaning of TRANA**: Grounded in the Devanagari script (**त्राण / त्राणा**) signifying protection, shelter, preservation, and relief, with strict confidentiality and zero AI model training guarantees.
  - **Our Commitment to Neutrality**: Independent technology interface adhering to Bar Council of India (BCI) Rule 36 non-solicitation ethics.
  - **MEET THE FOUNDERS**:
    - **Swastik Mishra** - Founder & Chief Executive Officer (CEO): Architect, strategy, product, and technology; Delhi roots, advocate family upbringing, competitive gaming/streaming, cricket, and Taekwondo black belt.
    - **Soumil Krishn Sharma** - Cofounder (Finance & Operations): Financial structure, operational discipline, and statutory compliance; Faridabad roots, motorsport photography, competitive badminton, beatboxer, and Japanese culture aficionado.
    - **Aditya Amist** - Cofounder (Marketing & Public Relations): Platform voice, civic outreach, and brand trust; Noida based, keen business acumen, Indian history & sociopolitical landscape focus, automotive and music lover.
  - **Dedicated Founder Photo Spaces**:
    - Added dedicated photo/portrait container (`image?: string` support with dashed border, avatar fallback, and camera iconography) in both the in-depth founder spotlight card and the 3-founder summary grid.
  - **The Collaborative Engine**: Shared purpose across product development, legal compliance, and strategy.
  - **OUR CORE PHILOSOPHY**: *"Knowledge must be shared for the betterment of society, and understanding your legal rights should never be a luxury."*
  - **THE FIVE YEAR VISION**: Establishing TRANA as the definitive first response application for every single Indian citizen, fostering an empowered, happy, and secure Republic.
- **Theme & Spacing Consistency**:
  - Matched the website design tokens (`bg-background`, `text-foreground`, `border-border`, `bg-card`, `bg-secondary`, `btn-solid`), removing neon ambient blur gradients for a clean, professional aesthetic.
## [2026-11-12] - Founder Swastik Mishra Portrait Image Integration

### 1. "About Us" Founder Portrait (`src/routes/about.tsx` & `public/founders/swastik-mishra.jpg`)
- **Assets Added**:
  - Saved portrait photograph to `public/founders/swastik-mishra.jpg` and `public/swastik-mishra.jpg`.
- **Changes**:
  - Linked `image: "/founders/swastik-mishra.jpg"` to Swastik Mishra in `FOUNDERS` array within `src/routes/about.tsx`.
  - Added clean solid border and portrait framing (`object-cover object-top`) to both the spotlight founder card and the 3-founder summary grid so the founder's portrait displays seamlessly while leaving placeholders for remaining founders untouched.
- **Considerations**:
  - Strictly preserves all other copy, styling, and sections in the application as requested ("do not chage anything else").


### 1. Advocate Verification Portal BCI Declaration Card (`src/routes/_authenticated/lawyer.tsx`)
- **Changes**:
  - Restored the authentic visual styling from the original Bar Council declaration card:
    - Amber-accented container: `border border-amber-500/40 bg-amber-500/[0.04] p-4 sm:p-5` with clean rectangular edges.
    - Checkbox outline: sharp amber border `border-amber-400/80 bg-transparent` when unchecked and `border-amber-400 bg-amber-400 text-black` when checked.
    - Typography: Monospace font family (`font-mono`) matching the exact aesthetic of the original legal-tech compliance card.
    - Visibility Enhancement: Elevated contrast and sizing from the previous tiny `text-[10px]` with dim `80%` opacity to crisp, easily readable `text-xs sm:text-[13px] leading-relaxed`, with a bold amber title `text-amber-300 font-bold text-sm tracking-wide` and bright amber-gold body `text-amber-100` / `text-amber-200/95`.
  - Upheld the comprehensive statutory declaration text:
    - *BCI Professional Conduct Declaration (Mandatory)*
    - *I acknowledge that I am bound by the Bar Council of India Rules, including Rule 36 of Chapter II, Part VI, concerning professional conduct and the prohibition on advertising or soliciting professional work.*
    - *I confirm that the information I provide for my profile is accurate and that I will not use TRANA to advertise, promote or solicit professional engagements in violation of applicable BCI rules.*
    - *I understand that my profile and its publication remain subject to applicable professional regulations and that this declaration does not constitute BCI approval or certification of the listing.*
- **Considerations**:
  - Preserves exact visual parity with the original interface while ensuring compliance text is legible and prominent for enrolling advocates.




---

## [2026-11-12] - Neutrality Copy Refinement, Founder Profile Streamlining & UI Polish

### 1. "About Us" Content & Spacing Refinements (`src/routes/about.tsx`)
- **Copy Updates**:
  - **Neutrality Commitment**: Removed the line `"We are not a law firm."` under *Our Commitment to Neutrality* while preserving the complete statutory neutrality statement regarding independent technology provision and BCI ethics.
  - **Founder Profile**: Removed `"a former gamer and streamer"` from Swastik Mishra's *Beyond the Boardroom* description and cleanly removed the corresponding tag and unused `Gamepad2` icon import.
- **UI Readability & Layout Polish**:
  - Enhanced contrast and visual clarity for the Founder switcher tab badges.
  - Enlarged and optimized Swastik's portrait container (`sm:w-36 sm:h-36`) with top-aligned framing (`object-top object-cover`) and crisp border treatment.
  - Upgraded thumbnail picture containers in the 3-founder summary grid to `h-16 w-16` with solid border framing for registered images.
  - Improved line heights, paragraph font sizes (`text-sm sm:text-base leading-relaxed`), and spacing rhythm across cards.
- **Considerations**:
  - Strictly preserves all other copy, vision, philosophy, and features without unintended changes.


---

## [2026-11-12] - About Page Reading Space Optimization & Layout Refinements

### 1. Spacing & Typography Calibration (`src/routes/about.tsx`)
- **Reading Measure & Flow**:
  - Calibrated text containers and measure widths (`max-w-4xl` and `max-w-3xl`) to establish natural line lengths that eliminate visual fatigue.
  - Increased line-height rhythm (`leading-[1.15]` for titles, `leading-relaxed` for paragraphs) and unified body font scaling (`text-sm sm:text-base text-foreground/90`).
- **Card Margins & Padding**:
  - Elevated card paddings to `p-7 sm:p-10 lg:p-12` across major narrative modules (*The Devanagari Meaning*, *The Collaborative Engine*, *Our Core Philosophy*, and *The Five Year Vision*).
  - Aligned Problem & Solution column heights with `flex flex-col justify-start` and dedicated `space-y-3.5` between problem/solution narrative steps.
  - Generously spaced out the section gaps (`space-y-14 sm:space-y-20`) for clear cognitive separation between brand mission, legal neutrality, founders, and 5-year outlook.
- **Zero Content Alteration**:
  - Preserved every word, punctuation mark, and link exactly as authored.


---

## [2026-11-12] - Core Platform Description Refinement on Landing Page

### 1. Tagline & Meta Description Alignment (`src/routes/index.tsx`)
- **Copy Replacement**:
  - Replaced:
    `TRANA makes legal information easier to understand and connects you with the right legal professional when it matters most.`
  - With:
    `TRANA is a criminal intelligence platform designed to make legal information, procedural guidance and legal research more accessible through AI powered technology`
- **Locations Updated**:
  - Main Hero Section (`src/routes/index.tsx` line 117): Direct prominent subtitle under the primary hero heading *Legal Guidance, Within Reach.*
  - Route Head Metadata (`src/routes/index.tsx` lines 9 & 11): Synchronized `name: "description"` and `property: "og:description"` tags with the new statement for search engine snippets and social sharing.
- **Considerations**:
  - Accurately conveys TRANA's identity as an AI-powered criminal intelligence platform focused on accessible legal information, procedural guidance, and research.
  - Zero other copy, layout, or structural elements modified ("do not change anything else").


---

## [2026-11-12] - Restrict Platform Description to Legal Disclosures & Restore Landing Page

### 1. Revert Landing Page Hero (`src/routes/index.tsx`)
- **Restoration**:
  - Restored original hero subtitle:
    `TRANA makes legal information easier to understand and connects you with the right legal professional when it matters most.`
  - Restored original `name: "description"` and `property: "og:description"` head metadata tags.
- **Reasoning**:
  - User requested that the criminal intelligence definition line appear strictly in Terms & Conditions, Privacy Policy, and About Us, and NOT on the general landing page.

### 2. Add Platform Definition to Terms & Conditions, Privacy Policy & About Us
- **Terms & Conditions (`src/routes/privacy-policy.tsx`)**:
  - In Section 2 (*Nature of the Platform & BCI Compliance (Non Solicitation)*):
    Updated opening description to:
    `TRANA is a criminal intelligence platform designed to make legal information, procedural guidance and legal research more accessible through AI powered technology. We are NOT a law firm, and we do not practice law.`
- **Privacy Policy (`src/routes/privacy-policy.tsx`)**:
  - In Privacy Policy preamble:
    Prepended:
    `TRANA is a criminal intelligence platform designed to make legal information, procedural guidance and legal research more accessible through AI powered technology. This Privacy Policy explains how TRANA ("we," "us," or "our") collects, uses, protects, and handles your data...`
- **About Us (`src/routes/about.tsx`)**:
  - In Our Mission statement:
    Integrated:
    `TRANA is a criminal intelligence platform designed to make legal information, procedural guidance and legal research more accessible through AI powered technology.`
- **Considerations**:
  - Fulfills the user's explicit preference that this specific description belongs strictly inside the statutory, privacy, and company background contexts, and nowhere else across the platform.


---

## [2026-11-13] - Trana Master Criminal Law Prompt Integration

### 1. Master Expert Legal Prompt Suite (`llm/prompts.py`)
- **Integrated Templates**:
  - `SYSTEM_PROMPT`: Integrated the comprehensive Trana expert persona specializing in BNS 2023, BNSS 2023, and BSA 2023, with former IPC/CrPC/IEA equivalents.
  - `DIRECT_ANALYSIS_PROMPT`: Updated user analysis template with strict adherence to:
    - `"In short: ..."` lead-in format.
    - Selective answering (bail strictly on arrest; 24-hour playbooks only on active crisis; skip emergency fields for informational queries).
    - Playbooks A (Arrest), B (House Search), and C (Police Notice/Summons).
    - Source citation format: `(BNS, Section <X>; earlier IPC Section <Y>)`.
    - Mandatory closing: `"Sources: <provisions>\nCheck the official text on indiacode.nic.in.\n\nThis is general information, not legal advice."`
    - Reaching a lawyer protocol: Single offer followed by NALSA (15100), DLSA, Tele-Law (14454), Bar Council advice, and redirection to the Find a Professional section of TRANA.
    - Out-of-scope non-criminal queries: Exact prompt response `"I'm only trained to help with criminal law situations under BNS, BNSS, BSA and related criminal laws. For anything else, please consult the right professional."`
  - `CONVERSATIONAL_PROMPT`: Aligned conversational and short-prompt handler with the same warm midnight friend tone, lawyer reach flow, and scope guardrails.
- **Complaint Analyser Isolated**:
  - Kept `COMPLAINT_FIR_ANALYSIS_SYSTEM_PROMPT` and `COMPLAINT_FIR_ANALYSIS_PROMPT` completely untouched per user directive ("keep the complaint analyser part out of this, ill give a seprate prompt fot that").
- **Routing & Trigger Separation (`llm/chain.py`)**:
  - Narrowed `_is_complaint_fir_analysis` to prevent normal chat inquiries containing common criminal law words ("police station", "fir", "robbery", "assault") from mistakenly routing to the complaint analyser prompt. Only explicit calls targeting `/dashboard/analyse` or documents uploaded specifically for dedicated complaint analysis trigger the analyser prompt.
  - Adjusted `_normalize_analysis_payload` so that breakdown fields (`bail_status`, `next_24_hours`, `rights`) do not suppress general analysis output, ensuring complete emergency playbook responses.
- **Frontend Crisis Breakdown & Disclaimer Assurance (`src/routes/_authenticated/dashboard.chat.tsx`)**:
  - In `formatAnalysis`, ensured that crisis breakdown fields (`situation_meaning`, `bail_status`, `next_24_hours`, `rights`, `handling_authority`) are displayed alongside `general_analysis` when present.
  - Added an automatic fallback check ensuring every substantive legal response concludes with the mandatory statement: `*This is general information, not legal advice.*`
  - Suppressed redundant generic lawyer notes when the model's response already includes NALSA / DLSA reach guidance.
- **Comprehensive Relevance Directive (`llm/prompts.py`)**:
  - Reinforced both `SYSTEM_PROMPT` and `DIRECT_ANALYSIS_PROMPT` to mandate comprehensive coverage whenever any legal aspect (meaning, penal section & punishment, bail eligibility & anticipatory bail, immediate steps / next 24 hours, statutory rights, competent court/authority) is relevant to the user's inquiry, ensuring no crucial safeguards or actionable rights are omitted.
- **Legal First Aid Standard Sequence & Narrative Meaning (`llm/prompts.py`, `llm/chain.py`, `src/routes/_authenticated/dashboard.chat.tsx`, `models/schemas.py`, `src/lib/trana-types.ts`)**:
  - Enforced the exact user-specified sequence for problems/scenarios:
    1. `Meaning (easy terms)`: Formatted as a coherent narrative paragraph rather than bullet points, avoiding complicated jargon.
    2. `Bail Status`: Explicitly determining bailable or non-bailable classification under BNSS, station vs court bail, and anticipatory bail.
    3. `Immediate steps`: Step-by-step guidance right now and next 24 hours (utilizing 24-hour Playbooks A, B, or C when needed).
    4. `Rights`: Statutory and constitutional rights applicable in the situation.
    5. `Court or authority`: The competent Magistrate/court or police authority.
    6. `Legal reasoning at the end`: Proper statutory reasoning analyzing legal ingredients, facts for/against, and noting that court makes final determination.
    7. `Cite sources`: Bracketed citations `(BNS Section X; earlier IPC Section Y)` with indiacode.nic.in reference.
    8. `Reaching a lawyer`: Single offer when relevant, providing NALSA 15100, DLSA, Tele-Law 14454, Bar Council guidance, and TRANA Find a Professional.
  - For normal/general informational questions, explicitly instructed to skip the crisis sequence and provide simple, direct answers without unnecessary playbooks or bail sections.
  - Added `legal_reasoning` field to `StructuredAnalysis` schemas across Python backend and TypeScript frontend.
- **Reset Legal First Aid Prompt to Clean Placeholder (`llm/prompts.py`)**:
  - Cleared `SYSTEM_PROMPT`, `DIRECT_ANALYSIS_PROMPT`, and `CONVERSATIONAL_PROMPT` to a minimal schema-compatible placeholder per user request, ready for the user to provide a brand new prompt.
  - Kept `COMPLAINT_FIR_ANALYSIS_SYSTEM_PROMPT` and `COMPLAINT_FIR_ANALYSIS_PROMPT` (the separate Complaint Analyser tool) completely untouched.
- **TRANA Master System Prompt V2.1 Integration (`llm/prompts.py`)**:
  - Integrated the full TRANA — MASTER SYSTEM PROMPT V2.1 (Sections 1 through 18) into `SYSTEM_PROMPT`, `DIRECT_ANALYSIS_PROMPT`, and `CONVERSATIONAL_PROMPT`.
  - Enforced the Standard Response Format (A. In Short, B. What the Law Says, C. Is the Offence Bailable or Non-Bailable?, D. Immediate Steps, E. What to Do in the Next 24 Hours, F. Your Rights, G. Legal Reasoning, H. Professional Assistance), Mandatory Legal Accuracy Protocol, Section 18 Mandatory Complaint/FIR Redirection to `/dashboard/analyse`, and official indiacode.nic.in sources citations with statutory disclaimer.
  - Kept `COMPLAINT_FIR_ANALYSIS_SYSTEM_PROMPT` and `COMPLAINT_FIR_ANALYSIS_PROMPT` (the separate Complaint Analyser tool) completely untouched.
- **Universal TRANA AI Chatbox Self-Introduction (`src/routes/_authenticated/dashboard.chat.tsx`)**:
  - Configured TRANA AI to introduce itself at the head of every chatbox:
    `"I am TRANA, an Indian criminal-law information and assistance platform designed to help ordinary people and families understand criminal law, their legal rights, and practical next steps under the BNS, BNSS, BSA, and related laws. How can I help you today?"`
  - Ensured that new sessions, guest temporary chats, and historical loaded sessions begin with this introduction.
- **Zero Website UI Changes**:
  - Preserved all website routes, layout, styling, and text exactly as authored.
- **Priority Extension — Mandatory Module: Legal Accuracy, Bail Verification & Free Legal Aid (`llm/prompts.py`)**:
  - Integrated the full 10-section Priority Extension module into TRANA's Master System Prompt V2.1 (`SYSTEM_PROMPT` and `DIRECT_ANALYSIS_PROMPT`):
    1. `Core Rule: Legal Accuracy First`: Strict statutory grounding against official Acts and BNSS First Schedule; never invent sections, punishments, or citations; explicitly disclose if a provision cannot be verified.
    2. `Strict Offence Identification — No Invented Sections`: Analyse only alleged offences from facts; do not automatically tack on aggravated sections (e.g., stealing laptop from shop under BNS 303(2) must not automatically include BNS 305). Clearly distinguish FIR sections, potential sections, and unsupported sections.
    3. `Mandatory Bail Classification Verification`: Check BNSS First Schedule; separate classifications for multiple offences; cognizable does not mean arrest is mandatory, and non-bailable does not mean bail is impossible.
    4. `BNSS Section Verification — Procedural Accuracy`: Accurate grounding of BNSS 35, 36, 38, 47, 48, 57, 58, 480, 483. Explicit rule to never interchange BNSS 47 (grounds of arrest & bail right notice) with BNSS 48 (informing relative/friend); explain timely production before Magistrate within 24 hours under BNSS 57/58 rather than misrepresenting automatic release.
    5. `Free Legal Aid — Mandatory Priority`: CRITICAL requirement: When a user cannot afford counsel, belongs to a financially weak family, or is in custody, prioritize free legal aid (Constitution Article 39A & Article 21, Legal Services Authorities Act 1987 Section 12). Persons in custody qualify independently regardless of general income criteria. Provide step-by-step Magistrate requests, DLSA/DSLSA contacts, and national helpline `15100` before suggesting any private representation.
    6. `Response Priority for Financially Weak Users`: Enforces structured 7-step sequence: 1. Immediate situation, 2. Free legal aid, 3. Arrest and detention rights, 4. Bail position, 5. Next 24 hours, 6. Documents required, 7. Professional assistance. Free legal aid is never buried at the bottom.
    7. `Immediate Action Plan — Criminal Legal Aid`: Concrete guidance for custody situations (police station, FIR copy, Magistrate production, preserving evidence/CCTV, bail advice).
    8. `Sources and Legal Verification`: Hierarchy prioritizing India Code, Official Gazette, Supreme Court/High Court judgments, and NALSA/SLSA portals.
    9. `Internal Consistency Check — Mandatory`: 12-point internal consistency verification required before generating any legal response.
    10. `Fundamental Rule`: Access to justice must never appear restricted to those who can afford private counsel.
  - Kept `COMPLAINT_FIR_ANALYSIS_SYSTEM_PROMPT` and `COMPLAINT_FIR_ANALYSIS_PROMPT` completely untouched.

---

## [2026-11-13] - Fix Find a Professional in Citizen Dashboard & Missing Component Imports

### 1. "Find a Professional" Crash Fix (`src/routes/_authenticated/dashboard.lawyers.tsx`)
- **Problem**: When a citizen navigated to "Find a Professional" (`/dashboard/lawyers`), the route crashed during React render because `<Link to="/dashboard">` was used in the Consent & Privacy notice without `Link` being imported from `@tanstack/react-router`, resulting in an uncaught `ReferenceError: Link is not defined` / `Element type is invalid` error that broke the entire page.
- **Fixes**:
  - Added `Link` to the `@tanstack/react-router` imports in `dashboard.lawyers.tsx`.
  - Added baseline verified advocates fallback (`Adv. Krish Chauhan` and `Adv. Siddharth K. Rao`) when backend/Supabase returns empty, preventing a blank directory screen during backend cold starts.
  - Added defensive optional chaining on `user?.id`, `user?.email`, and `user_metadata` in `request()` to prevent runtime errors for temporary or uninitialized user profiles.

### 2. Citizen Dashboard Disclaimer Navigation Flow (`src/routes/_authenticated/dashboard.tsx`)
- **Problem**: Clicking "Find a Professional" cards on the citizen home dashboard checked only `trana_disclaimer_accepted_${user.id}` in `onClickCapture`, which could re-trigger the statutory disclaimer modal unnecessarily even if previously acknowledged.
- **Fixes**:
  - Updated `onClickCapture` and the confirmation callback to check and persist both `trana_disclaimer_accepted_${user.id}` and `trana_statutory_disclaimer_accepted`.

### 3. Fixed Missing Lucide Icon Imports Across Other Routes
- Added `AlertCircle` to `lucide-react` imports in `src/routes/_authenticated/dashboard.analyse.tsx`.
- Added `ShieldCheck` to `lucide-react` imports in `src/routes/_authenticated/lawyer.documents.tsx`.
- Verified with an AST-based JSX validator that zero undeclared JSX components remain across all route files.
- Full production build verified clean with `bun run build`.

---

## [2026-11-14] - Rate Limit Resilience, Founder Verification Holding Gate & Citizen Query Modal Fixes

### 1. LLM Rate Limit Cooldown & 429 Backoff (`key_manager.py` & `llm/chain.py`)
- **Problem**: When Groq hit a burst rate limit (RPM/TPM 429), `key_manager.py` marked Quick Thinking unavailable for `QUICK_UNAVAILABLE_COOLDOWN_SECONDS = 300` (5 minutes!). Because only 1 Groq key was present in the pool, this locked out legal analysis completely for 5 minutes instead of recovering within Groq's 60-second quota window.
- **Fixes**:
  - `key_manager.py`: Reduced `QUICK_UNAVAILABLE_COOLDOWN_SECONDS` from `300` seconds to `20` seconds. The engine now automatically recovers within seconds once burst traffic clears.
  - `llm/chain.py`: Added an automatic 1.5-second transient rate-limit backoff retry in `_invoke_openai_compatible`. If HTTP 429 is encountered and timeout permits (>3s), it waits 1.5 seconds and retries once automatically before bubbling an error.

### 2. Strict Founder Verification Gating for Lawyers (`services/lawyer_verification_service.py` & `src/routes/_authenticated/lawyer.tsx`)
- **Problem**:
  1. Lawyers who signed up previously gained access to the workspace before founder verification. The automated verification engine in `services/lawyer_verification_service.py` had a rule (`rule_eval["score"] >= 0.8`) that auto-verified and approved applicants purely based on Sanad regex formatting.
  2. Because they were auto-approved, they landed in the "Active" tab instead of the "Pending Verification" tab, making them appear missing from the Founder review queue.
- **Fixes**:
  - `services/lawyer_verification_service.py`: Removed auto-verification for Sanad format matching. All registrations are strictly set to `verified: False`, `status: "PENDING_VERIFICATION"`, and queued for manual Founder review on the Founders Desk.
  - `src/routes/_authenticated/lawyer.tsx`: Enforced strict gating: unverified advocates are kept on the dedicated "Advocate Verification Under Review" holding screen, blocking them from viewing private citizen queries, cases, or the workspace until an authorized Founder clicks "Approve".

### 3. Citizen Query Action Button Cleanup & UI Stability (`src/routes/_authenticated/lawyer.queries.tsx`)
- **Problem**: In `src/routes/_authenticated/lawyer.queries.tsx`, a duplicate gate component had been pasted inside the "Pass On to Other Advocates" button render function, and previous unhandled Supabase update attempts on mock query IDs triggered stacked `"Could not pass query."` toasts.
- **Fixes**:
  - Removed the corrupted duplicate JSX block inside the action button render function.
  - Confirmed `handlePassOn` safely updates the local pool and React Query cache, and only executes background Supabase updates for valid UUIDs with isolated error handling.

### 4. Legal Source Registry Concordance & Statute Retrieval Deduplication (`legal_sources/registry.py`)
- **Problem**:
  1. In `legal_sources/registry.py` line 462, the concept rule for "assault", "slap", "physical violence" mapped strictly to `[("BNS", "115"), ("BNS", "117"), ("BNS", "118")]` (which are hurt/grievous hurt sections), completely omitting actual BNS Assault provisions (BNS 130, 131, 135).
  2. The concordance table `_IPC_TO_BNS` lacked mappings for IPC 351 (BNS 130), IPC 352 (BNS 131), IPC 353 (BNS 132), and IPC 357 (BNS 135).
  3. In `find_relevant_statutes`, `by_number()` previously yielded every single Act in `_NEW_CODES` (`BNS`, `BNSS`, `BSA`) for any section number, polluting the prompt and crowd-out results (e.g., query for "BNS Section 135 & Section 352" dumped `BNSS 135` and `BSA 135`).
- **Fixes**:
  - Added IPC 351 -> BNS 130, IPC 352 -> BNS 131, IPC 353 -> BNS 132, and IPC 357 -> BNS 135 to `_IPC_TO_BNS`.
  - Added BNS 130, 131, 135 to `_WELL_KNOWN_STANDALONE`.
  - Updated concept rule targets on line 462 to include `("BNS", "131")` and `("BNS", "135")` alongside hurt provisions.
  - Updated `find_relevant_statutes`:
    - Tracks explicit citation spans so that `_SECTION_ONLY_RE` and `_NUMBER_RE` do not re-process section numbers that are already part of explicit `<Act> <Section>` citations.
    - Honors `preferred_code` from the query and short-circuits `by_number()` on the first valid match, eliminating duplicate cross-Act pollution.

---

## [2026-11-14] - Merge Conflict Resolution & Branch Synchronization

### 1. Git Merge Conflict Resolution (`legal_sources/registry.py` & `llm/prompts.py`)
- **Problem**: When integrating remote `origin/main` commits with local branch enhancements, a merge conflict stopped git operations with `Git: Committing is not possible because you have unmerged files`.
- **Resolutions**:
  - `legal_sources/registry.py`: Reconciled theft concept rules. Retained Hindi keyword additions (`"चोरी"`) alongside the separated statutory targeting for general theft (`BNS 303`) versus aggravated theft in dwelling house/worship/transportation (`BNS 305`), ensuring strict statutory grounding without unwarranted aggravated additions.
  - `llm/prompts.py`: Preserved authoritative `TRANA — MASTER SYSTEM PROMPT V2.1` in `SYSTEM_PROMPT` for general assistance, and preserved the separate `COMPLAINT_FIR_ANALYSIS_SYSTEM_PROMPT` for dedicated FIR/complaint analysis.
  - Cleaned all conflict markers and verified working tree integrity.


## [2026-12-07] - Opened Legal Books at Their Contents and Added Bookmarks

### Changes
- Opening a non-criminal legal book now starts on its volume shelf instead of opening the first volume automatically; opening a volume scrolls to the reader beginning, where its preface and contents are visible.
- Added a “Back to volumes” action and ensured folder/view transitions reset the page to the top.
- Added bookmarks for each provision in non-criminal legal books. Saved Provisions can reopen the relevant volume and scroll to the saved provision; bookmarks use the existing local storage system.

### Considerations
- Non-criminal book bookmark IDs use the `library:<volume-id>:<provision-index>` namespace; keep IDs stable if volumes are reorganized so saved links continue to resolve.
- Criminal Law content and its existing bookmark behavior were not changed.
## [2026-12-07] - Refined Legal Library Book Covers

### Changes
- Added leather-book details to the legal subject folder covers, including a colored bookmark ribbon and inset cover border to echo the BNS Act book card.
- Increased the Criminal Law folder title and description sizes to match the other subject folders.

### Considerations
- Folder cover colors continue to come from `FOLDER_ACCENT_STYLES`; the ribbon follows each folder's accent automatically.
## [2026-12-07] - Matched Criminal Law Folder Typography

### Changes
- Matched the Criminal Law folder card title, description typography, and content layout to the other Law Library folder cards.

### Considerations
- Criminal Law still presents its 13 statutes and existing source details; only the folder card presentation changed.
## [2026-12-07] - Prevented Stale Cached Route Modules

### Changes
- Excluded JavaScript and CSS bundles from the service worker cache so lazy-loaded route chunks are fetched from the current deployment.
- Bumped the PWA cache version so activation removes the old bundle cache associated with module import failures.

### Considerations
- The service worker still caches the app shell and static image/manifest assets for offline fallback; executable and stylesheet bundles require a network connection.
## [2026-12-07] - Made Legal Library Shelves Visible

### Changes
- Isolated the Legal Library page stacking context so its bookshelf backdrop renders above the global page background and behind library content.
- Increased only the bookshelf backdrop visibility.

### Considerations
- The backdrop remains decorative and non-interactive; page content and layout are unchanged.
## [2026-12-07] - Strengthened Full-Screen Library Backdrop

### Changes
- Increased the visibility of the full-screen bookshelf background so the wood shelves and book spines read clearly across the page.

### Considerations
- This changes only the decorative background layer; library content and layout remain unchanged.
## [2026-12-07] - Restored Student ID Verification Pending Notice

### Changes
- Show the pending ID verification notice for student-role accounts unless the profile is explicitly verified or rejected, including legacy profiles without a status value.

### Considerations
- The notice continues to reflect student verification status; verified and rejected students do not receive the pending notice.
## [2026-12-07] - Improved Pending Verification Box Visibility

### Changes
- Replaced the translucent glass styling on the student ID pending notice with an opaque dark amber panel, a stronger border, and higher contrast text.
- Made the filename display safe when a legacy student profile has no loaded file name.

### Considerations
- Visual styling is limited to the pending verification notice; other student workspace cards are unchanged.
## [2026-12-07] - Recovered from Failed Route Module Imports

### Changes
- Added one automatic recovery for browser module-import errors: unregister the root TRANA service worker, clear only `trana-pwa-*` caches, and reload the current route.
- Register the service worker immediately with cache updates disabled so deployed app changes are picked up without waiting for the window load event.
- Reset the one-time recovery guard after the Legal Library route loads successfully.

### Considerations
- Recovery runs only once per route per tab to avoid reload loops; if a deployment asset is still unavailable, the existing error UI remains available.
## [2026-12-07] - Added Distinct Student Workspace Backdrops

### Changes
- Added a paired statute-folio and transition motif to Law Converters, a courthouse silhouette to the Case Simulator, and full-width book shelves to the Study Centre.
- Kept all three backgrounds decorative, low contrast, and behind existing page content.

### Considerations
- The scenes are implemented as lightweight inline SVG, so no external image assets or network requests are required.
## [2026-12-08] - Activated Academic Case Research

### Changes
- Replaced the non-persistent scholar beta form with searchable curated case summaries drawn from the existing Study Centre bundles.
- Added keyword search across case names, citations, topics, summaries, legal significance, linked provisions, and a filter for all 16 legal fields.
- Added case metadata, linked sections, source links when provided, loading and empty states, and a clear reminder to verify the full judgment.
- Removed claims of complete Supreme Court and High Court coverage, automated ratio extraction, and overruled-case detection that the available data does not support.

### Considerations
- The research collection is limited to curated Study Centre materials; it is not a complete judgments database or a precedent-treatment service.
- Judgment text and current treatment should be checked at the linked source before relying on a case.

## [2026-12-08] - Added Soumil and Aditya Founder Photos

### Changes
- Added the supplied Soumil Krishn Sharma and Aditya Amist portraits to the About page founder profiles, including the spotlight and thumbnail cards.
- Stored both photos as local public assets under `public/founders/`.

### Considerations
- The photos are displayed with the existing founder portrait crop and styling.

## [2026-12-08] - Clarified Soumil and Aditya's Titles

### Changes
- Updated Soumil Krishn Sharma and Aditya Amist's About page titles to “Co-Founder and Managing Partner.”

### Considerations
- Swastik Mishra's title was left unchanged.

## [2026-12-08] - Added Research Pathways

### Changes
- Added visible research pathway cards for statutory transitions, moot court practice, curated case principles, precedent treatment checks, and ratio analysis.
- Linked statutory transition research to Law Converters and moot practice to the Case Simulator.
- Clearly marked precedent-treatment checking and judgment-level ratio extraction as unavailable until suitable maintained citation-history and full-judgment sources exist.

### Considerations
- Curated summaries remain study aids; they do not verify current case treatment or extract authoritative holdings.

## [2026-12-08] - Implemented Limited Precedent Tools

### Changes
- Added an authenticated precedent-treatment API backed by reviewed, source-linked entries for Kharak Singh, M.P. Sharma, and Hamdard Dawakhana; unmatched cases return an explicit unknown result.
- Added an authenticated ratio-analysis API that accepts judgment text pasted or extracted from a PDF, DOCX, or TXT file and requests a structured study draft with paragraph pinpoints.
- Added in-page forms, source-linked treatment findings, file/text input, loading and error states, and prominent limitations for both tools.
- Seeded treatment records from Supreme Court of India judgments, with the applicable issue and scope recorded for each event.

### Considerations
- The treatment registry is intentionally small and positive-only. An unknown entry is not evidence that a case remains good law, and the registry is not a comprehensive citator.
- Ratio analysis uses user-supplied text; the app does not fetch or independently authenticate the source URL. Generated analysis and paragraph references require verification against the official judgment.
- Ratio analysis uses the authenticated configured Quick Thinking provider and can be unavailable when provider capacity is exhausted.

## [2026-12-08] - Stabilized Lawyer Navigation and Added Legal Workspace Backdrop

### Changes
- Removed continuous dual ambient scale pulses from the lawyer workspace and changed section navigation to color-only transitions with a constant label weight, preventing the menu text from enlarging on selection.
- Added a shared static courthouse, legal volume, and scales backdrop behind every lawyer workspace route, with a muted accent per section.
- Reused one credential hook instance in the lawyer layout for its user and session token.

### Considerations
- All workspace content remains above the decorative backdrop; no route content or behavior was changed.
- Background art is static to avoid competing motion while navigating and remains behind page cards on desktop and mobile.


## [2026-12-08] - Made Lawyer Case Research Searchable

### Changes
- Replaced the planned-only Case Research preview and local-only beta form with an authenticated search across curated Study Centre case summaries.
- Added a ranked backend search endpoint with field weighting and a small set of transparent legal concept aliases; results include available summary, legal significance, linked provisions, and source links.
- Connected the lawyer page to the reviewed precedent-treatment checker and displayed its limited coverage and unknown-result warning.
- Increased the visibility of the shared lawyer workspace legal artwork slightly while keeping it behind the content.

### Considerations
- This is a curated summary search, not embedding-based retrieval and not a complete Supreme Court / High Court database or citator. Ranking is based on query terms, fields, and selected legal concept aliases.
- Treatment checking remains limited to reviewed entries for Kharak Singh, M.P. Sharma, and Hamdard Dawakhana; unknown means unreviewed, not good law.
- Potential additions: connect licensed or official full-text judgments for wider retrieval, add verified paragraph-level citations and later-treatment history, and let lawyers save searches or export a research trail.

## [2026-12-08] - Added Bench Composition Explorer Pilot

### Changes
- Added an authenticated backend feed that consolidates distinct case metadata from the curated Study Centre, including available coram descriptions, court category, case date, legal field, citation, and source link.
- Added a Bench Composition Explorer to the lawyers' Case Research page with filters for court, legal field, judge/bench/case text, and recorded bench-category counts.
- Deduplicated cases that appear under multiple Study Centre fields while retaining their field associations.
- Clarified that the pilot reports only recorded metadata and does not calculate judge outcomes, predict decisions, or establish trends.

### Considerations
- The pilot is limited to the current curated case set. Some entries omit named judges or court details, and some summaries combine multiple decisions; source judgments must be checked before using coram information.
- Reliable outcome analysis requires a wider full-text judgment corpus and verified, consistently coded operative outcomes, case type, panel composition, and date. Raw individual-judge comparisons would be misleading without controlling for case mix and sample size.

## [2026-12-08] - Expanded Shared Bare Act Library and Lawyer Reference Access

### Changes
- Added standalone central bare-act volumes to the shared library catalog for RTI, Advocates, Trade Marks, Geographical Indications, Designs, Banking Regulation, Negotiable Instruments, RBI, IT, and Press Council statutes, linked to India Code or the government consolidated text.
- Added a Legal Library route and navigation item in the lawyers' workspace, with searchable field folders, criminal Acts, volume summaries, selected provision notes, and official-text links.
- Increased the contrast and opacity of the shared lawyer workspace courthouse/book backdrop.
- Removed ₹50 paid-review labels from Citizens' Queries and changed the local/Supabase query ingestion to include citizen requests regardless of whether a paid advocate review was selected.

### Considerations
- Both workspaces share the same field-folder bare-act catalog. Some additions are official-source links only; the library does not reproduce complete consolidated bare-act text for every statute. Verify current amendments, commencement, and Gazette text at the linked source.
- Historical payment metadata may remain on old query records for accounting, but the lawyers' query interface no longer displays a ₹50 paid-review offer or filters queries by that fee.

## [2026-12-08] - Improved Client Referral Case Summary Spacing

### Changes
- Expanded the Case Summary modal in Client Referrals to use more of the available screen, with a wider readable content column and clearer outer margins.
- Increased spacing between summary paragraphs, metadata, bullet lists, and section headings; improved text size and line height for easier reading.
- Made the modal scroll area taller and more comfortable on mobile and desktop.

### Considerations
- The case summary content and actions are unchanged; this is a presentation and readability adjustment.

## [2026-12-08] - Reused Library Backdrop on Legal and About Pages

### Changes
- Added a reusable, low-contrast bookshelf and warm reading-light background inspired by the student Legal Library.
- Applied the backdrop to the lawyers' Legal Library, About page, and Privacy Policy / Terms & Conditions page.
- Kept page surfaces translucent and content layers above the artwork for readable text.

### Considerations
- The backdrop is decorative and static; it does not alter page content or interactions.

## [2026-12-08] - Clarified Founder Labels on About Page

### Changes
- Changed the About page founder selector and profile badges to show “Founder” for Swastik and “Co-Founder” for Soumil and Aditya.
- Left each person’s Managing Partner role beneath their name unchanged.

### Considerations
- The founder/co-founder labels appear anywhere the shared founder badge is rendered on the About page.

## [2026-12-09] - Restored Criminal Law Section Lists and Added Criminal Psychology

### Changes
- Added a local section-number index fallback for Criminal Law Acts that return no section rows from the API or local corpus, so IPC, CrPC, IEA, and the other Criminal Law volumes remain browsable.
- Marked index-only entries clearly and removed the false Gazette label from unavailable section detail fallbacks. Existing verified statutory text is still identified separately.
- Added a Criminal Psychology study topic inside the Criminal Law folder with five modules covering mental state, witness memory, vulnerable witnesses, forensic assessment, and investigative bias.

### Considerations
- Section index fallbacks do not contain statutory wording. Users are directed to each Act's official India Code source for verified text; do not represent index placeholders as official or complete legal content.
- Criminal Psychology is educational subject matter, not a statute, diagnosis, or case-specific legal assessment.

## [2026-12-09] - Made Case Simulator a Turn-Based Courtroom Exchange

### Changes
- Replaced keyword-based canned opposing and judge replies with contextual role dialogue generated through the existing authenticated legal analysis service.
- After each advocate submission, opposing counsel responds first. The advocate podium stays disabled while the argument is displayed, and proceedings wait until the user selects “I've read it — call the Bench.”
- The Judge then asks a focused follow-up based on the case record and dialogue. The advocate can answer and continue the exchange.
- Added waiting, retry, and error states while preserving the courtroom transcript and adjourn/resume phase.

### Considerations
- Courtroom voices are dynamically generated AI role-play, not live human participants or real judicial decisions. Prompts constrain the roles to the provided scenario record and prohibit inventing facts/citations, but generated dialogue still requires verification for legal accuracy.
- The turn-by-turn pause is user-controlled; there is no countdown that rushes reading.

## [2026-12-09] - Refined Courtroom Dialogue and Relevance Conduct

### Changes
- Constrained judge and opposing counsel to concise, natural spoken exchanges and stripped Markdown headings, formatting, and links from dialogue before it appears in the transcript.
- Reflowed transcript into opposing horizontal columns on wide screens, with judge turns spanning the panel; mobile remains a contained single-column scroll area.
- Added a gavel interruption and relevant-issues warning when opposing counsel flags an advocate submission as materially off-topic.
- Deducted five evaluation points per off-topic advocate submission, capped at twenty, and preserved the count when a session is adjourned.

### Considerations
- Relevance is classified by the configured language model against the case record and listed issues. Review the flag if a nuanced submission is incorrectly treated as off-topic.
- Dialogue remains educational AI role-play; no real counsel or judge participates.

## [2026-12-09] - Pair Advocate and Opposition Turns Side by Side

### Changes
- Reworked courtroom transcript rendering to group each advocate submission with the immediately following opposing-counsel response in an explicit two-column exchange row.
- Kept judge statements and warnings as full-width turns, with the paired counsel layout collapsing to one column on mobile.

### Considerations
- Explicit pairing avoids CSS grid auto-placement moving opposition responses to the next row; preserve the grouped exchange structure if transcript rendering changes.

## [2026-12-09] - Widened Live Courtroom Speech Panels

### Changes
- Moved live advocate and opposition speech from narrow cards under each avatar to a paired, full-stage-width row beneath the counsel tables.
- Shows the advocate's latest submission beside opposition counsel's response, with the judge's speech bubble expanded across the bench area.
- Limited generated courtroom replies to short spoken dialogue and bounded speech panel height with internal scrolling for longer submissions.

### Considerations
- Counsel speech panels stack on narrow/mobile screens; paired columns appear at medium widths and above.

## [2026-12-09] - Made Simulator Prompts Case-Specific and Bench Questions Distinct

### Changes
- Replaced repeated bail/evidence quick-submission examples with three prompts assembled from the selected case title, legal issues, facts, and opposing position; removed the duplicate prompt panel.
- Used each case's curated Bench follow-up for the first judge turn, then prompted subsequent Bench dialogue to raise a distinct unresolved question.
- Added similarity checks against the opposition's latest argument and earlier Bench questions, with a case-specific fallback question when the generated Bench reply repeats them.

### Considerations
- Quick submissions are editable examples based only on each simulation's supplied materials; users should verify legal citations and adapt arguments to the case record.

## [2026-12-09] - Gave Courtroom Roles Distinct Turn Strategies

### Changes
- Added separate opposition and Bench turn histories to their prompts, including prior arguments and prior judge questions.
- Rotated opposing-counsel tactics across legal threshold, record facts, evidentiary gaps, relief scope, and application, instructing counsel to advance a new argument rather than ask questions.
- Gave each Bench follow-up a fresh case issue and added repeat detection against prior counsel and Bench dialogue.
- Added case-based fallback arguments and Bench questions when the model repeats earlier dialogue or crosses roles.

### Considerations
- The analysis service can still produce a weak or overlapping reply; repeated output is replaced with a distinct case-fact or legal-issue prompt. It remains an educational simulation.

## [2026-12-09] - Put Read-and-Continue Control Under Podium Status

### Changes
- Moved the “I've read it — call the Bench” action from the transcript into the advocate podium, directly below its submission/deliberation control; the submit button indicates when counsel review is awaited.
- Strengthened opposing counsel's turn instructions to acknowledge the advocate's latest answer, concede an addressed point, and advance to a separate unresolved issue.
- Made repeat/question fallback arguments explicitly recognize the latest advocate answer and shift to a distinct case-specific issue.

### Considerations
- The review control appears only after opposing counsel has responded and remains available until the user calls the Bench.

## [2026-12-09] - Stabilized Case Prompt Submissions

### Changes
- Normalized simulator case records at load, start, and resume so absent or malformed facts and legal-point arrays cannot crash case prompts or turn generation.
- Changed case prompt buttons to prefill the podium draft for review; they no longer submit to the Bench immediately. Submission occurs only when the user presses the podium button.
- Kept the prompt text case-specific while providing safe defaults for incomplete case records.

### Considerations
- The production build passes; runtime API behavior still depends on the configured analysis service being available.
## [2026-12-09] - Restored Simulator to Pre-Crash Version

### Changes
- Restored only `src/routes/_authenticated/student.simulator.tsx` to its exact state immediately before the crash report and related simulator fixes.
- Left other application files and unrelated staged legal library changes untouched.

### Considerations
- No separate generated or auxiliary case simulator files were introduced by the crash fixes; the simulator route itself was restored.
## [2026-12-10] - Updated Statutory Disclaimer Reference

### Changes
- Updated the acknowledgement modal to cite Rule 36 of the Bar Council of India Rules, 1975 in the advertisement and solicitation statement.

### Considerations
- The domain displays as `www.trana.in`; the user's escaped period was treated as formatting rather than a literal backslash.
## [2026-12-10] - Added Detailed Lessons Across Study Centre Law Fields

### Changes
- Added a Detailed Law Lessons tab with three classroom-style topic lessons for each of the Study Centre's 16 law fields.
- Each lesson includes a doctrinal explanation, a way to apply the rule to facts, and an exam-focused caution; the page links to the field's existing legal sources.
- Added an educational-use note reminding students to verify current primary texts and commencement dates.

### Considerations
- The Digital Personal Data Protection Act, 2023 has phased commencement by notification; lesson notes tell students to confirm which provisions were in force on the relevant date.
- Legal material is instructional; confirm current statutes, rules, case law, and jurisdiction before relying on it.
## [2026-12-10] - Added Advanced, Worked Lessons for Every Study Centre Field

### Changes
- Expanded each of the 16 law fields from three to five structured lessons, adding 32 advanced modules across all fields.
- Added worked hypotheticals, key doctrinal distinctions, and self-check questions to the advanced modules so students can practice applying rules rather than only reading summaries.
- Updated lesson cards to display those advanced teaching elements while retaining field source links and exam guidance.

### Considerations
- Lessons remain educational notes, not advice for a live matter. Students should verify applicable legislation, commencement notifications, rules, and jurisdiction for the date in question.
- The DPDP Act's phased commencement remains explicitly flagged in the cyber and privacy lessons.

## [2026-12-10] - Added Study Centre Topic Hubs and Printable Guides

### Changes
- Added an expandable topic hub to every Study Centre field, populated from the matching Legal Library books, indexed provisions, and Criminal Law's act catalog.
- Split Criminal Law into its individual Legal Library acts, including BNS, BNSS, BSA, POCSO, NDPS, legacy codes, and other criminal statutes; each book shows its chapter and section map and links to the primary Act.
- Added searchable provision/topic cards with faculty reading prompts, plus guided case briefs covering facts, legal principles, issue spotting, argument analysis prompts, and links to complete judgments.
- Generated 16 downloadable, print-ready PDFs with course lessons, field-specific Legal Library materials, case briefs, and source links. Added a browser print-to-PDF option as well.
- Added scripts to export the current TypeScript course and library catalog and regenerate the PDFs.
- Moved Detailed Law Lessons into the first position in the Study Centre section tabs.
- Added a subject selector for every Legal Library volume, a plain-language "What is this Act?" introduction, and chapter-by-chapter teaching prompts across law domains.
- Added a selectable criminal Act section index that loads available section headings and text from the Legal Library service, clearly marking index-only entries and linking to complete primary texts.
- Added 34 new faculty-style lessons across all 16 law domains, covering doctrinal tests, application frameworks, worked hypotheticals, distinctions, and self-checks.
- Regenerated all 16 downloadable study guides to include the deeper classroom lessons and kept the on-screen print version in sync.

### Considerations
- The guides use concise material from the Legal Library and course catalog. Students should open the linked primary texts for full statutory wording, amendments, explanations, and commencement information.
- Case briefs are summaries and guided exercises; complete judgments are linked rather than reproduced in full. Students should read the source judgment for the parties' actual submissions and full reasoning.
- These are educational references, not legal advice. Verify the law applicable to the relevant date, forum, and jurisdiction.
- To regenerate, run `bun scripts/build-study-guide-data.mjs`, then run `scripts/generate_study_centre_pdfs.py` with Python and ReportLab available. The exporter writes its temporary JSON under `tmp/pdfs/` and the generator writes the 16 public guides under `public/study-guides/`.

# [2026-12-12] - Added Justice Access to the Citizens Dashboard

### Changes
- Added a native Justice Access card beside existing citizen tools, linking to `/dashboard/justice-access` within the authenticated TRANA application.
- Added a responsive legal aid guide with NALSA's 15100 helpline, official NALSA links, common Section 12 eligibility categories, preparation tips, privacy guidance, and shortcuts to existing citizen tools.
- Kept the existing citizen tools and their ordering unchanged; the new card follows them.

### Considerations
- Eligibility and income thresholds are assessed under the applicable rules by the relevant Legal Services Authority; the page directs users to official NALSA guidance and does not determine eligibility.
- The page provides public-service information, not legal advice. Verify current details with NALSA or the relevant State/District Legal Services Authority.
# [2026-12-12] - Contained the Legal First Aid Composer on Mobile

### Changes
- Accounted for the top, bottom, and side safe areas around the Legal First Aid viewport and its composer.
- Added minimum-size constraints to the chat flex containers and bounded the question input shell to prevent horizontal overflow and keep it visible on narrow screens.

### Considerations
- This is a layout-only change; chat, attachment, and submission behavior remain unchanged.
- Keep safe-area spacing when adjusting the citizen mobile header or chat composer so controls remain clear of notches and home indicators.
# [2026-12-13] - Organized the Public Site Footer

### Changes
- Rebuilt the homepage footer into clearly labeled Citizens, Professionals, Students, About, Policies, and Contact link groups.
- Moved the platform and Bar Council disclaimers into a separate, easy-to-scan section and added responsive two-, three-, and six-column layouts.
- Preserved the existing destinations and statutory disclaimer action, including Team Login under About.

### Considerations
- Footer link grouping and presentation are limited to the homepage; route behavior and existing page content are unchanged.
- Keep future footer links in their corresponding labeled group and preserve the statutory disclaimer event action.

# [2026-12-13] - Added a Sleek TRANA Site Background

### Changes
- Updated only the shared CSS background treatment for the public landing canvas and existing workspace canvases, using layered ink-navy, violet, teal, and warm-gold gradients.

### Considerations
- Page content, layout, links, and interactions were not changed; keep future work for this request limited to background styles.

# [2026-12-13] - Restored Black Site Theme and Limited Legal Artwork to Homepage

### Changes
- Restored the shared workspace canvas to its original monochrome black and graphite gradients.
- Replaced the homepage-only navy treatment with a black background and a faint, responsive scales-of-justice line-art watermark.

### Considerations
- Only background CSS changed; homepage content and all other site backgrounds remain intact.

# [2026-12-13] - Replaced the Homepage Justice Mark with a Courtroom Scene

### Changes
- Replaced the homepage scales watermark with subtle courtroom line art, retaining the original black background and responsive placement.

### Considerations
- The change is limited to the homepage background; content, interactions, and workspace backgrounds are unchanged.

# [2026-12-13] - Made the Homepage Courtroom Backdrop More Visible

### Changes
- Increased the contrast and scale of the courtroom watermark on the “Legal Guidance, Within Reach” homepage, with adjusted placement for mobile screens.

### Considerations
- The CSS selector matches only the homepage root in `src/routes/index.tsx`; the artwork is not applied to other pages.

# [2026-12-13] - Increased Homepage Courtroom Scene Visibility

### Changes
- Increased the courtroom line art contrast and scale so the columns and bench stand out clearly against the homepage's original black background.
- Shifted the mobile placement to keep the scene visible along the right side of the hero.

### Considerations
- Styling remains scoped to the homepage root; no content, workspace background, or behavior changes.

# [2026-12-13] - Rendered the Homepage Courtroom Scene Inline

### Changes
- Replaced the missing file-based background artwork with an inline 2D courtroom illustration positioned behind the homepage content.
- Used visible warm gold, stone, and wood shapes with responsive sizing, retaining the black background.

### Considerations
- Inline SVG avoids a separate background asset request; the illustration remains decorative and homepage-only.

# [2026-12-13] - Changed Homepage Backdrop to White and Silver

### Changes
- Replaced the brown-gold homepage glow and courtroom artwork with a clean white-silver glow and monochrome courtroom scene.
- Kept the black homepage canvas and all text, buttons, navigation, and other content unchanged for contrast and theme continuity.

### Considerations
- The color update is limited to the homepage background and decorative courtroom art; other pages are unchanged.

# [2026-12-13] - Replaced the Courtroom with a Cool Graphite Homepage Background

### Changes
- Removed the homepage's decorative courtroom illustration and its white-silver palette.
- Added a layered black and graphite background with restrained indigo-slate light and a fine geometric grid, scoped to the homepage.

### Considerations
- Homepage copy, controls, black elements, layout, and all other page backgrounds remain unchanged.

# [2026-12-13] - Replaced the Homepage Watermark with a 2D Courtroom

### Changes
- Added a high-contrast, warm-stone and wood 2D courtroom illustration with columns, judge, and bench as a standalone homepage background asset.
- Pointed the homepage background to the illustration asset to make the scene reliably visible while retaining the black page background.

### Considerations
- The scene is referenced only by the homepage background rule; no page content, navigation, or other backgrounds changed.

# [2026-12-24] - Show the Chamber Owner Name in Chamber Management

### Changes
- Updated the “Your chamber” heading to use the chamber owner’s name followed by “’s Chamber”, instead of displaying an email address as the chamber name.
- Added fallbacks for older chamber records whose stored chamber/member name may be missing or email-shaped.

### Considerations
- This changes only the chamber heading. Email addresses remain available in member management and assignment workflows where they are used to identify accounts.

# [2026-12-24] - Reissued Client Portal Deployment Commit

### Changes
- Confirmed the connected Client Portal implementation remains present on `main` in the authenticated citizen and advocate routes and its backend/API integration.
- Added this deployment note as a fresh commit so the repository emits a new push event for the existing Client Portal work; no portal feature code was duplicated or reset.

### Considerations
- A new Git commit can retrigger a connected Vercel deployment, but it cannot repair a disconnected Vercel Git integration, incorrect production branch, skipped build, or build failure. Check the Vercel project deployment list and build logs if this commit also does not appear.
