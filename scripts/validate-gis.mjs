import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const districts = JSON.parse(readFileSync(resolve(root, 'data/districts.json'), 'utf8'));
const expected = new Map(districts.map(({ id, name }) => [id, name]));

function validCoordinate(point) {
  return Array.isArray(point) && point.length >= 2 &&
    Number.isFinite(point[0]) && Number.isFinite(point[1]) &&
    point[0] >= -180 && point[0] <= 180 &&
    point[1] >= -90 && point[1] <= 90;
}

function validateRing(ring) {
  return Array.isArray(ring) && ring.length >= 4 &&
    ring.every(validCoordinate) &&
    ring[0][0] === ring[ring.length - 1][0] &&
    ring[0][1] === ring[ring.length - 1][1];
}

function validatePolygon(polygon) {
  return Array.isArray(polygon) && polygon.length > 0 &&
    polygon.every(validateRing);
}

export function validateDistrictGeoJSON(geojson) {
  const errors = [];
  if (!geojson || geojson.type !== 'FeatureCollection' || !Array.isArray(geojson.features)) {
    return ['Expected a GeoJSON FeatureCollection'];
  }
  if (geojson.crs) errors.push('GeoJSON RFC 7946 should use WGS84 and omit the legacy crs member');
  const seen = new Set();
  for (const [index, feature] of geojson.features.entries()) {
    const label = 'Feature ' + index;
    const id = feature?.properties?.districtId;
    if (!expected.has(id)) {
      errors.push(label + ': unrecognized districtId ' + String(id));
      continue;
    }
    if (seen.has(id)) errors.push(label + ': duplicate districtId ' + id);
    seen.add(id);
    if (feature.properties?.name !== expected.get(id)) errors.push(label + ': name does not match data/districts.json');
    const geometry = feature.geometry;
    if (!geometry || !['Polygon', 'MultiPolygon'].includes(geometry.type)) {
      errors.push(label + ': geometry must be Polygon or MultiPolygon');
      continue;
    }
    const valid = geometry.type === 'Polygon'
      ? validatePolygon(geometry.coordinates)
      : Array.isArray(geometry.coordinates) && geometry.coordinates.length > 0 &&
        geometry.coordinates.every(validatePolygon);
    if (!valid) errors.push(label + ': invalid polygon rings or coordinates');
  }
  for (const id of expected.keys()) if (!seen.has(id)) errors.push('Missing district: ' + id);
  if (geojson.features.length !== expected.size) errors.push('Expected ' + expected.size + ' district features');
  return errors;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const path = process.argv[2];
  if (!path) {
    console.error('Usage: node scripts/validate-gis.mjs path/to/district-boundaries.geojson');
    process.exitCode = 2;
  } else {
    try {
      const geojson = JSON.parse(readFileSync(resolve(path), 'utf8'));
      const errors = validateDistrictGeoJSON(geojson);
      if (errors.length) {
        errors.forEach(error => console.error('FAIL ' + error));
        process.exitCode = 1;
      } else {
        console.log('PASS '+expected.size+' district features with matching IDs, names and valid coordinate rings');
        console.log('NOTE: source authenticity, geographic accuracy and CRS transformation require independent verification.');
      }
    } catch (error) {
      console.error('FAIL ' + error.message);
      process.exitCode = 1;
    }
  }
}
