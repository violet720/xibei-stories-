/* Geographic calculations and a reproducible site-catalog summary.
   Approximate spherical areas from simplified GeoJSON, NOT cadastral areas. */
(function (global) {
  'use strict';
  var EARTH_RADIUS_KM = 6371.0088;
  var RADIANS = Math.PI / 180;

  function ringArea(ring) {
    if (!Array.isArray(ring) || ring.length < 4) throw new Error('Invalid geographic ring');
    var sum = 0;
    for (var i = 0; i < ring.length - 1; i++) {
      var a = ring[i], b = ring[i + 1];
      if (![a[0], a[1], b[0], b[1]].every(Number.isFinite)) throw new Error('Non-numeric coordinates');
      var longitudeDelta = (b[0] - a[0]) * RADIANS;
      // Normalize across antimeridian where applicable; 12 districts don't cross it.
      if (longitudeDelta > Math.PI) longitudeDelta -= 2 * Math.PI;
      if (longitudeDelta < -Math.PI) longitudeDelta += 2 * Math.PI;
      sum += longitudeDelta * (2 + Math.sin(a[1] * RADIANS) + Math.sin(b[1] * RADIANS));
    }
    return Math.abs(sum * EARTH_RADIUS_KM * EARTH_RADIUS_KM / 2);
  }

  function polygonArea(rings) {
    if (!Array.isArray(rings) || !rings.length) throw new Error('Invalid polygon');
    return Math.max(0, ringArea(rings[0]) - rings.slice(1).reduce(function (sum, ring) {
      return sum + ringArea(ring);
    }, 0));
  }

  function featureArea(feature) {
    var geometry = feature.geometry;
    if (!geometry) throw new Error('Missing geometry');
    if (geometry.type === 'Polygon') return polygonArea(geometry.coordinates);
    if (geometry.type === 'MultiPolygon') {
      return geometry.coordinates.reduce(function (sum, rings) { return sum + polygonArea(rings); }, 0);
    }
    throw new Error('Unsupported geometry');
  }

  function summarize(features, attractions) {
    var count = new Map();
    attractions.forEach(function (item) {
      count.set(item.districtId, (count.get(item.districtId) || 0) + 1);
    });
    return features.map(function (f) {
      var area = featureArea(f);
      if (!Number.isFinite(area) || area <= 0) throw new Error('Invalid district area');
      var collected = count.get(f.properties.districtId) || 0;
      return {
        id: f.properties.districtId, name: f.properties.name,
        count: collected, areaKm2: area, density: collected / area * 100
      };
    });
  }

  var api = { featureArea: featureArea, summarize: summarize };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.XibeiGISStats = api;
})(typeof window !== 'undefined' ? window : globalThis);
