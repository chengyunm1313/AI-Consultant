#!/usr/bin/env python3

import csv
from functools import lru_cache
from html.parser import HTMLParser
from pathlib import Path
import sys
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree


PUBLIC = Path(sys.argv[1] if len(sys.argv) > 1 else "public").resolve()
SITE_HOST = Path("source/CNAME").read_text(encoding="utf-8").strip()
SITE = f"https://{SITE_HOST}"
REDIRECTS = Path("docs/cloudflare-redirects.csv")
MARKETING = "/posts/marketing-strategy-application-breakdown/"
REPAIRED_LINKS = {
    "/posts/personal-data-protection/": {"/posts/ai-regulations-global-vs-taiwan/"},
    "/posts/generative-ai-planning/": {
        "/posts/crafts-framework-for-effective-prompts/",
        "/posts/suno-ai-music-copyright-guide/",
    },
}


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonical = []
        self.links = set()
        self.ids = set()

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        href = attributes.get("href")
        if href and tag == "link" and attributes.get("rel") == "canonical":
            self.canonical.append(href)
        if href and tag == "a":
            self.links.add(href)
        if attributes.get("id"):
            self.ids.add(attributes["id"])


def site_path(url, base=SITE):
    parsed = urlsplit(urljoin(base, url))
    if parsed.netloc == SITE_HOST and parsed.scheme in {"http", "https"}:
        return unquote(parsed.path)


@lru_cache(maxsize=None)
def read_page(path):
    relative = path.lstrip("/")
    if path.endswith("/"):
        relative += "index.html"
    file = (PUBLIC / relative).resolve()
    if not file.is_relative_to(PUBLIC) or not file.is_file():
        return None

    page = Page()
    page.feed(file.read_text(encoding="utf-8"))
    page.close()
    return page


def main():
    root = ElementTree.parse(PUBLIC / "sitemap.xml").getroot()
    locations = [entry.text for entry in root.findall("{*}url/{*}loc")]
    errors = []
    sitemap_paths = set()
    with REDIRECTS.open(encoding="utf-8", newline="") as file:
        redirects = {site_path(f"https://{source}"): target for source, target, *_ in csv.reader(file)}

    for location in locations:
        parsed = urlsplit(location)
        path = site_path(location)
        if not path or (parsed.scheme, parsed.netloc) != ("https", SITE_HOST) or parsed.query or parsed.fragment:
            errors.append(f"Sitemap 網址格式錯誤：{location}")
            continue
        if path in sitemap_paths:
            errors.append(f"Sitemap 網址重複：{path}")
            continue
        sitemap_paths.add(path)

        page = read_page(path)
        if not page:
            errors.append(f"Sitemap 找不到建置頁面：{path}")
            continue
        if [unquote(url) for url in page.canonical] != [unquote(location)]:
            errors.append(f"Sitemap 與 canonical 不一致：{path} → {page.canonical}")

        old_links = {site_path(href, location) for href in page.links} & redirects.keys()
        for old_link in sorted(old_links):
            errors.append(f"站內連結應直接指向新版網址：{path} → {old_link}")

    if "/blog/" not in sitemap_paths or "/avatar/widget.html" in sitemap_paths:
        errors.append("Sitemap 須包含部落格首頁並排除嵌入元件")

    for source, target in redirects.items():
        target_page = read_page(site_path(target))
        if source in sitemap_paths or not target_page or [unquote(url) for url in target_page.canonical] != [unquote(target)]:
            errors.append(f"301 對照有誤：{source} → {target}")

    for source, required in REPAIRED_LINKS.items():
        page = read_page(source)
        links = {site_path(href, SITE + source) for href in page.links} if page else set()
        for target in sorted(required - links):
            errors.append(f"缺少已修正的連結：{source} → {target}")

    marketing = read_page(MARKETING)
    if marketing:
        fragments = {
            unquote(urlsplit(href).fragment) for href in marketing.links
            if href.startswith("#") and len(href) > 1
        }
        for fragment in sorted(fragments - marketing.ids):
            errors.append(f"找不到頁內錨點：{MARKETING}#{fragment}")
    else:
        errors.append(f"找不到錨點檢查頁面：{MARKETING}")

    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"通過 Sitemap 的 {len(sitemap_paths)} 個網址、站內連結與 {len(redirects)} 筆 301 對照檢查。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
