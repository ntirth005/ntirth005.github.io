#!/usr/bin/env python3
"""
Portfolio HTML Extractor & Section Merger.

Programmatically extracts CSS and JavaScript from a monolithic HTML file into
modular files split by section banners, splits page sections into standalone HTML
partials, and merges section partials (and optionally assets) back into index.html.
"""

from __future__ import annotations

import argparse
import os
import re
import sys
import textwrap
from dataclasses import dataclass, field
from html.parser import HTMLParser
from pathlib import Path
from typing import Optional


VOID_ELEMENTS = frozenset(
    {
        "area",
        "base",
        "br",
        "col",
        "embed",
        "hr",
        "img",
        "input",
        "link",
        "meta",
        "param",
        "source",
        "track",
        "wbr",
    }
)

JS_SCRIPT_TYPES = frozenset(
    {
        "",
        "text/javascript",
        "application/javascript",
        "module",
    }
)

SECTION_TAGS = frozenset({"section", "header", "nav", "article", "aside", "footer"})

START_MARKER_RE = re.compile(
    r"^(?P<indent>[ \t]*)<!--\s*@section:start\s+(?P<name>[A-Za-z0-9_.-]+)\s*-->[ \t]*\r?\n?",
    re.MULTILINE,
)
END_MARKER_RE = re.compile(
    r"^(?P<indent>[ \t]*)<!--\s*@section:end\s+(?P<name>[A-Za-z0-9_.-]+)\s*-->[ \t]*\r?\n?",
    re.MULTILINE,
)
INCLUDE_MARKER_RE = re.compile(
    r"^(?P<indent>[ \t]*)<!--\s*(?:@section:include\s+(?P<name>[A-Za-z0-9_.-]+)|@include\s+(?P<path>[^\s>]+))\s*-->[ \t]*(?:\r?\n)?",
    re.MULTILINE,
)

ASSET_BANNER_RE = re.compile(
    r"^[ \t]*/\* =+\s*\r?\n(?P<box>.*?)\r?\n[ \t]*=+ \*/"
    r"|^[ \t]*/\* -----\s*(?P<line>.*?)\s*-----\s*\*/",
    re.MULTILINE | re.DOTALL,
)

SLUG_STOPWORDS = frozenset(
    {
        "a",
        "an",
        "the",
        "and",
        "or",
        "for",
        "of",
        "in",
        "on",
        "to",
        "with",
        "from",
        "by",
        "plus",
        "master",
        "exact",
        "static",
        "centered",
        "minimal",
        "slower",
        "luxurious",
        "interactive",
        "non",
        "scrollable",
        "illuminated",
        "full",
        "viewport",
        "screen",
        "equal",
        "edge",
        "framing",
        "click",
        "configuration",
        "shared",
        "view",
        "inside",
        "world",
        "worlds",
    }
)


@dataclass
class ElementNode:
    """Represents a parsed HTML element with exact character spans in source."""

    tag: str
    attrs: list[tuple[str, Optional[str]]]
    open_start: int
    open_end: int
    close_start: int = -1
    close_end: int = -1
    parent: Optional["ElementNode"] = None
    children: list["ElementNode"] = field(default_factory=list)

    @property
    def attr_dict(self) -> dict[str, Optional[str]]:
        return dict(self.attrs)

    def get_attr(self, key: str, default: Optional[str] = None) -> Optional[str]:
        return self.attr_dict.get(key, default)

    def has_attr(self, key: str) -> bool:
        return any(k == key for k, _ in self.attrs)

    def is_complete(self) -> bool:
        return self.close_end >= self.open_end


@dataclass
class CommentNode:
    """Represents an HTML comment with exact character span in source."""

    text: str
    start: int
    end: int


def _build_line_offsets(source: str) -> list[int]:
    """Return 0-based start offset for each 1-based line number."""
    offsets = [0]
    idx = 0
    while True:
        nl = source.find("\n", idx)
        if nl == -1:
            break
        offsets.append(nl + 1)
        idx = nl + 1
    return offsets


def _find_open_tag_end(source: str, start: int) -> int:
    """Scan from '<tag' to the matching closing '>' respecting quoted attrs."""
    i = start + 1
    n = len(source)
    quote: Optional[str] = None
    while i < n:
        ch = source[i]
        if quote:
            if ch == quote:
                quote = None
        else:
            if ch in ('"', "'"):
                quote = ch
            elif ch == ">":
                return i + 1
        i += 1
    return n


def _find_close_tag_end(source: str, start: int) -> int:
    """Scan from '</tag' to the closing '>'."""
    idx = source.find(">", start)
    return (idx + 1) if idx != -1 else len(source)


