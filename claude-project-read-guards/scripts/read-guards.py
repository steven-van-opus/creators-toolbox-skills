#!/usr/bin/env python3
"""Propose narrowly scoped Claude Code Read rules without editing settings."""

import argparse
import json
from pathlib import Path
import re


def read_rule(path):
    relative = path.removeprefix("./")
    parts = relative.split("/")
    if (
        not re.fullmatch(r"[A-Za-z0-9_. /-]+(?:/\*\*)?", relative)
        or any(part in {"", ".", ".."} for part in parts)
        or parts[0] == "**"
    ):
        raise ValueError("Use a relative file path or a named directory ending in /**.")
    return f"Read(./{relative})"


def propose(settings, paths):
    if not isinstance(settings, dict):
        raise ValueError("Settings must be a JSON object.")
    permissions = settings.get("permissions", {})
    if not isinstance(permissions, dict):
        raise ValueError("permissions must be an object.")
    deny = permissions.get("deny", [])
    if not isinstance(deny, list) or any(not isinstance(rule, str) for rule in deny):
        raise ValueError("permissions.deny must be an array of strings.")
    requested = list(dict.fromkeys(map(read_rule, paths)))
    return {
        "setting": "permissions.deny",
        "already_present": [rule for rule in requested if rule in deny],
        "add": [rule for rule in requested if rule not in deny],
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("settings", type=Path)
    parser.add_argument("paths", nargs="+")
    args = parser.parse_args()
    try:
        settings = json.loads(args.settings.read_text(encoding="utf-8"))
        result = propose(settings, args.paths)
    except json.JSONDecodeError:
        parser.error("Settings must be valid JSON.")
    except (OSError, UnicodeError):
        parser.error("The supplied settings file could not be read as UTF-8.")
    except ValueError as error:
        parser.error(str(error))
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
