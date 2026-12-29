#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PORT="${PORT:-5173}"
URL="http://localhost:$PORT/"
RUN_DIR="$ROOT/node_modules/.cache/system"
PID_FILE="$RUN_DIR/vite.pid"
LOG_FILE="$RUN_DIR/vite.log"

usage() {
  cat <<'USAGE'
Usage: scripts/system.sh <command>

  --start     Start the front end in the background and open it in the browser
  --stop      Stop it
  --restart   Stop, then start
  --status    Show whether it is running
  --help      Show this help

  PORT=<n> changes the port (default 5173). Use the same value for every command.
USAGE
}

# True only for the server this script started, so a reused PID is never signalled
running() {
  [[ -f "$PID_FILE" ]] || return 1
  local pid
  pid="$(<"$PID_FILE")"
  [[ "$(readlink "/proc/$pid/cwd" 2>/dev/null)" == "$ROOT" ]] &&
    tr '\0' ' ' <"/proc/$pid/cmdline" 2>/dev/null | grep -q vite
}

open_browser() {
  if command -v wslview >/dev/null; then
    wslview "$URL"
  elif command -v explorer.exe >/dev/null; then
    explorer.exe "$URL" || true # explorer.exe exits 1 even when it works
  elif command -v xdg-open >/dev/null; then
    xdg-open "$URL" >/dev/null 2>&1
  else
    echo "Open $URL in your browser"
  fi
}

start() {
  if running; then
    echo "Already running at $URL"
    open_browser
    return
  fi
  cd "$ROOT"
  [[ -x node_modules/.bin/vite ]] || npm ci
  mkdir -p "$RUN_DIR"
  nohup node_modules/.bin/vite --port "$PORT" --strictPort >"$LOG_FILE" 2>&1 &
  echo $! >"$PID_FILE"
  for _ in {1..60}; do
    if ! running; then break; fi
    if grep -q "ready in" "$LOG_FILE"; then
      echo "Running at $URL (log: $LOG_FILE)"
      open_browser
      return
    fi
    sleep 0.5
  done
  echo "Failed to start:" >&2
  cat "$LOG_FILE" >&2
  stop >/dev/null
  exit 1
}

stop() {
  if running; then
    local pid
    pid="$(<"$PID_FILE")"
    kill "$pid"
    for _ in {1..20}; do
      running || break
      sleep 0.25
    done
    echo "Stopped"
  else
    echo "Not running"
  fi
  rm -f "$PID_FILE"
}

status() {
  if running; then
    echo "Running at $URL (PID $(<"$PID_FILE"))"
  else
    echo "Not running"
  fi
}

case "${1:-}" in
  --start) start ;;
  --stop) stop ;;
  --restart) stop; start ;;
  --status) status ;;
  --help | -h) usage ;;
  *) usage >&2; exit 2 ;;
esac
