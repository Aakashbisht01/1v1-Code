#!/usr/bin/env bash
# =============================================================================
#  pnpm go — the whole thing, one command.
#
#  Stage 0 is the deployment (§12), not a rehearsal, so the command that starts
#  it should be the command you can run in front of people. It was two:
#  `pnpm stack` in one terminal and `pnpm tunnel` in another, with the second
#  failing confusingly if you forgot the first.
#
#  This does not reimplement either. It runs `up.sh up` and then `tunnel.sh`,
#  because both already know things worth keeping — up.sh detects stale code by
#  mtime and refuses to start a second copy, and tunnel.sh owns the production
#  build, the build-ID identity check and the pre-flight that walks a real
#  visitor's path before printing a URL.
#
#  WHAT IT ADDS is the seam between them: one place that says which step failed
#  and what to do about it. A stack that half-starts and then reports a tunnel
#  error is the confusing version of the same failure.
# =============================================================================
set -uo pipefail
cd "$(dirname "$0")/.."
export PATH="$HOME/.local/bin:$PATH"

RESET=$'\e[0m'; DIM=$'\e[2m'; RED=$'\e[31m'; BOLD=$'\e[1m'
die() {
  printf '\n  %s✗ %s%s\n' "$RED" "$1" "$RESET"
  [ $# -gt 1 ] && printf '  %s%s%s\n' "$DIM" "$2" "$RESET"
  printf '\n'
  exit 1
}

printf '\n%s1v1.code — starting everything%s\n' "$BOLD" "$RESET"

# --- 1. dependencies we cannot start ourselves -------------------------------
# Postgres and Redis are containers managed outside this script. Checking them
# HERE means the failure names the missing dependency, instead of surfacing
# three steps later as a 500 from a route that touches the database.
command -v docker >/dev/null || die "docker is not on PATH" "The judge runs one container per submission; nothing works without it."
docker info >/dev/null 2>&1 || die "the docker daemon is not responding" "Start Docker Desktop, or: sudo service docker start"

for tool in caddy cloudflared; do
  command -v "$tool" >/dev/null || die "$tool is not on PATH" "Stage 0 needs both. See README.md."
done

# --- 2. the stack ------------------------------------------------------------
bash scripts/up.sh up || die "the stack did not come up" "Logs are in var/log/. Try: pnpm stack:status"

# --- 3. the tunnel, the pre-flight and the URL -------------------------------
# tunnel.sh blocks until Ctrl-C and traps its own teardown, so this is the last
# thing that runs and it deliberately runs in the FOREGROUND — the URL it prints
# is the whole point of the command.
exec bash scripts/tunnel.sh
