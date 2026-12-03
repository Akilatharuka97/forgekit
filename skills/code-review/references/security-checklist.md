# Cross-Stack Security Checklist

## Input & output
- [ ] All external input validated (type, length, format) on the server
- [ ] Output encoded/escaped for its context (HTML, attribute, URL, JS, SQL)
- [ ] No `eval`, `new Function`, `dangerouslySetInnerHTML`, `innerHTML`, or `unserialize` with user input
- [ ] File uploads: type checked by content, size limited, stored outside web root or with safe names

## Authentication & authorization
- [ ] Every protected route checks auth **and** permission for the specific object
- [ ] Passwords hashed (argon2/bcrypt); no custom crypto
- [ ] Session cookies `HttpOnly`, `Secure`, `SameSite`
- [ ] CSRF protection on state-changing requests (tokens/nonces or SameSite cookies)
- [ ] Rate limits on login, signup, password reset, OTP

## Data
- [ ] Parameterized queries everywhere
- [ ] Least-privilege database users
- [ ] Sensitive fields excluded from API responses and logs

## Secrets & config
- [ ] No API keys, passwords, or tokens committed (check `.env`, config files, mobile bundles, front-end code)
- [ ] `.env` and credential files in `.gitignore`
- [ ] Debug mode / verbose errors off in production

## Dependencies
- [ ] No known-vulnerable packages (`npm audit`, `pip-audit`, `composer audit`)
- [ ] Lockfiles committed; unused dependencies removed

## Transport & headers
- [ ] HTTPS only; HSTS
- [ ] Content-Security-Policy, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, frame protections
- [ ] CORS limited to known origins (no `*` with credentials)

## Common stack-specific traps
| Stack | Trap |
|------|------|
| WordPress | Missing nonce/capability check; unescaped `echo`; `$wpdb` without `prepare()` |
| React/Next.js | Secrets in `NEXT_PUBLIC_*`; Server Actions without auth checks |
| Node | Prototype pollution via object merge; unhandled promise rejections |
| Python | `pickle`/`yaml.load` on untrusted data; `DEBUG=True` in production |
| Mobile | Secrets in the app bundle; tokens in plain storage; disabled TLS verification |
