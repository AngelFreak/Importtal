<div align="center">

# Importtal

**Explore Denmark’s imports from Russia, from individual products to monthly trade flows.**

[Open Importtal](https://importtal.dk/) · [English edition](https://importtal.dk/?lang=en) · [Run locally](#run-locally) · [Hosting guide](docs/hosting.md)

[![Importtal showing the cargo ship, total import value and weight, and the leading products by value](docs/preview.png)](https://importtal.dk/)

</div>

## Explore the data

Start with the [Top 10](https://importtal.dk/) to see which goods account for the most spending. Open a row for its eight-digit commodity code, weight and share of the total. Switch to [Statistik](https://importtal.dk/?page=trade) to compare the same months a year apart.

| View | What you can investigate | Data in this repository |
| --- | --- | --- |
| [Trade](https://importtal.dk/?page=trade) | Monthly values, product categories and historical totals | [Current](dist/stats.js) · [Previous year](dist/prev.js) · [History](dist/history.js) |
| [Energy](https://importtal.dk/?page=energy) | Oil, gas, coal and electricity, including the distinction between border crossings and changes of ownership | [Energy series and sources](dist/energy.js) |
| [Ports](https://importtal.dk/?page=ports) | Cargo loaded at Russian ports and unloaded in Denmark | [Port records](dist/ports.js) |
| [Companies](https://importtal.dk/?page=directory) | Company profiles with links to reports and reporting | [Directory](dist/data.js) |

Use **DA / EN** to switch languages and **Hent CSV / Export CSV** to download the current selection. Filtering and exports run in the browser.

> [!NOTE]
> The trade series starts in March 2022 and runs through October 2026. Both endpoint years are partial. Port volumes can overlap with national trade figures, so adding them together would double-count some goods.

### Sources

[Statistics Denmark KN8MEST](https://www.statbank.dk/KN8MEST) supplies the commodity figures. Energy and port views draw on [SITC2R4](https://www.statbank.dk/SITC2R4), [SKIB44](https://www.statbank.dk/SKIB44) and Eurostat. Open **Kilder** in each view for the relevant sources and definitions. The national tables do not identify individual buyers.

## Run locally

With Docker installed, run these commands from the repository root.

```sh
docker build -t importtal:preview .
docker run --rm -p 127.0.0.1:8080:8080 importtal:preview
```

Open [localhost:8080](http://127.0.0.1:8080/). Rebuild after changing files in [dist/](dist/). The preview runs independently of the shared HTTPS frontend.

## How it works

| Stage | Implementation |
| --- | --- |
| Prepare | [tools/assets.py](tools/assets.py) subsets Inter using the site content and Danish alphabet, generates WOFF2, fingerprints assets and creates Brotli and gzip variants when smaller. |
| Serve | [Rust, Hyper and Tokio](src/main.rs) serve embedded bytes. Hashed URLs cache for a year. Stable URLs use ETags for revalidation. |
| Deploy | The [Dockerfile](Dockerfile) copies one executable into a non-root `scratch` image. [Caddy](Caddyfile) handles certificates and routes requests to the private service. |

The [hosting guide](docs/hosting.md) covers DNS, certificate storage, adding another site and reloading Caddy. Inter’s license is in [dist/OFL.txt](dist/OFL.txt).

<details>
<summary><strong>Run tests and benchmark HTTPS</strong></summary>

For native tests, install a current Rust toolchain and Python 3 with venv support.

```sh
python3 -m venv target/venv
. target/venv/bin/activate
python -m pip install fonttools==4.60.1 brotli==1.1.0
cargo test --locked
```

To compare Rust behind Caddy with direct Caddy file serving, install Docker, curl and [hey](https://github.com/rakyll/hey), then run the [benchmark](tools/bench.sh).

```sh
bash tools/bench.sh
```

The script verifies both paths return identical Brotli bytes. It runs four rounds of 64,000 HTTP/2 requests per path with 32 concurrent workers, using loopback ports and temporary local certificates.

</details>

## Shared crawler policy

The shared Caddy frontend serves [sites/robots.txt](sites/robots.txt) directly for public sites that include `import *robots.inc` alongside the reverse proxy. The same file applies to search engines and AI crawlers. It requests read-only behavior, caching, backoff and a five-second crawl interval. These are voluntary instructions. Crawlers vary in their support for `Crawl-delay`.

Keep the policy, [route](sites/robots.inc) and [sitemaps](sites/sitemaps/) together in the frontend's mounted `sites/` directory. Caddy renders the site-specific Sitemap line from the explicit host map. Add both the apex and www host to the map and create `sites/sitemaps/<apex>/sitemap.xml` for each new public site. List each distinct public page once per language and omit duplicate paths, fragment IDs and temporary filter states. Private services do not import these routes. Only the exact `/robots.txt` route serves this file. The policy does not grant authorization for testing or access to private services.
