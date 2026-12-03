# API Design Conventions

## URLs & methods
| Action | Method | Path | Success |
|--------|--------|------|---------|
| List | GET | `/v1/posts?page=1&limit=20` | 200 |
| Read | GET | `/v1/posts/{id}` | 200 / 404 |
| Create | POST | `/v1/posts` | 201 + `Location` header |
| Replace | PUT | `/v1/posts/{id}` | 200 |
| Update | PATCH | `/v1/posts/{id}` | 200 |
| Delete | DELETE | `/v1/posts/{id}` | 204 |

- Use kebab-case paths, camelCase (JS) or snake_case (Python) JSON consistently.
- Filtering: `?status=published&sort=-createdAt`.
- Nested resources only one level deep.

## Error format (consistent everywhere)
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Some fields are invalid.",
    "details": [{ "field": "email", "message": "Must be a valid email." }],
    "requestId": "req_8f2a..."
  }
}
```

## Pagination
- Offset (`page`, `limit`) for small/admin lists.
- Cursor (`cursor`, `limit`, returns `nextCursor`) for large or real-time feeds.
- Always cap `limit` (e.g. max 100).

## Authentication patterns
| App type | Recommended |
|----------|-------------|
| Web app with same-site backend | Session cookie (`HttpOnly`, `Secure`, `SameSite=Lax`) |
| SPA + separate API / mobile | Short-lived access token (≈15 min) + rotating refresh token |
| Third-party integrations | OAuth 2.0 / API keys with scopes, stored hashed |

- Never store tokens in `localStorage` when a cookie is possible (XSS exposure).
- Use a well-tested library (Auth.js, Passport, Lucia-style patterns, FastAPI security utils, Django auth) rather than custom crypto.

## Webhooks
- Verify signatures, respond 2xx quickly, process asynchronously, and make handlers idempotent.
