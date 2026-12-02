#!/usr/bin/env bash
# Oblyx API with curl. Set OBLYX_API_KEY first:  export OBLYX_API_KEY=oblyx_...
set -euo pipefail
BASE="${OBLYX_BASE_URL:-https://oblyx.app}"
AUTH="Authorization: Bearer $OBLYX_API_KEY"

echo "## Balance"
curl -s "$BASE/v1/balance" -H "$AUTH"; echo

echo "## Models (first 5 ids)"
curl -s "$BASE/v1/models" | grep -o '"id":"[^"]*"' | head -5

echo "## Chat"
curl -s "$BASE/v1/chat/completions" -H "$AUTH" -H "Content-Type: application/json" -d '{
  "model": "anthropic/claude-haiku-5.5",
  "messages": [{"role": "user", "content": "Say hi in five languages."}]
}'; echo

echo "## Streaming (server-sent events)"
curl -sN "$BASE/v1/chat/completions" -H "$AUTH" -H "Content-Type: application/json" -d '{
  "model": "google/gemini-3.8-flash",
  "stream": true,
  "messages": [{"role": "user", "content": "Count to five."}]
}'; echo

echo "## MCP: call a tool directly"
curl -s "$BASE/mcp" -H "$AUTH" -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"oblyx_balance","arguments":{}}}'; echo
