# Storefront Operations Runbook

This runbook covers the Sernas Elegance Pages project (`sernaselegance`). It intentionally contains no secrets.

## Environments

| Environment | Site | D1 database | Use |
| --- | --- | --- | --- |
| Preview | `https://preview.sernaselegance.pages.dev` | `the-leather-dispatch-preview` | Test payment and operational changes with Paystack test credentials. |
| Production | `https://shopsernas.com` | `the-leather-dispatch-production` | Customer traffic. Do not configure live payment keys until the cutover checklist is complete. |

`wrangler.toml` holds the bindings. The base `DB` binding is production; `[env.preview]` overrides it. Do not point Preview at the production database.

## Normal deployment

1. Make the smallest practical change and run `npm run test` and `npm run build` locally.
2. Deploy and test Preview first:

   ```powershell
   npx wrangler pages deploy dist --project-name sernaselegance --branch preview
   ```

3. Confirm `https://preview.sernaselegance.pages.dev/api/health` returns `{"status":"ok"}` and perform the relevant user flow.
4. Promote the same built `dist` directory only after that verification:

   ```powershell
   npx wrangler pages deploy dist --project-name sernaselegance --branch main
   ```

5. Confirm `https://shopsernas.com/api/health` returns `{"status":"ok"}`.

If a deployment causes a regression, use the Cloudflare Pages Deployments screen to identify the last healthy deployment. Do not make database changes as a first response to a frontend deployment problem.

## Payment incident triage

### Customer says they paid but the order is pending

1. Obtain the Paystack reference and order receipt URL/token from the customer; do not ask them to send card details.
2. Open the order receipt. Its `GET /api/orders/:id` route performs a server-side Paystack verification when the order remains pending.
3. In the Paystack dashboard, verify the transaction status, reference, GHS amount, and metadata order reference.
4. Check the Pages Function logs and the `payment_webhook_events` table. A payment is accepted only when the signed Paystack event matches the order ID, reference, amount, currency, and success state.
5. If Paystack shows a successful, matching transaction but no accepted event is recorded, resend the event from Paystack. The webhook is idempotent, so a repeat delivery is safe.
6. Never mark an order paid by editing D1 solely from a screenshot or an email notification. Escalate a mismatch to Paystack support and preserve the order/reference for investigation.

### Webhook is failing

1. Check that the Paystack webhook URL matches the environment:
   - Preview: `https://preview.sernaselegance.pages.dev/api/webhook`
   - Production: `https://shopsernas.com/api/webhook`
2. Confirm the matching environment has `PAYSTACK_SECRET_KEY` set as an encrypted Cloudflare Pages secret.
3. A `401` means the HMAC signature is invalid; check that the secret belongs to the same Paystack mode as the webhook.
4. A `413` means the sender exceeded the 32 KiB payload limit; retain the event details and investigate before changing the limit.
5. A `503` means the D1 binding or required secret is unavailable. Check the environment binding and secret configuration before retrying.

### Reconcile old pending orders

The operator-only `POST /api/internal/reconcile-pending` route verifies old pending orders against Paystack one at a time. It never marks an order failed. By default it is a dry run; it can mark an order paid only when Paystack returns a successful payment that exactly matches the order ID, reference, amount, and currency.

1. Set a distinct high-entropy `RECONCILIATION_TOKEN` encrypted Pages secret in Preview and Production. Do not expose it in the browser, source code, terminal history, or chat.
2. Start with the default dry run for orders at least 24 hours old, up to 25 at a time. Review all `review_required_*` results manually in Paystack.
3. Only after reviewing the dry run, repeat with `{"dryRun":false}`. The route verifies again before it can promote a matching payment to paid.
4. Investigate `verification_unavailable` later; it intentionally leaves the order unchanged.

The route returns only order IDs, Paystack references, outcomes, and actions. Keep its URL and token restricted to authorized operators.

## D1 backup and recovery

