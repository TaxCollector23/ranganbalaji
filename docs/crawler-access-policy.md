# Public crawler access policy

The public site explicitly permits `GPTBot`, `OAI-SearchBot`, and
`ChatGPT-User` to fetch its public paths. The `User-agent: *` group also
permits other crawlers. This serves public pages and lets the named agents
request them; it does not grant access to private content, bypass a firewall
or challenge, guarantee indexing, or control search ranking.

The root sitemap is `https://www.rangan.xyz/sitemap.xml`. It lists only routes
verified to return HTTP 200 at the current production site:

- `/`
- `/contact-me/`
- `/alter-ai/`
- `/alter-ai/workbench`

The source tree contains `/press` and `/socials`, but the current static
deployment returns 404 for both. They are intentionally excluded until the
deployment serves them. `llms.txt` is directly available at
`/alter-ai/llms.txt`; it is a product guide rather than a page in the HTML
sitemap.

The Workbench reads user-selected model files in the browser. A crawler
permission does not expose those local files or cause them to be uploaded.
The policy is published at the site root by `robots.txt`, and the build copies
both `robots.txt` and `sitemap.xml` into the deployable `dist/` directory.

Verify the policy and sitemap after each deployment:

```sh
python3 - <<'PY'
import urllib.request

base = "https://www.rangan.xyz"
for path in ("/robots.txt", "/sitemap.xml", "/", "/contact-me/", "/alter-ai/", "/alter-ai/workbench", "/alter-ai/llms.txt"):
    request = urllib.request.Request(base + path, headers={"User-Agent": "ChatGPT-User"})
    with urllib.request.urlopen(request, timeout=15) as response:
        print(path, response.status, response.headers.get("content-type"))
PY
```

Also repeat `/robots.txt` with `GPTBot` and `OAI-SearchBot` user agents. These
checks establish HTTP reachability and published directives; they do not
establish that a service indexed or cached the site.
