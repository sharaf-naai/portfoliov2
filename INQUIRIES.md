# Project inquiries

Configure these server-only variables in the deployment environment or in the ignored local `.env.local`, then restart the server.

- `RESEND_API_KEY` — a Resend key with permission to send mail.
- `INQUIRY_FROM` — a sender email address on a domain verified in that Resend account.

The recipient is `studio.email` in `lib/content.ts`. The visitor's address is used for replies. The form reports acceptance only after [Resend returns a message ID](https://resend.com/docs/api-reference/emails/send-email). Check delivery and bounces in Resend. Identical retries use the same [idempotency key](https://resend.com/docs/dashboard/emails/idempotency-keys) for the provider's 24-hour window.

The route limits requests to five per minute per Vercel client IP when available, otherwise 30 per minute shared per server instance. For horizontally scaled deployments configure a shared rate limit for POST /api/inquiry at the host or reverse proxy. No request bodies are logged or stored by the application.
