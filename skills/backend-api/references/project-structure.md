# Project Structures

## Node: Express (feature-based)
```
src/
├── app.ts               # Express app, middleware, error handler
├── server.ts            # Starts the HTTP server
├── config/env.ts        # Validated env vars (Zod)
├── modules/
│   └── posts/
│       ├── posts.routes.ts
│       ├── posts.controller.ts
│       ├── posts.service.ts
│       ├── posts.repository.ts
│       ├── posts.schema.ts
│       └── posts.test.ts
├── middleware/          # auth, rateLimit, requestId, errorHandler
└── lib/                 # db client, logger, errors
```

## Node: NestJS
Use the CLI (`nest g resource posts`). Keep DTOs with `class-validator`, enable `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true })` globally, and use Guards for auth.

## Python: FastAPI
```
app/
├── main.py              # FastAPI app, routers, exception handlers
├── core/config.py       # pydantic-settings
├── db/session.py        # SQLAlchemy engine/session
├── models/              # ORM models
├── schemas/             # Pydantic request/response models
├── routers/posts.py
├── services/posts.py
└── tests/
alembic/                 # Migrations
```

## Python: Django
- One app per domain (`posts`, `accounts`).
- Django REST Framework: serializers for validation, viewsets + routers, permission classes per view.
- Settings split: `settings/base.py`, `dev.py`, `prod.py`; secrets from env.

## Tooling defaults
- TypeScript strict mode, ESLint, Prettier; Python: Ruff + mypy.
- Prisma or Drizzle (Node), SQLAlchemy or Django ORM (Python).
- Tests: Vitest/Jest + Supertest; Pytest + httpx.
