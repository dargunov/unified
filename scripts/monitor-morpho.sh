#!/usr/bin/env bash
set -euo pipefail

URL="${1:-http://localhost:3000/api/morpho/position}"
COUNT="${2:-20}"

ok=0
fail=0

echo "Monitoring $URL for $COUNT calls..."

for ((i=1; i<=COUNT; i++)); do
  if payload="$(curl -sS "$URL")"; then
    if python3 - "$payload" <<'PY'
import json, sys
data = json.loads(sys.argv[1])
if isinstance(data, dict) and data.get("error"):
    raise SystemExit(1)
PY
    then
      ok=$((ok+1))
      user="$(python3 - "$payload" <<'PY'
import json, sys
d = json.loads(sys.argv[1])
print(d.get("discoveredUser",""))
PY
)"
      borrow="$(python3 - "$payload" <<'PY'
import json, sys
d = json.loads(sys.argv[1])
print((d.get("position") or {}).get("borrowAssetsFormatted",""))
PY
)"
      coll="$(python3 - "$payload" <<'PY'
import json, sys
d = json.loads(sys.argv[1])
cu = d.get("collateralUnderlying") or {}
print(f'{cu.get("amountFormatted","")} {cu.get("symbol","")}'.strip())
PY
)"
      echo "[$i] OK user=$user borrow=$borrow collateral=$coll"
    else
      fail=$((fail+1))
      echo "[$i] API error payload: $payload"
    fi
  else
    fail=$((fail+1))
    echo "[$i] Transport error"
  fi
  sleep 1
done

echo "Summary: ok=$ok fail=$fail"
