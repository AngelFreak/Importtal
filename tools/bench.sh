#!/usr/bin/env bash
# Run from the repository root with Docker, curl and hey on PATH.
set -euo pipefail
command -v hey >/dev/null
d=$(mktemp -d)
name="importtal-bench-$$"
cleanup() {
  docker rm -f "$name-front" "$name-rust" "$name-files" >/dev/null 2>&1 || true
  docker network rm "$name" >/dev/null 2>&1 || true
  rm -rf "$d"
}
trap cleanup EXIT
docker build --target assets -t importtal-bench-assets .
docker build -t importtal-bench-rust .
docker create --name "$name-files" importtal-bench-assets sh
docker cp "$name-files:/assets" "$d/"
cat >"$d/Caddyfile" <<'CADDY'
{
  local_certs
}
localhost {
  reverse_proxy importtal:8080
}
localhost:444 {
  root * /srv
  file_server {
    precompressed br gzip
  }
}
CADDY
docker network create "$name"
docker run -d --name "$name-rust" --network "$name" --network-alias importtal \
  --read-only --cap-drop ALL --security-opt no-new-privileges:true importtal-bench-rust
docker run -d --name "$name-front" --network "$name" \
  -v "$d/Caddyfile:/etc/caddy/Caddyfile:ro" -v "$d/assets:/srv:ro" \
  -p 127.0.0.1::443 -p 127.0.0.1::444 caddy:2.11-alpine
for i in 443 444; do
  port=$(docker port "$name-front" "$i" | cut -d: -f2)
  curl --retry 5 --retry-all-errors -skf -H 'Accept-Encoding: br' "https://localhost:$port/" -o "$d/response"
  cmp "$d/response" "$d/assets/index.html.br"
done
for i in 443 444 444 443 443 444 444 443; do
  port=$(docker port "$name-front" "$i" | cut -d: -f2)
  echo "Port $i (443 Rust via Caddy, 444 direct Caddy)"
  hey -host localhost -h2 -n 64000 -c 32 -H 'Accept-Encoding: br' "https://localhost:$port/" > "$d/result"
  grep -E 'Requests/sec|50%|95%|99%|responses|Error' "$d/result"
  grep -Eq '\[200\][[:space:]]+64000 responses' "$d/result"
done
docker stats --no-stream "$name-front" "$name-rust"
