# Importtal

Caddy serves the static site in `dist/` and manages Let's Encrypt certificates for
`importtal.dk` and `www.importtal.dk`. No application runtime is required.

## Deploy

Point both names to the server and verify they resolve publicly. Allow inbound
TCP ports 80 and 443, plus UDP 443 for HTTP/3. On the server with Docker Compose,
run these commands from the repository root.

```sh
docker compose up -d --build
docker compose logs --tail=100 caddy
curl -I https://importtal.dk/
curl -I https://www.importtal.dk/
```

After updating the site, rebuild with the same Compose command. Keep the
`caddy_data` volume across deployments so Caddy retains its ACME account and
certificates.
