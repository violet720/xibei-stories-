#!/usr/bin/env python3
"""Convert verified NLSC township boundaries to Xibei Stories GeoJSON.

Requires: pip install -r requirements-gis.txt
Usage:
  python scripts/prepare-gis-boundaries.py /path/to/NLSC_boundaries.zip
  python scripts/prepare-gis-boundaries.py /path/to/township.shp --output data/gis/district-boundaries.geojson

Never use Three.js scenePosition as a geographic coordinate.
"""
import argparse
import hashlib
import json
import sys
import tempfile
import zipfile
from datetime import date
from pathlib import Path

import geopandas as gpd

ROOT = Path(__file__).resolve().parents[1]
EXPECTED = {d["name"]: d["id"] for d in json.loads((ROOT / "data/districts.json").read_text(encoding="utf-8"))}
OFFICIAL_SOURCE = "https://maps.nlsc.gov.tw/pro/download.jsp"
DATASET = "https://data.gov.tw/dataset/7441"


def find_column(columns, aliases):
    norm = {str(c).upper().replace("_", "").replace(" ", ""): c for c in columns}
    for alias in aliases:
        if alias in norm:
            return norm[alias]
    raise ValueError("No matching column. Expected one of " + ", ".join(aliases)
                     + "; available columns: " + ", ".join(map(str, columns)))


def locate_shp(path, tmpdir):
    if path.suffix.lower() != ".zip":
        return path
    with zipfile.ZipFile(path) as archive:
        for entry in archive.infolist():
            target = (tmpdir / entry.filename).resolve()
            if not target.is_relative_to(tmpdir.resolve()):
                raise ValueError("Unsafe ZIP path: " + entry.filename)
        archive.extractall(tmpdir)
    shapes = list(tmpdir.rglob("*.shp"))
    if len(shapes) != 1:
        raise ValueError("Expected exactly one SHP inside ZIP; found " + str(len(shapes)))
    return shapes[0]


def convert(source, output, provenance):
    with tempfile.TemporaryDirectory() as directory:
        shp = locate_shp(source, Path(directory))
        try:
            data = gpd.read_file(shp)
        except Exception as error:
            raise ValueError("Cannot read boundary data: " + str(error)) from error
        if data.crs is None:
            raise ValueError("Source has no CRS; do not assign WGS84/TWD97 without verification.")
        # Government source publishes geographic TWD97 (EPSG:3824). Verify it
        # rather than silently relabeling coordinate values.
        if data.crs.to_epsg() != 3824:
            raise ValueError(f"Unexpected source CRS: {data.crs}. Expected verified EPSG:3824.")

        town_col = find_column(data.columns, ["TOWNNAME", "TOWN", "鄉鎮市區"])
        county_col = find_column(data.columns, ["COUNTYNAME", "COUNTY", "縣市名稱"])
        city = data[data[county_col].astype(str).str.strip().isin(["臺南市", "台南市"])].copy()
        city[town_col] = city[town_col].astype(str).str.strip().str.removesuffix("區")
        selected = city[city[town_col].isin(EXPECTED)].copy()
        counts = selected[town_col].value_counts().to_dict()
        if set(counts) != set(EXPECTED) or any(v != 1 for v in counts.values()):
            raise ValueError(f"Expected one boundary for each of {len(EXPECTED)} districts. Counts: {counts}")
        if selected.geometry.isna().any() or selected.geometry.is_empty.any():
            raise ValueError("Null or empty geometry in selected districts")
        if not selected.geometry.is_valid.all():
            raise ValueError("Invalid boundary geometry; repair and verify against official source")
        if not selected.geom_type.isin(["Polygon", "MultiPolygon"]).all():
            raise ValueError("Expected Polygon or MultiPolygon geometry")

        selected = selected.to_crs(epsg=4326)
        selected = selected.assign(
            districtId=selected[town_col].map(EXPECTED),
            name=selected[town_col],
        )[["districtId", "name", "geometry"]].sort_values("districtId")
        for geometry in selected.geometry:
            left, bottom, right, top = geometry.bounds
            if not (119 <= left <= right <= 122 and 22 <= bottom <= top <= 25):
                raise ValueError("Boundary outside expected Taiwan geographic envelope")
        result = json.loads(selected.to_json(drop_id=True))
        if len(result["features"]) != len(EXPECTED):
            raise ValueError("Wrong GeoJSON feature count")
        output.parent.mkdir(parents=True, exist_ok=True)
        # Record provenance separately so nonstandard GeoJSON metadata isn't needed.
        digest = hashlib.sha256(source.read_bytes()).hexdigest()
        metadata = {
            "provider": "內政部國土測繪中心（NLSC）",
            "dataset": DATASET,
            "download_page": OFFICIAL_SOURCE,
            "original_filename": source.name,
            "original_file_sha256": digest,
            "download_date": None,
            "source_release_date": None,
            "conversion_date": date.today().isoformat(),
            "source_crs": "EPSG:3824 (TWD97 geographic)",
            "output_crs": "EPSG:4326 (WGS84 longitude/latitude)",
            "license": "政府資料開放授權條款第1版（請依下載時官方授權再確認）",
            "limitations": "Boundary data are administrative reference information, not a navigational survey.",
        }
        output.write_text(json.dumps(result, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
        provenance.write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        return len(result["features"]), digest


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Verified NLSC EPSG:3824 SHP or ZIP")
    parser.add_argument("--output", type=Path, default=ROOT / "data/gis/district-boundaries.geojson")
    parser.add_argument("--provenance", type=Path, default=ROOT / "data/gis/provenance.json")
    args = parser.parse_args()
    if not args.source.is_file():
        parser.error("Source does not exist: " + str(args.source))
    try:
        n, digest = convert(args.source, args.output, args.provenance)
    except (ValueError, OSError, zipfile.BadZipFile) as e:
        print("GIS conversion failed: " + str(e), file=sys.stderr)
        return 1
    print(f"PASS: {n} administrative boundaries converted to WGS84 GeoJSON")
    print("Original file SHA-256:", digest)
    print("Output:", args.output)
    print("Provenance:", args.provenance)
    print("NEXT: verify downloaded date/release date in provenance, compare with source,")
    print("      and run node scripts/validate-gis.mjs data/gis/district-boundaries.geojson")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
