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
