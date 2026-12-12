# please-access-web

Marketing / landing page for please-access.com.

## Env vars

- `TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` — Cloudflare Turnstile widget for the contact form. Needs its own site registered for the please-access.com / web-dev.please-access.com domains (do not reuse please-payment's keys).
- `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASSWORD` — outbound mail for the contact form.
- `CONTACT_TO_EMAIL` — inbox that receives contact form submissions (defaults to `contact@dev-hubs.com`).
