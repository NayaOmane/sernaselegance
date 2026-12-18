# Inventory management

The inventory API is available at `/api/internal/inventory`. It is disabled until Cloudflare Access and the inventory environment variables are configured.

## Cloudflare configuration

1. Apply D1 migrations `0005_add_inventory.sql` and `0006_add_inventory_revision.sql` to the intended database.
2. Create a self-hosted Cloudflare Access application for `shopsernas.com/api/internal/inventory`. Restrict its allow policy to the staff who manage stock. Keep the storefront public.
3. Set `ACCESS_TEAM_DOMAIN` to the team's HTTPS Cloudflare Access domain with no trailing slash. Set `ACCESS_AUD` to the application audience tag. Set `INVENTORY_ADMIN_EMAILS` to the comma-separated staff email addresses allowed to manage stock.
4. Configure the corresponding Access application and variables separately for any other environment that needs inventory management.

Cloudflare verifies the Access session at the edge. The API also verifies the signed application token and checks the staff email allowlist. See [Cloudflare's JWT validation guide](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/).

## API

`GET /api/internal/inventory?productId=aurelius` returns all published colours and EU sizes 37–45. Each row includes `onHand`, `reserved`, `available` and `revision`. An unconfigured row has a null revision and zero quantities.

`POST /api/internal/inventory` accepts JSON with `productId`, `colour`, `size`, `onHand`, `expectedOnHand`, `revision` and `reason`. Reasons are `restock`, `correction` and `return`. The request must come from the same origin as the API and carry a valid Access session. A stale revision or a quantity below reserved stock returns HTTP 409. Refresh the row before retrying.

The API records each adjustment and its staff email in `inventory_movements`.

## Checkout integration

Apply migration `0007_inventory_reservation_lifecycle.sql` before deploying this version. Checkout inventory is opt-in through the Pages production variable `INVENTORY_CHECKOUT_ENABLED=true`. Also set `INVENTORY_TRACKED_VARIANTS` to a comma-separated list such as `aurelius:obsidian:39` for a controlled test. Use `all` only after all stock is populated. An enabled checkout without a valid scope fails closed. Leave the enable flag unset until the release process is operational.

When enabled, checkout reserves each eligible in-stock variant atomically. Insufficient or unconfigured quantities become preorders for the entire requested variant. Colours marked preorder in Sanity remain preorders. The checkout review shows the affected pairs before payment. Verified payment converts reservations to sales, decreasing both on-hand and reserved quantities. Repeated payment notifications cannot deduct twice.

Reservations become eligible for review after 30 minutes. Run the existing authenticated reconciliation endpoint regularly with `{"dryRun":false}` to verify payments and release expired reservations only when Paystack reports a matching failed or abandoned transaction. An unavailable or ambiguous verification keeps the reservation for investigation. A payment received after release is marked for staff review in the fulfilment status. Monitor pending reservations and review these cases before dispatch.

Before enabling, populate all physical stock, apply the migration, deploy, configure a regular authenticated reconciliation job and verify it runs. Keep the reconciliation token private. Test a paid order, repeated webhook delivery, an abandoned checkout and a zero-stock preorder. Disabling the flag stops new reservations; existing reservations still require reconciliation.

The product detail and collection pages still use Sanity availability. A separate storefront availability integration is needed to display live per-size stock before checkout.

## Scheduled reconciliation

The separate Worker in `workers/inventory-reconciliation` calls the Pages reconciliation endpoint every five minutes. It only checks expired inventory reservations, up to ten per invocation. It uses the same `RECONCILIATION_TOKEN` as Pages. It never exposes a public HTTP handler.

Deploy the Pages changes first, then deploy the Worker with `npx wrangler deploy --config workers/inventory-reconciliation/wrangler.toml`. Set its secret with `npx wrangler secret put RECONCILIATION_TOKEN --config workers/inventory-reconciliation/wrangler.toml` using the existing Pages token. Keep the token out of source control and chat. If the original token is unavailable, rotate it in both Pages and the Worker using the same newly generated value.

Check the Worker's scheduled invocation logs for `inventory_reconciliation_completed`. Investigate repeated verification errors or unreleased reservations. Cron changes can take time to propagate. Keep checkout inventory disabled until stock is populated and the scheduled job is verified.