class _SpanHTMLParser(HTMLParser):
    """Lossless HTML parser that records exact source character spans."""

    def __init__(self, source: str) -> None:
        super().__init__(convert_charrefs=False)
        self.source = source
        self.line_offsets = _build_line_offsets(source)
        self.root = ElementNode(tag="__root__", attrs=[], open_start=0, open_end=0)
        self.root.close_start = len(source)
        self.root.close_end = len(source)
        self.stack: list[ElementNode] = [self.root]
        self.all_nodes: list[ElementNode] = []
        self.comments: list[CommentNode] = []

    def _pos_index(self) -> int:
        lineno, col = self.getpos()
        if lineno - 1 < len(self.line_offsets):
            return self.line_offsets[lineno - 1] + col
        return len(self.source)

    def handle_starttag(self, tag: str, attrs: list[tuple[str, Optional[str]]]) -> None:
        tag_l = tag.lower()
        start = self._pos_index()
        end = _find_open_tag_end(self.source, start)
        parent = self.stack[-1]
        node = ElementNode(
            tag=tag_l,
            attrs=attrs,
            open_start=start,
            open_end=end,
            parent=parent,
        )
        parent.children.append(node)
        self.all_nodes.append(node)

        is_self_closed = self.source[start:end].rstrip().endswith("/>")
        if tag_l in VOID_ELEMENTS or is_self_closed:
            node.close_start = end
            node.close_end = end
        else:
            self.stack.append(node)

    def handle_startendtag(
        self, tag: str, attrs: list[tuple[str, Optional[str]]]
    ) -> None:
        tag_l = tag.lower()
        start = self._pos_index()
        end = _find_open_tag_end(self.source, start)
        parent = self.stack[-1]
        node = ElementNode(
            tag=tag_l,
            attrs=attrs,
            open_start=start,
            open_end=end,
            close_start=end,
            close_end=end,
            parent=parent,
        )
        parent.children.append(node)
        self.all_nodes.append(node)

    def handle_endtag(self, tag: str) -> None:
        tag_l = tag.lower()
        if tag_l in VOID_ELEMENTS:
            return
        start = self._pos_index()
        end = _find_close_tag_end(self.source, start)

        for idx in range(len(self.stack) - 1, 0, -1):
            if self.stack[idx].tag == tag_l:
                while len(self.stack) - 1 > idx:
                    unclosed = self.stack.pop()
                    unclosed.close_start = start
                    unclosed.close_end = start
                matched = self.stack.pop()
                matched.close_start = start
                matched.close_end = end
                return

    def handle_comment(self, data: str) -> None:
        start = self._pos_index()
        end = self.source.find("-->", start)
        end = (end + 3) if end != -1 else len(self.source)
        self.comments.append(CommentNode(text=data, start=start, end=end))


def parse_html_spans(source: str) -> tuple[ElementNode, list[ElementNode], list[CommentNode]]:
    """Parse source HTML and return (root, all_nodes, comments)."""
    parser = _SpanHTMLParser(source)
    parser.feed(source)
    parser.close()
    return parser.root, parser.all_nodes, parser.comments


def _line_indent_at(source: str, pos: int) -> str:
    """Return leading whitespace on the line containing `pos` if `pos` begins content."""
    line_start = source.rfind("\n", 0, pos) + 1
    prefix = source[line_start:pos]
    return prefix if prefix.strip(" \t") == "" else ""


def _dedent_inner_text(raw: str) -> str:
    """Dedent inner CSS/JS block extracted from <style> or <script>."""
    lines = raw.splitlines()
    while lines and not lines[0].strip():
        lines.pop(0)
    while lines and not lines[-1].strip():
        lines.pop()
    if not lines:
        return ""
    return textwrap.dedent("\n".join(lines)) + "\n"


def _dedent_element_html(source: str, start: int, end: int) -> str:
    """Dedent an HTML element slice whose first line starts after its indentation."""
    block = source[start:end]
    base_indent = _line_indent_at(source, start)
    lines = block.splitlines()
    if not lines:
        return ""
    cleaned = [lines[0]]
    for line in lines[1:]:
        if base_indent and line.startswith(base_indent):
            cleaned.append(line[len(base_indent) :])
        else:
            cleaned.append(line)
    while cleaned and not cleaned[-1].strip():
        cleaned.pop()
    return "\n".join(cleaned) + "\n"


def _dedent_marked_block(block: str) -> str:
    """Dedent lines extracted from between @section:start and @section:end."""
    lines = block.splitlines()
    while lines and not lines[0].strip():
        lines.pop(0)
    while lines and not lines[-1].strip():
        lines.pop()
    if not lines:
        return ""
    return textwrap.dedent("\n".join(lines)) + "\n"


def _indent_block(block: str, indent: str) -> str:
    """Indent every non-empty line of `block` by `indent`."""
    lines = block.rstrip("\r\n").splitlines()
    return "\n".join((indent + line) if line.strip() else "" for line in lines)


def _apply_replacements(source: str, replacements: list[tuple[int, int, str]]) -> str:
    """Apply non-overlapping (start, end, replacement) edits in reverse offset order."""
    ordered = sorted(replacements, key=lambda r: (r[0], r[1]), reverse=True)
    prev_start = len(source) + 1
    for start, end, _ in ordered:
        if end > prev_start:
            raise ValueError(
                f"Overlapping span replacement detected: ({start}, {end}) vs {prev_start}"
            )
        prev_start = start

    buf = source
    for start, end, text in ordered:
        buf = buf[:start] + text + buf[end:]
    return buf


