route /robots.txt {
	header Content-Type "text/plain; charset=utf-8"
	header Cache-Control "public, max-age=3600"
	file_server {
		root /etc/caddy/sites
	}
}
