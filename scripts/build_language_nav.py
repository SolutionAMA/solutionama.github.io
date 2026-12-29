#!/usr/bin/env python3
"""Build symmetric bilingual MkDocs navigation from the two source nav blocks."""
from pathlib import Path
import json
import re
import yaml

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://solutionama.com"


def load_config(path):
    return path.read_text(encoding="utf-8")


def extract_nav(source):
    match = re.search(r"(?ms)^nav:\\s*\\n(.*?)(?=^[A-Za-z_][A-Za-z0-9_-]*:|\\Z)", source)
    if not match:
        raise SystemExit("Could not find nav block")
    value = yaml.safe_load("nav:\n" + match.group(1))
    return value["nav"]


def entry_info(entry):
    label, value = next(iter(entry.items()))
    if isinstance(value, dict):
        child_label, path = next(iter(value.items()))
        return str(label), str(child_label), str(path)
    return str(label), None, str(value)


def replace_nav(source, nav):
    block = "nav:\n" + yaml.safe_dump(nav, allow_unicode=True, sort_keys=False, default_flow_style=False)
    return re.sub(r"(?ms)^nav:\\s*\\n.*?(?=^[A-Za-z_][A-Za-z0-9_-]*:|\\Z)", block, source, count=1)


en_source = load_config(ROOT / "mkdocs.yml")
ko_source = load_config(ROOT / "mkdocs.ko.yml")
en_nav, ko_nav = extract_nav(en_source), extract_nav(ko_source)
en_items = {entry_info(item)[2]: item for item in en_nav}
ko_items = {entry_info(item)[2]: item for item in ko_nav}
all_paths = []
for item in en_nav + ko_nav:
    path = entry_info(item)[2]
    if path not in all_paths:
        all_paths.append(path)

en_output, ko_output = [], []
fallback_en, fallback_ko = [], []
manifest = {"version": 1, "languages": {"en": {"fallback": []}, "ko": {"fallback": []}}}

for path in all_paths:
    en_item, ko_item = en_items.get(path), ko_items.get(path)
    en_label, en_child, _ = entry_info(en_item) if en_item else entry_info(ko_item)
    ko_label, ko_child, _ = entry_info(ko_item) if ko_item else entry_info(en_item)
    if en_item:
        en_output.append(en_item)
    else:
        label = f"{en_label} (Korean)"
        url = f"{BASE}/ko/{path.removesuffix('index.md').rstrip('/')}/?language-fallback=ko"
        en_output.append({label: url})
        fallback_en.append({"path": path, "label": label, "url": url})
    if ko_item:
        ko_output.append(ko_item)
    else:
        label = f"{ko_label} (English)"
        url = f"{BASE}/en/{path.removesuffix('index.md').rstrip('/')}/?language-fallback=en"
        ko_output.append({label: url})
        fallback_ko.append({"path": path, "label": label, "url": url})

manifest["languages"]["en"]["fallback"] = fallback_en
manifest["languages"]["ko"]["fallback"] = fallback_ko
for lang, entries in (("en", fallback_en), ("ko", fallback_ko)):
    (ROOT / f"docs/{lang}/language-map.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\\n", encoding="utf-8"
    )

(ROOT / "mkdocs.generated.yml").write_text(replace_nav(en_source, en_output), encoding="utf-8")
(ROOT / "mkdocs.ko.generated.yml").write_text(replace_nav(ko_source, ko_output), encoding="utf-8")
print(f"Generated symmetric navigation: English={len(en_output)}, Korean={len(ko_output)}")
print(f"English fallback entries={len(fallback_en)}, Korean fallback entries={len(fallback_ko)}")
