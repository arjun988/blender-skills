# Security Policy

## Supported versions

| Version | Supported |
|---------|-----------|
| 2.2.x   | Yes |
| 2.1.x   | Yes |
| 2.0.x   | Yes |
| < 2.0   | No |

## Blender MCP and `execute_blender_code`

This pack drives Blender through Blender MCP. The `execute_blender_code` tool runs arbitrary Python inside the open Blender session.

Treat that as local code execution:

- Save your `.blend` file before agent sessions
- Review unexpected scripts before approving them
- Do not point Blender MCP at untrusted projects or prompts
- Keep API keys in environment variables or Blender addon preferences, never in skill files, commits, or `.blend` files
- Run MCP in one client at a time so two agents do not share the same Blender socket

Skills in this repo instruct agents to query the scene, work non-destructively, and validate before export. They do not sandbox Blender Python.

## Reporting a vulnerability

Open a private GitHub security advisory on [arjun988/blender-skills](https://github.com/arjun988/blender-skills/security/advisories/new), or file a GitHub issue if the report does not include exploit details.

Include:

- Affected version
- Client (Cursor, Claude Code, Kiro, Codex, Muse, Antigravity, other)
- Whether Blender MCP was connected
- Steps to reproduce

## Scope

In scope: skill instructions, MCP configs, install docs, and the documentation site in this repository.

Out of scope: Blender itself, the BlenderMCP addon, uv, and third-party generation APIs such as Meshy.