def _slugify(value: str) -> str:
    slug = re.sub(r"[^A-Za-z0-9_-]+", "-", value.strip()).strip("-").lower()
    return slug or "section"


BANNER_CODE_NAMES: dict[tuple[str, str], str] = {
    ("css", "01"): "01-design-tokens",
    ("css", "02"): "02-layout-and-bento-grid",
    ("css", "03"): "03-tile-cards-and-3d-tilt",
    ("css", "04"): "04-flip-morph-and-nav",
    ("css", "05"): "05-socials-matrix",
    ("css", "06"): "06-stack-and-appearance",
    ("css", "07"): "07-about-workspace",
    ("css", "07b"): "07b-projects-workspace",
    ("css", "08"): "08-stack-workspace",
    ("css", "09"): "09-contact-workspace",
    ("css", "10"): "10-resume-and-toast",
    ("js", "01"): "01-portfolio-data",
    ("js", "02"): "02-global-state",
    ("js", "03"): "03-icons-and-mockups",
    ("js", "04"): "04-home-grid-renderer",
    ("js", "05"): "05-expanded-shared-helpers",
    ("js", "05a"): "05a-about-section",
    ("js", "05bc"): "05bc-projects-and-vibe",
    ("js", "05d"): "05d-stack-section",
    ("js", "05e"): "05e-contact-section",
    ("js", "05f"): "05f-resume-section",
    ("js", "06"): "06-flip-expansion-engine",
    ("js", "07"): "07-theme-and-clipboard",
    ("js", "08"): "08-tilt-and-spotlight",
    ("js", "09"): "09-about-3d-visualizer",
    ("js", "10"): "10-bootstrap",
}


def _banner_slug(header_line: str, ext: str = "") -> str:
    """Convert a numbered banner title into a concise, readable sortable filename stem."""
    h = header_line.strip()
    m = re.match(r"^(\d+[A-Za-z]?(?:\s*&\s*\d+[A-Za-z]?)?)\.\s*(.+)$", h)
    if m:
        code_raw, title = m.group(1), m.group(2)
        parts = re.findall(r"(\d+)([A-Za-z]*)", code_raw)
        if len(parts) == 1:
            num, suf = parts[0]
            code = f"{int(num):02d}{suf.lower()}"
        else:
            num = parts[0][0]
            sufs = "".join(p[1].lower() for p in parts)
            code = f"{int(num):02d}{sufs}"
    else:
        code, title = "", h

    if code and (ext, code) in BANNER_CODE_NAMES:
        return BANNER_CODE_NAMES[(ext, code)]

    title = re.sub(r"\([^)]*\)", "", title)
    tokens = re.findall(r"[A-Za-z0-9]+", title.replace("_", " ").lower())
    filtered = [
        t for t in tokens if t not in SLUG_STOPWORDS and not re.fullmatch(r"\d+ms", t)
    ]
    if len(filtered) >= 2:
        chosen = filtered[:3]
    else:
        chosen = [
            t
            for t in tokens
            if t not in {"a", "an", "the", "and", "or", "for", "of", "in", "on", "to"}
        ][:3]
    slug = "-".join(chosen or tokens[:3] or ["module"])
    return f"{code}-{slug}" if code else slug


def _top_level_depths(text: str, positions: set[int]) -> dict[int, int]:
    """Scan CSS/JS once and report brace depth at each requested byte offset."""
    depths: dict[int, int] = {}
    depth = 0
    in_sq = in_dq = in_bt = in_lc = in_bc = False
    i = 0
    n = len(text)
    while i < n:
        if i in positions:
            depths[i] = depth
        ch = text[i]
        nxt = text[i + 1] if i + 1 < n else ""
        if in_lc:
            if ch == "\n":
                in_lc = False
        elif in_bc:
            if ch == "*" and nxt == "/":
                in_bc = False
                i += 1
        elif in_sq:
            if ch == "\\":
                i += 1
            elif ch == "'":
                in_sq = False
        elif in_dq:
            if ch == "\\":
                i += 1
            elif ch == '"':
                in_dq = False
        elif in_bt:
            if ch == "\\":
                i += 1
            elif ch == "`":
                in_bt = False
        else:
            if ch == "/" and nxt == "/":
                in_lc = True
                i += 1
            elif ch == "/" and nxt == "*":
                in_bc = True
                i += 1
            elif ch == "'":
                in_sq = True
            elif ch == '"':
                in_dq = True
            elif ch == "`":
                in_bt = True
            elif ch == "{":
                depth += 1
            elif ch == "}":
                depth -= 1
        i += 1
    return depths