### Scheduled backup

At least weekly, export production into an encrypted, access-controlled location outside this repository. The export contains customer personal information and must never be committed, emailed, or pasted into chat.

```powershell
npx wrangler d1 export the-leather-dispatch-production --remote --output <secure-backup-path>.sql
```

Record the export date, operator, file location, and checksum in the team’s restricted operations record. Test a restore only against a newly created disposable database or the Preview database after explicit approval.

### Before a migration or destructive recovery

1. Export production as above and confirm the file is non-empty.
2. Run the migration against Preview and validate the checkout and receipt flow.
3. List production migrations before applying any change:

   ```powershell
   npx wrangler d1 migrations list the-leather-dispatch-production --remote
   ```

4. Apply only reviewed, committed migrations. Cloudflare captures a backup when `d1 migrations apply` runs, but that does not replace the independent export.

### Restore guardrail

Do not run a production restore while guessing at an incident. First open an incident record, stop the harmful write path if necessary, preserve a fresh export, obtain a specific recovery timestamp/bookmark, and have a second authorized person review it. Cloudflare D1 time-travel restore can replace the database state; use it only after confirming the business impact on orders, payments, and fulfilment.

## Live Paystack cutover — final gate

Do not perform this section until all prior readiness work is complete and an owner approves going live.

1. Confirm production is healthy and uses `the-leather-dispatch-production`; confirm Preview continues to use its isolated database and test keys.
2. In Paystack, create/obtain the **live** secret key. Keep it only in Paystack and Cloudflare; never place it in `.dev.vars`, source code, Git, or messages.
3. In Cloudflare Pages → `sernaselegance` → Settings → Variables and Secrets, set these values for **Production only**:
   - `PAYSTACK_SECRET_KEY` — live key
   - `RATE_LIMIT_SALT` — new high-entropy secret
   - `RECONCILIATION_TOKEN` — separate operator-only high-entropy secret
   - `DELIVERY_FEE_PESEWAS` — approved integer pesewa delivery charge
4. Set Paystack’s live webhook URL to `https://shopsernas.com/api/webhook`.
5. Deploy the existing verified build so Pages Functions receive the production secret configuration.
6. Place and verify one controlled live payment. Confirm the receipt shows paid, the Paystack dashboard records the same reference/amount/currency, and `payment_webhook_events` contains one accepted event.
7. Record the cutover time and operator. Monitor Pages logs and Paystack events closely for the first business day.

## Routine checks

- Daily during launch week: check `/api/health`, Pages errors, and Paystack webhook deliveries.
- Weekly: take the encrypted D1 export and review failed/rejected webhook events.
- Before every deployment: verify the Wrangler account is the client account and deploy Preview before Production.

## Monitoring and log review

Pages Functions now emit one-line JSON events for payment-critical outcomes and return an `X-Request-ID` response header. The events intentionally exclude customer personal information, secrets, and raw request bodies. Record the request ID from a customer error report and use it to find the associated log event.

For a live view of production Function logs:

```powershell
npx wrangler pages deployment tail --project-name sernaselegance --environment production
```

Review these events at least daily during launch week and after any payment incident:

- `checkout_unconfigured`, `checkout_failed`, and `checkout_rate_limited`
- `webhook_invalid_signature`, `webhook_not_accepted`, and `webhook_processing_failed`
- `webhook_payment_update_failed` and `order_fallback_verification_failed`
- `health_database_unbound` and `health_database_failed`

Treat repeated `webhook_invalid_signature`, any `webhook_payment_update_failed`, or any production health failure as an immediate investigation. Use the `requestId`, Paystack reference, and order ID where present; do not add customer data to logs while investigating.

Reference: [Cloudflare D1 Wrangler commands](https://developers.cloudflare.com/d1/wrangler-commands/) and [Cloudflare Pages deployment commands](https://developers.cloudflare.com/workers/wrangler/commands/pages/).
