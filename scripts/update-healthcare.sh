#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
python3 scripts/fetch-healthcare.py
python3 scripts/validate-healthcare.py
# Coordinate analysis is opt-in until a verified point source is available.
if [[ -n "${HEALTHCARE_POINTS_CSV:-}" ]]; then
  python3 scripts/validate-healthcare.py --points "$HEALTHCARE_POINTS_CSV"
fi