def split_asset_by_banners(
    asset_text: str,
    ext: str,
    default_stem: str,
) -> list[tuple[str, str]]:
    """
    Split a CSS or JS asset string into [(filename, content), ...] at top-level
    section banners (`/* === ... === */` and `/* ----- ... ----- */`).
    """
    matches = list(ASSET_BANNER_RE.finditer(asset_text))
    if len(matches) <= 1:
        return [(f"{default_stem}.{ext}", asset_text)]

    offsets = {m.start() for m in matches}
    depths = _top_level_depths(asset_text, offsets)
    top_matches = [m for m in matches if depths.get(m.start(), -1) == 0]
    if len(top_matches) <= 1:
        return [(f"{default_stem}.{ext}", asset_text)]

    chunks: list[tuple[str, str]] = []
    used_names: set[str] = set()

    # Preserve any preamble before the first banner if non-empty
    if top_matches[0].start() > 0:
        pre = asset_text[: top_matches[0].start()].strip("\r\n")
        if pre.strip():
            fname = f"00-preamble.{ext}"
            used_names.add(fname)
            chunks.append((fname, pre + "\n"))

    for idx, m in enumerate(top_matches):
        start = m.start()
        end = top_matches[idx + 1].start() if idx + 1 < len(top_matches) else len(asset_text)
        block = asset_text[start:end].rstrip("\r\n")
        if not block.strip():
            continue

        raw_header = (m.group("box") or m.group("line") or "").strip().splitlines()[0]
        base = _banner_slug(raw_header, ext=ext)
        fname = f"{base}.{ext}"
        suffix = 2
        while fname in used_names:
            fname = f"{base}-{suffix}.{ext}"
            suffix += 1
        used_names.add(fname)
        chunks.append((fname, block + "\n"))

    return chunks or [(f"{default_stem}.{ext}", asset_text)]


def _is_inside(node: ElementNode, ancestor_tag: str) -> bool:
    cur = node.parent
    while cur is not None:
        if cur.tag == ancestor_tag:
            return True
        cur = cur.parent
    return False


def _has_ancestor_in(node: ElementNode, selected_ids: set[int]) -> bool:
    cur = node.parent
    while cur is not None:
        if id(cur) in selected_ids:
            return True
        cur = cur.parent
    return False


def _find_marker_spans(source: str) -> list[tuple[str, str, int, int, int, int]]:
    """
    Find balanced @section:start / @section:end marker spans.
    Returns list of (name, indent, marker_start, content_start, content_end, marker_end).
    """
    starts: dict[str, tuple[str, int, int]] = {}
    results: list[tuple[str, str, int, int, int, int]] = []

    tokens: list[tuple[int, str, re.Match[str]]] = []
    for m in START_MARKER_RE.finditer(source):
        tokens.append((m.start(), "start", m))
    for m in END_MARKER_RE.finditer(source):
        tokens.append((m.start(), "end", m))
    tokens.sort(key=lambda t: t[0])

    for _, kind, m in tokens:
        name = m.group("name")
        if kind == "start":
            if name in starts:
                raise ValueError(f"Duplicate open @section:start marker for '{name}'")
            starts[name] = (m.group("indent"), m.start(), m.end())
        else:
            if name not in starts:
                raise ValueError(f"Unmatched @section:end marker for '{name}'")
            indent, m_start, content_start = starts.pop(name)
            results.append((name, indent, m_start, content_start, m.start(), m.end()))

    if starts:
        unclosed = ", ".join(sorted(starts))
        raise ValueError(f"Unclosed @section:start marker(s): {unclosed}")

    return results


def _discover_sections(
    all_nodes: list[ElementNode],
    existing_ranges: list[tuple[int, int]],
) -> list[tuple[str, ElementNode]]:
    """
    Discover atomic section elements not already wrapped in @section markers.
    """

    def overlaps_existing(node: ElementNode) -> bool:
        for r_start, r_end in existing_ranges:
            if not (node.close_end <= r_start or node.open_start >= r_end):
                return True
        return False

    by_id: dict[str, ElementNode] = {}
    for n in all_nodes:
        nid = n.get_attr("id")
        if nid and nid not in by_id:
            by_id[nid] = n

    candidates: list[ElementNode] = []
    selected_obj_ids: set[int] = set()

    bento_grid = by_id.get("bento-grid")
    if bento_grid is not None:
        for child in bento_grid.children:
            if child.is_complete() and not overlaps_existing(child):
                candidates.append(child)
                selected_obj_ids.add(id(child))

    bento_stage = by_id.get("bento-stage")
    if bento_stage is not None:
        for child in bento_stage.children:
            if not child.is_complete() or child is bento_grid or overlaps_existing(child):
                continue
            if child.tag in SECTION_TAGS or child.has_attr("data-section"):
                candidates.append(child)
                selected_obj_ids.add(id(child))

    def contains_selected_or_child_section(node: ElementNode) -> bool:
        stack = list(node.children)
        while stack:
            cur = stack.pop()
            if id(cur) in selected_obj_ids:
                return True
            if cur.tag in SECTION_TAGS or cur.has_attr("data-section"):
                return True
            stack.extend(cur.children)
        return False

    for node in all_nodes:
        if not node.is_complete() or id(node) in selected_obj_ids:
            continue
        if not _is_inside(node, "body"):
            continue
        if _has_ancestor_in(node, selected_obj_ids):
            continue
        if overlaps_existing(node):
            continue
        if node.tag in SECTION_TAGS or node.has_attr("data-section"):
            if not contains_selected_or_child_section(node):
                candidates.append(node)
                selected_obj_ids.add(id(node))

    candidates.sort(key=lambda n: n.open_start)
    used_names: set[str] = set()
    named: list[tuple[str, ElementNode]] = []
    for idx, node in enumerate(candidates, 1):
        raw_name = node.get_attr("id") or node.get_attr("data-section") or f"{node.tag}-{idx}"
        base = _slugify(raw_name)
        name = base
        suffix = 2
        while name in used_names:
            name = f"{base}-{suffix}"
            suffix += 1
        used_names.add(name)
        named.append((name, node))

    return named


