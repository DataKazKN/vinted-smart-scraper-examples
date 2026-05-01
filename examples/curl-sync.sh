#!/usr/bin/env bash
# Vinted Smart Scraper — synchronous curl call, no SDK.
#
# Use case: cron jobs, CI pipelines, quick shell experiments.
#
# Usage:
#   export APIFY_TOKEN="<your-token>"
#   ./examples/curl-sync.sh "nike air max 90"
#
# Output: prints first item as pretty JSON, plus a count of total items returned.

set -euo pipefail

if [[ -z "${APIFY_TOKEN:-}" ]]; then
  echo "Set APIFY_TOKEN env var first" >&2
  exit 1
fi

QUERY="${1:-nike air max 90}"
COUNTRIES='["fr","es","it"]'
MAX_RESULTS=50

echo "Searching Vinted for: $QUERY"
echo "Countries: $COUNTRIES"
echo "Max results: $MAX_RESULTS"
echo

# run-sync-get-dataset-items: returns the full dataset when the actor finishes.
# Median runtime ~6s for 50 results across 3 countries.
RESPONSE=$(curl -s -X POST \
  "https://api.apify.com/v2/acts/kazkn~vinted-smart-scraper/run-sync-get-dataset-items?token=${APIFY_TOKEN}" \
  -H "Content-Type: application/json" \
  -d "{
    \"searchText\": \"${QUERY}\",
    \"countries\": ${COUNTRIES},
    \"maxResults\": ${MAX_RESULTS},
    \"crossCountry\": true,
    \"currency\": \"EUR\"
  }")

# Sanity check
if ! echo "$RESPONSE" | jq empty 2>/dev/null; then
  echo "Bad response (not JSON):" >&2
  echo "$RESPONSE" | head -c 500 >&2
  exit 1
fi

COUNT=$(echo "$RESPONSE" | jq 'length')
echo "Got $COUNT items."
echo

if [[ "$COUNT" -gt 0 ]]; then
  echo "First item:"
  echo "$RESPONSE" | jq '.[0]'
fi

# Save the full dataset for downstream processing
OUT="vinted-results-$(date +%s).json"
echo "$RESPONSE" > "$OUT"
echo
echo "Full dataset saved to $OUT"
