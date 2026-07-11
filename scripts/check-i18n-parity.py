#!/usr/bin/env python3
"""
EN <-> PT-BR parity checker for the built site (dist/).

The PT site is a page-per-page mirror of the EN site (D2 spec,
process/briefs/sessao-20.md par.5). The DS is stable but has no guarantee
of never changing - this script is the insurance policy: run it after
`npm run build` whenever content changes, and it fails loudly when the
two language trees drift.

Checks
------
1. Route parity: every EN route has a /pt-br counterpart and vice versa
   (orphan sweep, both directions).
2. Tag-structure parity: for each route pair, the ordered sequence of
   opened HTML tags must be identical. Translations change text and
   attribute values, never structure - a missing <em>, an extra wrapper
   div or a dropped section shows up here.
3. Head sanity per pair: html[lang] correct on each side, canonical
   points at the page's own locale, and both sides carry the reciprocal
   hreflang trio (en-GB / pt-BR / x-default).

Usage
-----
    npm run build && python scripts/check-i18n-parity.py

Exit code 0 = parity holds; 1 = drift found (details on stdout).
"""

from __future__ import annotations

import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
PT_PREFIX = "pt-br"

# Void elements the parser reports via handle_startendtag as well as
# handle_starttag depending on the source's slash style; normalize both.
_SKIP_TAGS = frozenset()  # keep everything - structure means structure


class TagSequenceParser(HTMLParser):
    """Collects the ordered list of opened tag names."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.sequence: list[str] = []

    def handle_starttag(self, tag: str, attrs) -> None:  # noqa: ANN001
        if tag not in _SKIP_TAGS:
            self.sequence.append(tag)

    def handle_startendtag(self, tag: str, attrs) -> None:  # noqa: ANN001
        if tag not in _SKIP_TAGS:
            self.sequence.append(tag)


def tag_sequence(html: str) -> list[str]:
    parser = TagSequenceParser()
    parser.feed(html)
    return parser.sequence


def routes(base: Path) -> dict[str, Path]:
    """Map route (relative dir of index.html, '' = root) -> file path."""
    found: dict[str, Path] = {}
    for file in base.rglob("index.html"):
        rel = file.parent.relative_to(base).as_posix()
        rel = "" if rel == "." else rel
        found[rel] = file
    return found


def first_divergence(a: list[str], b: list[str]) -> int:
    for i, (x, y) in enumerate(zip(a, b)):
        if x != y:
            return i
    return min(len(a), len(b))


def check_head(html: str, *, expect_lang: str, expect_canonical_pt: bool, route: str) -> list[str]:
    errors: list[str] = []

    m = re.search(r'<html[^>]*\blang="([^"]*)"', html)
    lang = m.group(1) if m else "(missing)"
    if lang != expect_lang:
        errors.append(f'html[lang] is "{lang}", expected "{expect_lang}"')

    m = re.search(r'<link rel="canonical" href="([^"]*)"', html)
    canonical = m.group(1) if m else ""
    if not canonical:
        errors.append("canonical link missing")
    else:
        is_pt = "/pt-br" in canonical
        if is_pt != expect_canonical_pt:
            errors.append(f"canonical {canonical!r} points at the wrong locale")

    for hreflang in ("en-GB", "pt-BR", "x-default"):
        if f'hreflang="{hreflang}"' not in html:
            errors.append(f'hreflang="{hreflang}" alternate missing')

    return [f"[{route or '/'}] {e}" for e in errors]


def main() -> int:
    if not DIST.is_dir():
        print("dist/ not found - run `npm run build` first.")
        return 1

    all_routes = routes(DIST)
    en = {r: p for r, p in all_routes.items() if r != PT_PREFIX and not r.startswith(f"{PT_PREFIX}/")}
    pt = {
        r[len(PT_PREFIX) :].lstrip("/"): p
        for r, p in all_routes.items()
        if r == PT_PREFIX or r.startswith(f"{PT_PREFIX}/")
    }

    failures: list[str] = []

    # 1 - orphan sweep
    for route in sorted(set(en) - set(pt)):
        failures.append(f"EN route without PT counterpart: /{route}")
    for route in sorted(set(pt) - set(en)):
        failures.append(f"PT route without EN counterpart: /{PT_PREFIX}/{route}")

    # 2 + 3 - per-pair structure + head sanity
    paired = sorted(set(en) & set(pt))
    for route in paired:
        html_en = en[route].read_text(encoding="utf-8")
        html_pt = pt[route].read_text(encoding="utf-8")

        seq_en = tag_sequence(html_en)
        seq_pt = tag_sequence(html_pt)
        if seq_en != seq_pt:
            i = first_divergence(seq_en, seq_pt)
            ctx_en = " ".join(seq_en[max(0, i - 3) : i + 4]) or "(end)"
            ctx_pt = " ".join(seq_pt[max(0, i - 3) : i + 4]) or "(end)"
            failures.append(
                f"tag structure drift at /{route or ''}: EN {len(seq_en)} tags vs PT {len(seq_pt)} tags; "
                f"first divergence at tag #{i}: EN [... {ctx_en} ...] vs PT [... {ctx_pt} ...]"
            )

        failures += check_head(html_en, expect_lang="en", expect_canonical_pt=False, route=route)
        failures += check_head(
            html_pt, expect_lang="pt-BR", expect_canonical_pt=True, route=f"{PT_PREFIX}/{route}"
        )

    if failures:
        print(f"i18n parity check FAILED - {len(failures)} problem(s):\n")
        for f in failures:
            print(f"  - {f}")
        return 1

    print(f"i18n parity OK - {len(paired)} route pairs, tag structure + heads + hreflang all match.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
