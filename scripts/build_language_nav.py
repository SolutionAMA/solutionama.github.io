#!/usr/bin/env python3
"""Generate validated, recursive bilingual MkDocs navigation and page manifest."""

from copy import deepcopy
from pathlib import Path
import json
import re
from urllib.parse import urlsplit
import yaml

ROOT = Path(__file__).resolve().parents[1]
CONFIGS = {
    "en": ROOT / "mkdocs.yml",
    "ko": ROOT / "mkdocs.ko.yml",
}


def read_config(path):
    source = path.read_text(encoding="utf-8")
    match = re.search(
        r"(?ms)^nav:\s*\n(.*?)(?=^[A-Za-z_][A-Za-z0-9_-]*:|\Z)",
        source,
    )
    if not match:
        raise SystemExit(f"Missing nav block in {path}")
    nav = yaml.safe_load("nav:\n" + match.group(1))["nav"]
    return source, nav


def iter_pages(items, parents=()):
    """Yield every leaf as (full label chain, relative path), at any depth."""
    if not isinstance(items, list):
        raise SystemExit(f"Navigation must be a list, got {type(items).__name__}")
    for item in items:
        if not isinstance(item, dict) or len(item) != 1:
            raise SystemExit(f"Unsupported navigation item: {item!r}")
        label, value = next(iter(item.items()))
        label = str(label)
        if isinstance(value, str):
            yield parents + (label,), value
        elif isinstance(value, list):
            yield from iter_pages(value, parents + (label,))
        elif isinstance(value, dict):
            # MkDocs also accepts a mapping for a group; normalize it recursively.
            normalized = [{str(child): child_value} for child, child_value in value.items()]
            yield from iter_pages(normalized, parents + (label,))
        else:
            raise SystemExit(f"Unsupported navigation value under {label!r}: {value!r}")


def page_exists(docs_dir, path):
    if re.match(r"^(https?://|mailto:|tel:)", path):
        return True
    candidate = (docs_dir / path).resolve()
    try:
        candidate.relative_to(docs_dir.resolve())
    except ValueError:
        return False
    return candidate.is_file()


def insert_page(nav, labels, path):
    """Insert a page under a recursive label chain without flattening groups."""
    if not labels:
        raise SystemExit(f"Cannot insert a page without a label: {path}")
    label = labels[0]
    for item in nav:
        existing_label, existing_value = next(iter(item.items()))
        if str(existing_label) != label:
            continue
        if len(labels) == 1:
            if existing_value == path:
                return
            raise SystemExit(f"Navigation label collision for {label!r}: {existing_value!r}")
        if isinstance(existing_value, str):
            raise SystemExit(f"Cannot nest below navigation leaf {label!r}")
        if isinstance(existing_value, dict):
            existing_value = [{str(k): v} for k, v in existing_value.items()]
            item[existing_label] = existing_value
        insert_page(existing_value, labels[1:], path)
        return
    if len(labels) == 1:
        nav.append({label: path})
    else:
        child = []
        insert_page(child, labels[1:], path)
        nav.append({label: child})


def replace_nav(source, nav):
    block = "nav:\n" + yaml.safe_dump(
        nav, allow_unicode=True, sort_keys=False, default_flow_style=False
    )
    result, count = re.subn(
        r"(?ms)^nav:\s*\n.*?(?=^[A-Za-z_][A-Za-z0-9_-]*:|\Z)",
        block,
        source,
        count=1,
    )
    if count != 1:
        raise SystemExit("Could not safely replace the MkDocs nav block")
    return result


def site_base(source, config_path):
    match = re.search(r"(?m)^site_url:\s*['\"]?([^'\"\s]+)", source)
    if not match:
        raise SystemExit(f"Missing site_url in {config_path}")
    parsed = urlsplit(match.group(1))
    if not parsed.scheme or not parsed.netloc:
        raise SystemExit(f"site_url must be absolute in {config_path}")
    return f"{parsed.scheme}://{parsed.netloc}"


def language_url(base, language, path):
    if re.match(r"^https?://", path):
        return path
    relative = path[:-len("index.md")] if path.endswith("index.md") else path
    relative = relative.strip("/")
    return f"{base}/{language}/" + (f"{relative}/" if relative else "")


loaded = {}
for language, config_path in CONFIGS.items():
    source, nav = read_config(config_path)
    docs_match = re.search(r"(?m)^docs_dir:\s*['\"]?([^'\"\s]+)", source)
    if not docs_match:
        raise SystemExit(f"Missing docs_dir in {config_path}")
    docs_dir = (ROOT / docs_match.group(1)).resolve()
    if not docs_dir.is_dir():
        raise SystemExit(f"docs_dir does not exist: {docs_dir}")
    pages = list(iter_pages(nav))
    for labels, path in pages:
        if not page_exists(docs_dir, path):
            raise SystemExit(
                f"{language} navigation points to a missing page: "
                f"{' > '.join(labels)} -> {path}"
            )
    loaded[language] = {
        "source": source,
        "nav": nav,
        "docs_dir": docs_dir,
        "pages": pages,
        "paths": {path for _, path in pages},
        "base": site_base(source, config_path),
    }

generated = {}
manifest = {"version": 2, "languages": {}}

for language, other_language in (("en", "ko"), ("ko", "en")):
    current = loaded[language]
    other = loaded[other_language]
    nav = deepcopy(current["nav"])
    fallback_entries = []
    page_entries = []

    for labels, path in other["pages"]:
        if path in current["paths"]:
            continue
        source_url = language_url(other["base"], other_language, path)
        fallback_url = source_url + ("&" if "?" in source_url else "?") + (
            f"language-fallback={other_language}"
        )
        fallback_label = labels[:-1] + (f"{labels[-1]} ({other_language.upper()})",)
        insert_page(nav, fallback_label, fallback_url)
        fallback_entries.append({
            "path": path,
            "label": " > ".join(fallback_label),
            "source_language": other_language,
            "url": fallback_url,
        })

    for labels, path in current["pages"]:
        page_entries.append({
            "path": path,
            "label": " > ".join(labels),
            "url": language_url(current["base"], language, path),
            "language": language,
            "translated": True,
        })

    for entry in fallback_entries:
        page_entries.append({
            "path": entry["path"],
            "label": entry["label"],
            "url": entry["url"],
            "language": entry["source_language"],
            "translated": False,
        })

    generated[language] = replace_nav(current["source"], nav)
    manifest["languages"][language] = {
        "pages": page_entries,
        "fallback": fallback_entries,
    }

for language in ("en", "ko"):
    manifest_path = loaded[language]["docs_dir"] / "language-map.json"
    manifest_path.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

(ROOT / "mkdocs.generated.yml").write_text(generated["en"], encoding="utf-8")
(ROOT / "mkdocs.ko.generated.yml").write_text(generated["ko"], encoding="utf-8")

print("Generated and validated recursive bilingual navigation:")
print(json.dumps(
    {language: list(iter_pages(yaml.safe_load(
        re.search(
            r"(?ms)^nav:\s*\n(.*?)(?=^[A-Za-z_][A-Za-z0-9_-]*:|\\Z)",
            source,
        ).group(1)
    ))) for language, source in generated.items()},
    ensure_ascii=False,
    indent=2,
))
