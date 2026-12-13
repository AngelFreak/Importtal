map {host} {sitemap_site} {
	tsrv.pw tsrv.pw
	importtal.dk importtal.dk
	www.importtal.dk importtal.dk
	danmarkistatestik.dk danmarkistatestik.dk
	www.danmarkistatestik.dk danmarkistatestik.dk
	xn--lverden-p1a.dk xn--lverden-p1a.dk
	www.xn--lverden-p1a.dk xn--lverden-p1a.dk
	default ""
}

route /robots.txt {
	header Content-Type "text/plain; charset=utf-8"
	header Cache-Control "public, max-age=3600"
	templates
	file_server {
		root /etc/caddy/sites
	}
}

@public_sitemap {
	path /sitemap.xml
	expression `{sitemap_site} != ""`
}
route @public_sitemap {
	header Content-Type "application/xml; charset=utf-8"
	header Cache-Control "public, max-age=3600"
	file_server {
		root /etc/caddy/sites/sitemaps/{sitemap_site}
	}
}

# Shared public notices and contact information, including when JavaScript is off.
header {
	Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
	X-Content-Type-Options nosniff
	X-Frame-Options DENY
	-Server
}
route /.well-known/security.txt {
	header Content-Type "text/plain; charset=utf-8"
	rewrite * /security.txt
	file_server {
		root /etc/caddy/sites
	}
}
@notice path /privacy /privacy/ /privacy/en /privacy/en/ /privacy/style.css
route @notice {
	rewrite /privacy /privacy/da.html
	rewrite /privacy/ /privacy/da.html
	rewrite /privacy/en /privacy/en.html
	rewrite /privacy/en/ /privacy/en.html
	file_server {
		root /etc/caddy/sites
	}
}
