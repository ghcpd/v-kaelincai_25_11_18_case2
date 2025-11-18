#!/usr/bin/env bash
set -euo pipefail
PROJECT_ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_ROOT"
./setup.sh
LOG_SERVER="$PROJECT_ROOT/logs/server_pre.log"
SERVER_CMD_LOG_OUTPUT="$LOG_SERVER"
nohup python -m http.server 3000 > "$SERVER_CMD_LOG_OUTPUT" 2>&1 &
SERVER_PID=$!
sleep 3
HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:3000)
if [ "$HTTP_STATUS" != "200" ]; then
  echo "Viewer did not return HTTP 200 (got $HTTP_STATUS)" >&2
  kill "$SERVER_PID"
  exit 1
fi
npm test
kill "$SERVER_PID"
