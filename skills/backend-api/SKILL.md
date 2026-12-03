---
name: backend-api
description: Design, build, and review backend services and APIs with Node.js (Express, NestJS, Next.js route handlers) or Python (FastAPI, Django). Use for REST/GraphQL endpoint design, database schemas and queries, authentication and authorization, validation, error handling, background jobs, caching, and API security reviews.
---

# Backend & APIs

Build backends that are **secure, predictable, and easy to evolve**. Match the framework and conventions already used in the project.

## Modes

| Mode | Trigger | What to do |
|------|---------|-----------|
| **Build** | "create an endpoint / API / service / schema" | Follow the *Build workflow* |
| **Review** | "review / audit / secure / optimize this API" | Run the *Checklist*, return fixes ranked P0/P1/P2 with code |
| **Scaffold** | "start a new API / service" | Use `assets/` templates and `references/project-structure.md` |
| **Teach** | Always on, kept short | One-line **Why:** for design and security decisions |

## Build workflow

1. **Model the resource.** Define entities, relationships, and constraints. Write the schema/migration first.
2. **Design the contract.** Routes, methods, request/response shapes, status codes, and error format (see `references/api-design.md`). Write it as an OpenAPI spec or typed schemas.
3. **Validate at the edge.** Every input is validated with a schema (Zod / Pydantic / class-validator) before it touches business logic.
4. **Layer it.** Route/controller → service (business logic) → repository/ORM (data). Controllers stay thin.
5. **Secure it.** Authentication, then authorization per resource (check ownership, not just "logged in").
6. **Handle errors centrally.** One error handler that maps errors to the standard error format; never leak stack traces.
7. **Test it.** Unit tests for services, integration tests for endpoints (happy path + auth failure + validation failure).

## Checklist

**API design**
- [ ] Resource-based URLs, plural nouns (`/users/{id}/orders`), correct HTTP verbs
- [ ] Correct status codes (201 created, 204 no content, 400/401/403/404/409/422, 500)
- [ ] Consistent error shape; pagination on list endpoints; versioning strategy (`/v1`)

**Security (OWASP API Top 10)**
- [ ] Authorization checked per object (prevents broken object-level authorization, BOLA/IDOR)
- [ ] Passwords hashed with bcrypt/argon2; tokens short-lived; refresh tokens rotated
- [ ] Parameterized queries / ORM only; no string-built SQL
- [ ] Rate limiting on auth and expensive endpoints
- [ ] CORS restricted to known origins; security headers set
- [ ] Secrets only from environment variables / secret manager; `.env` in `.gitignore`
- [ ] No sensitive data in logs or responses (password hashes, tokens, internal IDs where not needed)
- [ ] Mass-assignment protection: only whitelisted fields are writable

**Data**
- [ ] Migrations for every schema change; indexes on foreign keys and frequent filters
- [ ] Transactions for multi-step writes; no N+1 queries
- [ ] Timestamps (`created_at`, `updated_at`) in UTC

**Reliability**
- [ ] Timeouts and retries for outbound calls; idempotency keys for payments/webhooks
- [ ] Long work moved to background jobs (BullMQ, Celery)
- [ ] Health check endpoint; structured logging with request IDs

## References
- `references/api-design.md`: REST conventions, error format, pagination, auth flows
- `references/project-structure.md`: folder layouts for Express/NestJS and FastAPI/Django
- `assets/express-route-template.ts`: validated, layered Express route
- `assets/fastapi-route-template.py`: validated FastAPI router
