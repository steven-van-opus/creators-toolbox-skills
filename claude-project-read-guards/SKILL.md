---
name: claude-project-read-guards
description: Review Claude Code project read permissions and propose scoped deny rules for named credential paths. Use when someone wants to protect project configuration or review a Claude Code permissions change.
---

1. Ask for the settings scope and a list of public, project-relative path names or patterns. Work from names alone. Leave the contents of files the user wants to protect untouched.
2. Use the bundled checker on the chosen settings JSON or a redacted copy. Review the proposed additions to `permissions.deny`. Keep the existing entries and settings. The checker reports exact string matches and makes no filesystem changes.
3. Show the path to the settings file and the proposed rule additions. Let the user decide whether those rules belong in team-wide `.claude/settings.json` or machine-local `.claude/settings.local.json`. Apply the change only if asked. Start a fresh session and inspect `/permissions`. A disposable project with fake data can verify a blocked built-in file read.
4. Describe the boundary in one sentence. The rules cover Claude Code's file tools. Use the OS sandbox filesystem settings for independent enforcement on sandboxed shell commands.

Use `python3 scripts/read-guards.py examples/settings.json .env.local 'config/private/**'` on the fixture. Quote patterns containing shell glob characters. Check [the upstream permissions documentation](https://code.claude.com/docs/en/permissions#read-and-edit) before proposing settings syntax.
