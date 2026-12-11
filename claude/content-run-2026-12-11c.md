# Content run, part 3: 2026-12-11

Continues `claude/content-run-2026-12-11b.md` (on branch `claude/practical-hamilton-d72nwi`). Same kit, with the scratchpad path, branch prefix and session link changed for this session.

## Setup
- **No CLAUDE.md** on `main`. The rules come from the README and the part 2 log and kit.
- **Branches:** one per PR, named `claude/serene-hawking-7d38lm-<topic>` and cut from `main`. This log and the kit copy are on `claude/serene-hawking-7d38lm`.
- **Merging:** every PR is left **open for Herb**. Nothing is merged. All 15 earlier PRs (#1–#15) are still open.
- **Baseline (main @ 0b4f518):** lint 97, build passes.
- **Network (rechecked today):** huggingface.co, raw.githubusercontent.com, api.github.com and platform.claude.com work. arxiv.org, nist.gov, modelcontextprotocol.io, sbert.net, datatracker.ietf.org and rfc-editor.org are blocked. So the MCP authorization article describes the OAuth RFCs only as far as the MCP spec itself does, and the governance frameworks stay skipped.
- **Process per article:** unchanged. A writer helper writes, a separate checker helper re-fetches every source, then I do the final pass and run `ship.sh` (lint must stay at 97, build, PR).

## Log
