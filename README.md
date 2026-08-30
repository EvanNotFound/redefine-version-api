# Redefine Version API

Tracks the newest published `hexo-theme-redefine` version available from npm
and supported CDNs.

## Endpoints

- `GET /api/v3/info` returns the current version snapshot.
- `GET /api/health` returns `200` when the snapshot is fresh.
- `POST /api/refresh` refreshes the snapshot and requires `CRON_SECRET`.
- `GET /api/v2/info` is deprecated and retained for existing clients.
- `GET /api/info` is deprecated and retained for legacy clients.

## Refresh Cron

Set the same `CRON_SECRET` value in the Vercel project and on the VPS. The VPS
cron should send it as a bearer token:

```cron
REDEFINE_CRON_SECRET=replace-with-a-random-secret
*/5 * * * * /usr/bin/curl --fail --silent --show-error --output /dev/null -X POST -H "Authorization: Bearer $REDEFINE_CRON_SECRET" https://redefine-version.ohevan.com/api/refresh
```

Uptime Kuma should monitor `GET /api/health` by HTTP status. Published CDN
versions and propagation state are available from `GET /api/v3/info`.

## Development

```bash
pnpm install
pnpm dev
```

Run the automated checks with:

```bash
pnpm test
pnpm lint
pnpm build
```