def _rel_href(target_path: Path, from_html: Path) -> str:
    return Path(os.path.relpath(target_path, start=from_html.parent)).as_posix()


def _is_local_ref(url: Optional[str]) -> bool:
    if not url:
        return False
    u = url.strip()
    return not (
        u.startswith("http://")
        or u.startswith("https://")
        or u.startswith("//")
        or u.startswith("data:")
    )


def extract_all(
    source_html: Path,
    out_index: Path,
    css_dir: Path,
    js_dir: Path,
    sections_dir: Path,
    split_assets: bool = True,
    clean_unused_assets: bool = True,
) -> dict[str, list[Path]]:
    """
    Extract inline CSS, inline JS, and HTML sections from `source_html`,
    writing extracted files and generating/updating `out_index` with markers.
    """
    source = source_html.read_text(encoding="utf-8")
    _, all_nodes, _ = parse_html_spans(source)

    css_dir.mkdir(parents=True, exist_ok=True)
    js_dir.mkdir(parents=True, exist_ok=True)
    sections_dir.mkdir(parents=True, exist_ok=True)

    replacements: list[tuple[int, int, str]] = []
    written_css: list[Path] = []
    written_js: list[Path] = []
    written_sections: list[Path] = []

    # 1. Extract inline <style> blocks -> css/*.css
    style_nodes = [n for n in all_nodes if n.tag == "style" and n.is_complete()]
    used_css_names: set[str] = set()
    for idx, node in enumerate(style_nodes, 1):
        css_text = _dedent_inner_text(source[node.open_end : node.close_start])
        default_stem = _slugify(
            node.get_attr("id") or ("style" if idx == 1 else f"style-{idx}")
        )
        chunks = (
            split_asset_by_banners(css_text, "css", default_stem)
            if split_assets
            else [(f"{default_stem}.css", css_text)]
        )
        indent = _line_indent_at(source, node.open_start)
        link_tags: list[str] = []
        for fname, content in chunks:
            stem = Path(fname).stem
            unique_name = fname
            counter = 2
            while unique_name in used_css_names:
                unique_name = f"{stem}-{counter}.css"
                counter += 1
            used_css_names.add(unique_name)
            dest = css_dir / unique_name
            dest.write_text(content, encoding="utf-8")
            written_css.append(dest)
            href = _rel_href(dest, out_index)
            link_tags.append(f'<link rel="stylesheet" href="{href}" />')

        replacements.append(
            (node.open_start, node.close_end, f"\n{indent}".join(link_tags))
        )

    # 2. Extract inline <script> blocks (without src) -> js/*.js
    inline_scripts = [
        n
        for n in all_nodes
        if n.tag == "script"
        and n.is_complete()
        and not n.has_attr("src")
        and (n.get_attr("type") or "").strip().lower() in JS_SCRIPT_TYPES
    ]
    used_js_names: set[str] = set()
    body_script_count = sum(1 for n in inline_scripts if _is_inside(n, "body"))
    body_seen = 0
    head_seen = 0

    for node in inline_scripts:
        js_text = _dedent_inner_text(source[node.open_end : node.close_start])
        in_head = _is_inside(node, "head")
        script_id = node.get_attr("id")

        if script_id:
            default_stem = _slugify(script_id)
        elif "tailwind.config" in js_text:
            default_stem = "tailwind-config"
        elif in_head:
            head_seen += 1
            default_stem = "head-config" if head_seen == 1 else f"head-script-{head_seen}"
        else:
            body_seen += 1
            if body_seen == 1:
                default_stem = "main"
            else:
                default_stem = f"script-{body_seen}" if body_script_count > 1 else "main"

        chunks = (
            split_asset_by_banners(js_text, "js", default_stem)
            if (split_assets and not in_head)
            else [(f"{default_stem}.js", js_text)]
        )

        kept_attrs: list[str] = []
        for k, v in node.attrs:
            if k in ("type", "defer", "async", "nomodule"):
                kept_attrs.append(k if v is None else f'{k}="{v}"')

        indent = _line_indent_at(source, node.open_start)
        script_tags: list[str] = []
        for fname, content in chunks:
            stem = Path(fname).stem
            unique_name = fname
            counter = 2
            while unique_name in used_js_names:
                unique_name = f"{stem}-{counter}.js"
                counter += 1
            used_js_names.add(unique_name)
            dest = js_dir / unique_name
            dest.write_text(content, encoding="utf-8")
            written_js.append(dest)
            src_attr = _rel_href(dest, out_index)
            attrs_str = " ".join([*kept_attrs, f'src="{src_attr}"'])
            script_tags.append(f"<script {attrs_str}></script>")

        replacements.append(
            (node.open_start, node.close_end, f"\n{indent}".join(script_tags))
        )

    # 3. Extract existing @section markers (if re-extracting from index.html)
    existing_markers = _find_marker_spans(source)
    existing_ranges: list[tuple[int, int]] = []
    for name, _, m_start, c_start, c_end, m_end in existing_markers:
        existing_ranges.append((m_start, m_end))
        section_html = _dedent_marked_block(source[c_start:c_end])
        dest = sections_dir / f"{name}.html"
        dest.write_text(section_html, encoding="utf-8")
        written_sections.append(dest)

    # 4. Discover any unmarked sections and extract + wrap with markers
    discovered = _discover_sections(all_nodes, existing_ranges)
    for name, node in discovered:
        section_html = _dedent_element_html(source, node.open_start, node.close_end)
        dest = sections_dir / f"{name}.html"
        dest.write_text(section_html, encoding="utf-8")
        written_sections.append(dest)

        indent = _line_indent_at(source, node.open_start)
        indented_body = _indent_block(section_html, indent)
        wrapped = (
            f"<!-- @section:start {name} -->\n"
            f"{indented_body}\n"
            f"{indent}<!-- @section:end {name} -->"
        )
        replacements.append((node.open_start, node.close_end, wrapped))

    updated_html = _apply_replacements(source, replacements)
    out_index.parent.mkdir(parents=True, exist_ok=True)
    out_index.write_text(updated_html, encoding="utf-8")

    # 5. Clean up stale local CSS/JS files not referenced by updated out_index
    if clean_unused_assets and (written_css or written_js):
        _, updated_nodes, _ = parse_html_spans(updated_html)
        referenced_css: set[Path] = set()
        referenced_js: set[Path] = set()
        for n in updated_nodes:
            if n.tag == "link" and (n.get_attr("rel") or "").lower() == "stylesheet":
                href = n.get_attr("href")
                if _is_local_ref(href):
                    referenced_css.add((out_index.parent / href).resolve())
            elif n.tag == "script" and n.has_attr("src"):
                src_val = n.get_attr("src")
                if _is_local_ref(src_val):
                    referenced_js.add((out_index.parent / src_val).resolve())

        if written_css:
            for p in css_dir.glob("*.css"):
                if p.resolve() not in referenced_css:
                    p.unlink()
        if written_js:
            for p in js_dir.glob("*.js"):
                if p.resolve() not in referenced_js:
                    p.unlink()

    return {
        "css": written_css,
        "js": written_js,
        "sections": written_sections,
        "index": [out_index],
    }


