# Claude Project Read Guards

Audit a short list of named project paths against a Claude Code settings file. The helper prints a plan with the missing rules and any exact existing matches. It never reads the named paths and does not write settings.

```sh
python3 scripts/read-guards.py examples/settings.json .env.local 'config/private/**'
```

The example includes one existing deny rule and leaves unrelated settings out of the report. Use Claude Code's `/permissions` in a fresh session to verify the rules applied. For filesystem enforcement on sandboxed shell subprocesses, use Claude Code's sandbox.

Inspired by [the bookmark about project settings](https://x.com/aitoolboxguy/status/2127215660862157054). The rule syntax and boundary are documented in [Claude Code permissions](https://code.claude.com/docs/en/permissions#read-and-edit).
