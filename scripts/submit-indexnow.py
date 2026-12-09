"""Submit all canonical sitemap URLs to IndexNow (Bing / ChatGPT Search / Copilot).
Usage: python3 scripts/submit-indexnow.py
"""
import json
import sys
import urllib.request
import xml.etree.ElementTree as ET

HOST = "sacramentodentalmedicine.com"
ORIGIN = f"https://{HOST}"
KEY = "7b9c4e2d1a8f603e5c9b4d2a1f8e7c6d"
KEY_LOCATION = f"{ORIGIN}/{KEY}.txt"

sitemap_xml = urllib.request.urlopen(f"{ORIGIN}/sitemap.xml", timeout=20).read().decode()
urls = [node.text for node in ET.fromstring(sitemap_xml).iter() if node.tag.endswith("}loc") and node.text]

payload = json.dumps(
    {
        "host": HOST,
        "key": KEY,
        "keyLocation": KEY_LOCATION,
        "urlList": urls,
    }
).encode("utf-8")

req = urllib.request.Request(
    "https://api.indexnow.org/IndexNow",
    data=payload,
    headers={"Content-Type": "application/json; charset=utf-8"},
    method="POST",
)
with urllib.request.urlopen(req, timeout=20) as resp:
    print(f"IndexNow status={resp.status} submitted={len(urls)} keyLocation={KEY_LOCATION}")
    sys.exit(0 if resp.status in (200, 202) else 1)