def _inline_local_assets(
    html: str,
    base_dir: Path,
    strip_markers: bool = False,
) -> str:
    """Inline consecutive local CSS/JS references back into standalone HTML blocks."""
    _, all_nodes, _ = parse_html_spans(html)

    local_links = [
        n
        for n in all_nodes
        if n.is_complete()
        and n.tag == "link"
        and (n.get_attr("rel") or "").lower() == "stylesheet"
        and _is_local_ref(n.get_attr("href"))
    ]
    local_scripts = [
        n
        for n in all_nodes
        if n.is_complete()
        and n.tag == "script"
        and n.has_attr("src")
        and _is_local_ref(n.get_attr("src"))
    ]

    def group_consecutive(nodes: list[ElementNode]) -> list[list[ElementNode]]:
        groups: list[list[ElementNode]] = []
        for node in nodes:
            if not groups:
                groups.append([node])
                continue
            prev = groups[-1][-1]
            between = html[prev.close_end : node.open_start]
            if not between.strip():
                groups[-1].append(node)
            else:
                groups.append([node])
        return groups

    replacements: list[tuple[int, int, str]] = []

    for group in group_consecutive(local_links):
        indent = _line_indent_at(html, group[0].open_start)
        parts: list[str] = []
        for node in group:
            css_path = (base_dir / (node.get_attr("href") or "")).resolve()
            if not css_path.exists():
                raise FileNotFoundError(f"Missing stylesheet to inline: {css_path}")
            parts.append(css_path.read_text(encoding="utf-8").rstrip("\r\n"))
        combined = _indent_block("\n\n".join(parts), indent + "  ")
        replacements.append(
            (
                group[0].open_start,
                group[-1].close_end,
                f"<style>\n{combined}\n{indent}</style>",
            )
        )

    for group in group_consecutive(local_scripts):
        indent = _line_indent_at(html, group[0].open_start)
        parts = []
        for node in group:
            js_path = (base_dir / (node.get_attr("src") or "")).resolve()
            if not js_path.exists():
                raise FileNotFoundError(f"Missing script to inline: {js_path}")
            parts.append(js_path.read_text(encoding="utf-8").rstrip("\r\n"))
        combined = _indent_block("\n\n".join(parts), indent + "  ")
        replacements.append(
            (
                group[0].open_start,
                group[-1].close_end,
                f"<script>\n{combined}\n{indent}</script>",
            )
        )

    result = _apply_replacements(html, replacements)
    if strip_markers:
        result = START_MARKER_RE.sub("", result)
        result = END_MARKER_RE.sub("", result)
    return result


