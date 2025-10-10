# Architecture & Delivery Blueprint

## Product Context
Codex Career Management is a role-based portal for experts, organizations, and administrators to manage certification workflows, projects, and support interactions. The prototype ships only mocked data. To reach production we must add a real backend, data persistence, and hardened UX flows while preserving the current component catalogue.

## Platform Stack Decisions
- **Backend-as-a-Service**: Supabase powers authentication, row-level security, and the primary PostgreSQL data store. Client access is centralised through `services/supabase-client.ts`, which expects `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to be supplied via `.env` or Netlify environment variables.
- **Frontend Hosting**: Netlify builds the Vite bundle (`netlify.toml`) and serves the SPA using an SPA redirect. Set Netlify environment variables to mirror `.env.example`.
- **CI/CD**: GitHub Actions (`.github/workflows/ci.yml`) runs lint → test → build on every push/PR. Successful pushes to `main` trigger an automated Netlify deploy when `NETLIFY_AUTH_TOKEN` and `NETLIFY_SITE_ID` secrets are present.

## Frontend Application
- **Runtime**: React 18 + Vite. Single-page shell in `App.tsx` orchestrates feature modules under `components/`.
- **State**: Currently local component state with mocked fixtures. Replace with a service layer (`services/`) that wraps API calls, exposes typed hooks, and centralises error/loading handling.
- **UI System**: shadcn-derived primitives in `components/ui`. Keep tokens in `styles/globals.css`; document changes in `components/figma/`.
- **Routing**: Not yet implemented. Recommended to adopt React Router (multi-role routes) when backend sessions exist.

## Backend Service Expectations
- **Capabilities**:
  - Authentication (email/password + optional SSO) and session refresh tokens.
  - Role-aware authorization guards (expert/organization/admin).
  - CRUD APIs for Experts, Projects, Certificates, Applications, Support Tickets, Documents.
  - File uploads (document verification) with virus scanning and secure storage (S3/GCS + signed URLs).
  - Notification hooks (email/webhooks) for status changes.
- **Suggested Stack**: Node 20, NestJS or Fastify + Prisma + PostgreSQL. Alternative: Python FastAPI + SQLModel. Choose stack aligning with team skills.
- **API Contracting**: Use OpenAPI/Swagger; codify response envelopes and error codes.

## Data Model Highlights
- `Expert`: profile, education, experience, certifications, languages.
- `Organization`: company profile, projects, members.
- `Certificate` & `CertificateApplication`: status transitions, reviewer notes, fee tracking.
- `SupportTicket`: threaded communications.
- Audit tables for change history (especially for admin overrides).

## Environments & DevOps
- **Environments**: `dev` (feature validation), `staging` (UAT), `prod`.
- **CI/CD**: GitHub Actions (lint → test → typecheck → build). Deploy via container registry and IaC (Terraform or Pulumi). Add smoke tests post-deploy.
- **Secrets**: Use Vault/SOPS or cloud secret manager; avoid inline `.env` in repo. Provide `.env.example`.
- **Monitoring**: APM (New Relic/Datadog), structured logging (OpenTelemetry), uptime checks, alert routing.

## Security & Compliance
- Enforce TLS everywhere, JWT rotation, least-privileged DB roles.
- Add rate limiting, input validation, and content security policies.
- Review GDPR/개인정보보호법 obligations: consent storage, data export/delete workflows.

## Backlog Themes
- Replace mocks with service hooks.
- Implement authentication shell and protected routes.
- Build admin dashboards over live data.
- Harden file upload + verification pipeline.
- Expand automated tests (unit, integration, e2e) and visual regression for critical flows.
