#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
python3 scripts/fetch-healthcare.py
python3 scripts/validate-healthcare.py
# Optional external CSV overrides the official landmark query.
if [[ -n "${HEALTHCARE_POINTS_CSV:-}" ]]; then
  python3 scripts/validate-healthcare.py --points "$HEALTHCARE_POINTS_CSV"
elif timeout 240 python3 scripts/geocode-healthcare.py; then
  python3 scripts/validate-healthcare.py --points data/healthcare-point-candidates.csv
else
  echo '::warning::NLSC matching unavailable; roster remains usable.'
  exit 0
fi
python3 scripts/healthcare-kde.py