def merge_sections(
    index_html: Path,
    sections_dir: Path,
    out_html: Path,
    inline_assets: bool = False,
    strip_markers: bool = False,
) -> list[str]:
    """
    Merge section HTML partials from `sections_dir` into `index_html`
    at `@section:start` / `@section:end` or `@section:include` markers.
    """
    source = index_html.read_text(encoding="utf-8")
    merged_names: list[str] = []

    include_replacements: list[tuple[int, int, str]] = []
    for m in INCLUDE_MARKER_RE.finditer(source):
        indent = m.group("indent")
        if m.group("name"):
            sec_name = m.group("name")
            sec_path = sections_dir / f"{sec_name}.html"
        else:
            raw_path = m.group("path")
            sec_path = (index_html.parent / raw_path).resolve()
            sec_name = sec_path.stem
        if not sec_path.exists():
            raise FileNotFoundError(f"Section partial not found: {sec_path}")
        body = _indent_block(sec_path.read_text(encoding="utf-8"), indent)
        expanded = (
            f"{indent}<!-- @section:start {sec_name} -->\n"
            f"{body}\n"
            f"{indent}<!-- @section:end {sec_name} -->\n"
        )
        include_replacements.append((m.start(), m.end(), expanded))
        merged_names.append(sec_name)

    if include_replacements:
        source = _apply_replacements(source, include_replacements)

    markers = _find_marker_spans(source)
    section_replacements: list[tuple[int, int, str]] = []
    for name, indent, _, c_start, c_end, _ in markers:
        if name in merged_names:
            continue
        sec_path = sections_dir / f"{name}.html"
        if not sec_path.exists():
            raise FileNotFoundError(
                f"Section partial not found for marker '{name}': {sec_path}"
            )
        body = _indent_block(sec_path.read_text(encoding="utf-8"), indent)
        section_replacements.append((c_start, c_end, f"{body}\n"))
        merged_names.append(name)

    merged = _apply_replacements(source, section_replacements)

    if inline_assets:
        merged = _inline_local_assets(merged, index_html.parent, strip_markers=strip_markers)
    elif strip_markers:
        merged = START_MARKER_RE.sub("", merged)
        merged = END_MARKER_RE.sub("", merged)

    out_html.parent.mkdir(parents=True, exist_ok=True)
    out_html.write_text(merged, encoding="utf-8")
    return merged_names


def verify_workspace(
    index_html: Path,
    css_dir: Path,
    js_dir: Path,
    sections_dir: Path,
) -> tuple[bool, list[str]]:
    """Verify index.html local assets, section markers, and sync across directories."""
    issues: list[str] = []
    if not index_html.exists():
        return False, [f"Missing index file: {index_html}"]

    source = index_html.read_text(encoding="utf-8")
    _, all_nodes, _ = parse_html_spans(source)

    referenced_css: set[Path] = set()
    referenced_js: set[Path] = set()

    for node in all_nodes:
        if node.tag == "link" and (node.get_attr("rel") or "").lower() == "stylesheet":
            href = node.get_attr("href") or ""
            if _is_local_ref(href):
                target = (index_html.parent / href).resolve()
                referenced_css.add(target)
                if not target.exists():
                    issues.append(f"Missing stylesheet referenced by index: {target}")
        elif node.tag == "script" and node.has_attr("src"):
            src = node.get_attr("src") or ""
            if _is_local_ref(src):
                target = (index_html.parent / src).resolve()
                referenced_js.add(target)
                if not target.exists():
                    issues.append(f"Missing script referenced by index: {target}")

    if css_dir.exists():
        for p in sorted(css_dir.glob("*.css")):
            if p.resolve() not in referenced_css:
                issues.append(f"Orphaned CSS file not referenced in {index_html}: {p}")

    if js_dir.exists():
        for p in sorted(js_dir.glob("*.js")):
            if p.resolve() not in referenced_js:
                issues.append(f"Orphaned JS file not referenced in {index_html}: {p}")

    markers = _find_marker_spans(source)
    marker_names: set[str] = set()
    for name, _, _, c_start, c_end, _ in markers:
        marker_names.add(name)
        sec_path = sections_dir / f"{name}.html"
        if not sec_path.exists():
            issues.append(f"Missing section file for marker '{name}': {sec_path}")
            continue
        in_index = _dedent_marked_block(source[c_start:c_end])
        on_disk = sec_path.read_text(encoding="utf-8")
        if in_index != on_disk:
            issues.append(f"Out of sync section '{name}' between {index_html} and {sec_path}")

    if sections_dir.exists():
        for p in sorted(sections_dir.glob("*.html")):
            if p.stem not in marker_names:
                issues.append(f"Orphaned section file not referenced in {index_html}: {p}")

    return len(issues) == 0, issues


