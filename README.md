# Importtal

One shared Caddy frontend routes domains to private Rust services on the
`micro-sites` Docker network. Only Caddy publishes ports. It manages Let's
Encrypt certificates, HTTP redirects, HTTP/2 and HTTP/3 for all sites.
Importtal runs as a non-root, read-only scratch container on port 8080.

## Deploy the frontend and first site

Point both importtal.dk and www.importtal.dk to the server. Verify public DNS
and allow inbound TCP 80/443 and UDP 443. From the repository root run

```sh
docker compose up -d --build
docker compose logs --tail=100 caddy
curl -I https://importtal.dk/
curl -I https://www.importtal.dk/
```

Keep this Compose project and its named volumes in place. The caddy_data
volume holds certificate keys and ACME account state. Avoid bringing down the
whole project when updating one site.

After editing files in dist/, rebuild just the site with
`docker compose up -d --build --no-deps importtal`.

## Add another site

Start the next service in its own Compose project using a unique service name.
This example assumes the new image listens on 0.0.0.0:8080. No host port is needed.

```yaml
services:
  example-site:
    build: .
    restart: unless-stopped
    networks: [frontend]

networks:
  frontend:
    external: true
    name: micro-sites
```

Point its DNS at the same host. Add a file such as `sites/example.caddy` in
this repository, replacing the example names with the actual domain and service.

```caddyfile
example.org, www.example.org {
    reverse_proxy example-site:8080
}
```

From this repository, validate and hot-reload the shared frontend.

```sh
docker compose exec caddy caddy validate --config /etc/caddy/Caddyfile &&
docker compose exec caddy caddy reload --config /etc/caddy/Caddyfile
```

The shared network allows sites to reach one another. Keep databases on
separate private networks. Use per-site networks attached to Caddy if isolation
between sites is required.

## Build and test

The Docker build runs tools/assets.py, embeds the resulting bytes into the
Rust binary and copies only that executable to the runtime image. Inter retains
variable weights with optical size fixed at 14. The subset includes Latin,
punctuation and supported characters found in the source files. The original
font and license stay in dist/. The license is served at /OFL.txt.

The generator rewrites this site's asset URLs with content hashes. Hashed
resources are immutable for a year. HTML and stable URLs revalidate using
representation-specific ETags. Brotli and gzip are generated only when smaller.

For local Rust tests, install Python 3 with fonttools 4.60.1 and brotli 1.1.0,
then run `cargo test --locked`. The Docker build includes these Python dependencies.

Run `bash tools/bench.sh` with Docker, curl and hey on PATH. It compares
the same Brotli homepage over local HTTPS with HTTP/2, directly through
Caddy and through Caddy proxying to Rust. It checks the response bytes,
uses 32 concurrent workers and alternates four 64,000-request runs per path.
The benchmark uses temporary local certificates and loopback ports.
