#!/usr/bin/env python3
"""Validate Blender Skills schema, metadata, and Cursor skill sync."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CLAUDE_SKILLS = ROOT / ".claude" / "skills"
CURSOR_SKILLS = ROOT / ".cursor" / "skills"
VERSION_FILE = ROOT / "version.json"
PACKAGE_FILE = ROOT / "package.json"
LITE_FILE = ROOT / "packs" / "lite.json"
MCP_FILES = [ROOT / ".mcp.json", ROOT / ".cursor" / "mcp.json"]

REQUIRED_TOP = ("name", "description", "license", "metadata")
REQUIRED_META = ("author", "version", "domain", "role", "triggers")
ALLOWED_ROLES = {"specialist", "orchestrator"}
FRONTMATTER_RE = re.compile(r"\A---\r?\n(.*?)\r?\n---\r?\n", re.S)


def parse_frontmatter(text: str) -> tuple[dict[str, str], dict[str, str], list[str]]:
    match = FRONTMATTER_RE.match(text)
    if not match:
        raise ValueError("missing YAML frontmatter")

    top: dict[str, str] = {}
    meta: dict[str, str] = {}
    errors: list[str] = []
    in_metadata = False

    for raw in match.group(1).splitlines():
        if not raw.strip() or raw.strip().startswith("#"):
            continue
        if raw.startswith("metadata:"):
            if "metadata" in top:
                errors.append("duplicate key: metadata")
            top["metadata"] = ""
            in_metadata = True
            continue
        if in_metadata and raw.startswith("  "):
            key, _, value = raw.strip().partition(":")
            key = key.strip()
            if not key:
                errors.append(f"invalid metadata line: {raw}")
                continue
            if key in meta:
                errors.append(f"duplicate metadata key: {key}")
            meta[key] = value.strip().strip('"')
            continue
        in_metadata = False
        key, _, value = raw.partition(":")
        key = key.strip()
        if not key:
            errors.append(f"invalid frontmatter line: {raw}")
            continue
        if key in top:
            errors.append(f"duplicate key: {key}")
        top[key] = value.strip().strip('"')

    return top, meta, errors


def skill_dirs(root: Path) -> list[Path]:
    return sorted(
        path for path in root.iterdir() if path.is_dir() and path.name != "references"
    )


def collect_files(root: Path) -> dict[str, bytes]:
    files: dict[str, bytes] = {}
    for path in root.rglob("*"):
        if path.is_file():
            files[path.relative_to(root).as_posix()] = path.read_bytes()
    return files


def validate_mcp(path: Path, errors: list[str]) -> None:
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        errors.append(f"{path.relative_to(ROOT)}: {exc}")
        return

    server = data.get("mcpServers", {}).get("blender", {})
    command = server.get("command")
    args = server.get("args", [])
    if command != "uvx":
        errors.append(f"{path.relative_to(ROOT)}: blender command must be uvx, got {command!r}")
    if "cmd" in {command, *args} or "/c" in args:
        errors.append(f"{path.relative_to(ROOT)}: Windows-only cmd wrapper is not allowed")
    if args[:3] != ["--python", "3.11", "blender-mcp"]:
        errors.append(f"{path.relative_to(ROOT)}: unexpected blender args {args!r}")


def main() -> int:
    errors: list[str] = []

    if not CLAUDE_SKILLS.is_dir() or not CURSOR_SKILLS.is_dir():
        print("Missing .claude/skills or .cursor/skills", file=sys.stderr)
        return 1

    claude_dirs = skill_dirs(CLAUDE_SKILLS)
    cursor_dirs = skill_dirs(CURSOR_SKILLS)
    claude_names = {path.name for path in claude_dirs}
    cursor_names = {path.name for path in cursor_dirs}

    if claude_names != cursor_names:
        missing_cursor = sorted(claude_names - cursor_names)
        missing_claude = sorted(cursor_names - claude_names)
        if missing_cursor:
            errors.append(f"skills missing from .cursor/skills: {', '.join(missing_cursor)}")
        if missing_claude:
            errors.append(f"skills missing from .claude/skills: {', '.join(missing_claude)}")

    claude_files = collect_files(CLAUDE_SKILLS)
    cursor_files = collect_files(CURSOR_SKILLS)
    if claude_files.keys() != cursor_files.keys():
        only_claude = sorted(set(claude_files) - set(cursor_files))
        only_cursor = sorted(set(cursor_files) - set(claude_files))
        if only_claude:
            errors.append("files missing from .cursor/skills: " + ", ".join(only_claude[:20]))
        if only_cursor:
            errors.append("files missing from .claude/skills: " + ", ".join(only_cursor[:20]))
    else:
        drifted = [
            rel for rel, content in claude_files.items() if cursor_files.get(rel) != content
        ]
        if drifted:
            errors.append(
                ".claude/skills and .cursor/skills are out of sync: " + ", ".join(drifted[:20])
            )

    skill_names = set()
    for skill_dir in claude_dirs:
        skill_md = skill_dir / "SKILL.md"
        rel = skill_md.relative_to(ROOT).as_posix()
        if not skill_md.is_file():
            errors.append(f"{skill_dir.name}: missing SKILL.md")
            continue
        text = skill_md.read_text(encoding="utf-8")
        try:
            top, meta, parse_errors = parse_frontmatter(text)
        except ValueError as exc:
            errors.append(f"{rel}: {exc}")
            continue
        for item in parse_errors:
            errors.append(f"{rel}: {item}")
        for key in REQUIRED_TOP:
            if key not in top:
                errors.append(f"{rel}: missing {key}")
        for key in REQUIRED_META:
            if key not in meta:
                errors.append(f"{rel}: missing metadata.{key}")
        name = top.get("name", "")
        if name != skill_dir.name:
            errors.append(f"{rel}: name {name!r} does not match folder {skill_dir.name!r}")
        skill_names.add(name)
        description = top.get("description", "")
        if not description:
            errors.append(f"{rel}: description must not be empty")
        if top.get("license") != "MIT":
            errors.append(f"{rel}: license must be MIT")
        if meta.get("domain") != "blender":
            errors.append(f"{rel}: metadata.domain must be blender")
        role = meta.get("role")
        if role not in ALLOWED_ROLES:
            errors.append(f"{rel}: metadata.role must be specialist or orchestrator")
        if skill_dir.name == "blender-director" and role != "orchestrator":
            errors.append(f"{rel}: blender-director role must be orchestrator")
        if skill_dir.name != "blender-director" and role != "specialist":
            errors.append(f"{rel}: specialist skills must use role: specialist")

    related_errors = []
    for skill_dir in claude_dirs:
        skill_md = skill_dir / "SKILL.md"
        if not skill_md.is_file():
            continue
        try:
            _, meta, _ = parse_frontmatter(skill_md.read_text(encoding="utf-8"))
        except ValueError:
            continue
        related = [item.strip() for item in meta.get("related-skills", "").split(",") if item.strip()]
        for related_name in related:
            if related_name not in skill_names and related_name != "reference-image-match":
                related_errors.append(f"{skill_dir.name}: unknown related skill {related_name}")
    errors.extend(related_errors)

    try:
        version = json.loads(VERSION_FILE.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        errors.append(f"version.json: {exc}")
        version = {}
    if version.get("skills") != len(claude_dirs):
        errors.append(
            f"version.json skills={version.get('skills')} but found {len(claude_dirs)} skill folders"
        )

    try:
        package = json.loads(PACKAGE_FILE.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        errors.append(f"package.json: {exc}")
        package = {}
    if package.get("version") != version.get("version"):
        errors.append(
            f"package.json version {package.get('version')!r} does not match version.json {version.get('version')!r}"
        )

    try:
        lite = json.loads(LITE_FILE.read_text(encoding="utf-8"))
        lite_skills = lite.get("skills", [])
    except (OSError, json.JSONDecodeError) as exc:
        errors.append(f"packs/lite.json: {exc}")
        lite_skills = []
    if "blender-director" not in lite_skills:
        errors.append("packs/lite.json must include blender-director")
    unknown_lite = [name for name in lite_skills if name not in skill_names]
    if unknown_lite:
        errors.append("packs/lite.json lists unknown skills: " + ", ".join(unknown_lite))
    if len(lite_skills) != len(set(lite_skills)):
        errors.append("packs/lite.json contains duplicate skill names")

    for mcp_file in MCP_FILES:
        validate_mcp(mcp_file, errors)

    if errors:
        print("Skill validation failed:")
        for item in errors:
            print(f"  - {item}")
        return 1

    print(f"Validated {len(claude_dirs)} skills; Cursor mirror is in sync.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