def build_cli() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Extract modular CSS/JS/sections from HTML and merge into index.html."
    )
    sub = parser.add_subparsers(dest="command", required=True)

    p_ext = sub.add_parser(
        "extract",
        help="Extract CSS, JS, and HTML sections from a source HTML (or re-extract from index.html).",
    )
    p_ext.add_argument(
        "source",
        nargs="?",
        default="index.html",
        help="Input HTML path (default: index.html)",
    )
    p_ext.add_argument("--out-index", default="index.html", help="Output index.html path")
    p_ext.add_argument("--css-dir", default="css", help="Output directory for CSS files")
    p_ext.add_argument("--js-dir", default="js", help="Output directory for JS files")
    p_ext.add_argument(
        "--sections-dir", default="sections", help="Output directory for section HTML files"
    )
    p_ext.add_argument(
        "--single-assets",
        action="store_true",
        help="Keep CSS/JS in single style.css/main.js files instead of splitting by section banners",
    )

    p_mrg = sub.add_parser(
        "merge",
        help="Merge sections/*.html into index.html (or build a bundled standalone HTML).",
    )
    p_mrg.add_argument("--index", default="index.html", help="Index HTML with section markers")
    p_mrg.add_argument(
        "--sections-dir", default="sections", help="Directory containing section HTML partials"
    )
    p_mrg.add_argument(
        "--out",
        default=None,
        help="Output HTML path (defaults to updating --index in place)",
    )
    p_mrg.add_argument(
        "--inline",
        action="store_true",
        help="Also inline local CSS/JS files into a standalone HTML bundle",
    )
    p_mrg.add_argument(
        "--strip-markers",
        action="store_true",
        help="Remove @section:start/end comments from the output HTML",
    )

    p_chk = sub.add_parser(
        "verify",
        help="Verify index.html asset links, section markers, and sync with css/, js/, sections/.",
    )
    p_chk.add_argument("--index", default="index.html", help="Index HTML path")
    p_chk.add_argument("--css-dir", default="css", help="Directory containing CSS files")
    p_chk.add_argument("--js-dir", default="js", help="Directory containing JS files")
    p_chk.add_argument(
        "--sections-dir", default="sections", help="Directory containing section HTML partials"
    )

    return parser


def main(argv: Optional[list[str]] = None) -> int:
    parser = build_cli()
    args = parser.parse_args(argv)

    if args.command == "extract":
        src = Path(args.source)
        if not src.exists():
            print(f"Error: source HTML not found: {src}", file=sys.stderr)
            return 1
        res = extract_all(
            source_html=src,
            out_index=Path(args.out_index),
            css_dir=Path(args.css_dir),
            js_dir=Path(args.js_dir),
            sections_dir=Path(args.sections_dir),
            split_assets=not args.single_assets,
        )
        print(f"Extracted from {src}:")
        print(f"  CSS ({len(res['css'])}): {', '.join(p.name for p in res['css']) or 'none'}")
        print(f"  JS  ({len(res['js'])}): {', '.join(p.name for p in res['js']) or 'none'}")
        print(
            f"  Sections ({len(res['sections'])}): {', '.join(p.name for p in res['sections'])}"
        )
        print(f"  Index: {res['index'][0]}")
        return 0

    if args.command == "merge":
        idx = Path(args.index)
        out = Path(args.out) if args.out else idx
        merged = merge_sections(
            index_html=idx,
            sections_dir=Path(args.sections_dir),
            out_html=out,
            inline_assets=args.inline,
            strip_markers=args.strip_markers,
        )
        print(f"Merged {len(merged)} section(s) into {out}: {', '.join(merged)}")
        return 0

    if args.command == "verify":
        ok, issues = verify_workspace(
            index_html=Path(args.index),
            css_dir=Path(args.css_dir),
            js_dir=Path(args.js_dir),
            sections_dir=Path(args.sections_dir),
        )
        if ok:
            print(
                f"OK: {args.index}, {args.css_dir}/, {args.js_dir}/, and {args.sections_dir}/ are complete and in sync."
            )
            return 0
        for issue in issues:
            print(f"ISSUE: {issue}", file=sys.stderr)
        return 1

    return 1


if __name__ == "__main__":
    raise SystemExit(main())
