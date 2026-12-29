#!/usr/bin/env python3
"""Generate symmetric bilingual navigation and a JSON availability manifest."""
from pathlib import Path
import json
import re
import yaml

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://solutionama.com"


def read_config(path):
    source = path.read_text(encoding="utf-8")
    match = re.search(r"(?ms)^nav:\s*\n(.*?)(?=^[A-Za-z_][A-Za-z0-9_-]*:|\Z)", source)
    if not match:
        raise SystemExit(f"Missing nav block in {path}")
    return source, yaml.safe_load("nav:\n" + match.group(1))["nav"]


def flatten(nav):
    result = []
    for item in nav:
        if not isinstance(item, dict) or len(item) != 1:
            raise SystemExit(f"Unsupported nav item: {item!r}")
        label, value = next(iter(item.items()))
        if isinstance(value, str):
            result.append({"label": str(label), "child": None, "path": value})
            continue
        if isinstance(value, list) and len(value) == 1 and isinstance(value[0], dict):
            value = value[0]
        if isinstance(value, dict) and len(value) == 1:
            child, path = next(iter(value.items()))
            if isinstance(path, list) and len(path) == 1 and isinstance(path[0], dict):
                nested_label, nested_path = next(iter(path[0].items()))
                if not isinstance(nested_path, str):
                    raise SystemExit(f"Navigation path must be a string: {item!r}")
                result.append({"label": str(label), "child": str(nested_label), "path": nested_path})
                continue
            if not isinstance(path, str):
                raise SystemExit(f"Navigation path must be a string: {item!r}")
            result.append({"label": str(label), "child": str(child), "path": path})
            continue
        raise SystemExit(f"Unsupported nested nav item: {item!r}")
    return result


def page_url(language, path, fallback_language=None):
    if not isinstance(path, str):
        raise SystemExit(f"Invalid page path: {path!r}")
    relative = path[:-len("index.md")] if path.endswith("index.md") else path
    relative = relative.strip("/")
    url = f"{BASE}/{language}/" + (f"{relative}/" if relative else "")
    if fallback_language:
        url += f"?language-fallback={fallback_language}"
    return url


def replace_nav(source, nav):
    block = "nav:\n" + yaml.safe_dump(nav, allow_unicode=True, sort_keys=False, default_flow_style=False)
    return re.sub(r"(?ms)^nav:\s*\n.*?(?=^[A-Za-z_][A-Za-z0-9_-]*:|\Z)", block, source, count=1)


en_source, en_raw = read_config(ROOT / "mkdocs.yml")
ko_source, ko_raw = read_config(ROOT / "mkdocs.ko.yml")
en_items, ko_items = flatten(en_raw), flatten(ko_raw)
en_by_path = {item["path"]: item for item in en_items}
ko_by_path = {item["path"]: item for item in ko_items}

ordered_paths = []
for item in en_items + ko_items:
    if item["path"] not in ordered_paths:
        ordered_paths.append(item["path"])

en_nav, ko_nav = [], []
manifest = {"version": 1, "languages": {"en": {"fallback": []}, "ko": {"fallback": []}}}

for path in ordered_paths:
    en_item = en_by_path.get(path)
    ko_item = ko_by_path.get(path)
    source_item = en_item or ko_item
    if en_item:
        en_nav.append({en_item["label"]: ([{en_item["child"]: path}] if en_item["child"] else path)})
    else:
        label = f'{source_item["label"]} (Korean)'
        url = page_url("ko", path, "ko")
        en_nav.append({label: url})
        manifest["languages"]["en"]["fallback"].append({"path": path, "label": label, "url": url})
    if ko_item:
        ko_nav.append({ko_item["label"]: ([{ko_item["child"]: path}] if ko_item["child"] else path)})
    else:
        label = f'{source_item["label"]} (English)'
        url = page_url("en", path, "en")
        ko_nav.append({label: url})
        manifest["languages"]["ko"]["fallback"].append({"path": path, "label": label, "url": url})

for language in ("en", "ko"):
    (ROOT / f"docs/{language}/language-map.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

(ROOT / "mkdocs.generated.yml").write_text(replace_nav(en_source, en_nav), encoding="utf-8")
(ROOT / "mkdocs.ko.generated.yml").write_text(replace_nav(ko_source, ko_nav), encoding="utf-8")
print("Generated bilingual navigation:")
print(json.dumps({"en": en_nav, "ko": ko_nav}, ensure_ascii=False, indent=2))
