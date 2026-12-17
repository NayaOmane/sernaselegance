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

The API records each adjustment and its staff email in `inventory_movements`. It does not yet change checkout availability or reserve stock. The Studio panel and checkout integration are separate implementation chunks.
