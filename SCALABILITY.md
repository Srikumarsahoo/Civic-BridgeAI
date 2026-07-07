# Scalability And Reliability Notes

## Fast MVP Choices

- Static service catalog keeps the first load fast.
- API routes isolate AI and complaint behavior.
- Mock fallback keeps the app usable without keys or databases.
- Client-side persistence supports hackathon demos without provisioning delays.

## Production Upgrade Path

1. Database
   - Supabase/Postgres tables for services, complaints, users, departments, timeline events, and audit logs.
   - Row Level Security for citizen-owned complaint access and department scopes.

2. Retrieval-Augmented Generation
   - Store policy chunks and service pages in pgvector.
   - Retrieve relevant service rules before asking Gemini.
   - Return citations and confidence labels.

3. Open311 Integration
   - Map local service codes to Open311 `service_code`.
   - POST official service requests for cities that support Open311.
   - Poll status endpoints for timeline updates.

4. Reliability
   - Add queue-based complaint submission retries.
   - Add SLA reminder jobs.
   - Add AI rate limiting.
   - Add structured logging and uptime monitoring.

5. Accessibility
   - WCAG 2.2 AA audit.
   - Screen-reader testing.
   - Voice input and read-aloud support.
   - Assisted-digital mode for kiosks and public service centers.

6. Security
   - Role-based access control.
   - Input validation with schema checks.
   - PII minimization and masking.
   - Audit trails for all department actions.
