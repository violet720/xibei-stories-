/* GIS pilot: requires verified /data/gis/district-boundaries.geojson.
   Never replace absent boundaries with invented shapes. */
(async function () {
  'use strict';
  var status = document.getElementById('gis-status');
  var list = document.getElementById('gis-legend');
  if (!status || !list) return;
  if (!window.L) {
    status.className = 'error';
    status.textContent = '地圖套件載入失敗，請確認連線並重新整理。';
    return;
  }
  var map = L.map('gis-map', { scrollWheelZoom: false }).setView([23.23, 120.33], 10);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors', maxZoom: 18
  }).addTo(map);

  try {
    var results = await Promise.all([
      fetch('./data/gis/district-boundaries.geojson', { cache: 'no-store' }),
      fetch('./data/districts.json')
    ]);
    if (!results[0].ok) {
      status.className = 'error';
      status.textContent = '尚未匯入官方行政區界線資料。目前顯示底圖，沒有假造的 GIS 邊界。請先以 Python 轉檔並驗證 data/gis/district-boundaries.geojson。';
      return;
    }
    if (!results[1].ok) throw new Error('行政區對照資料無法讀取');
    var data = await results[0].json();
    var districts = await results[1].json();
    var expected = new Map(districts.map(function (d) { return [d.id, d.name]; }));
    if (!data || data.type !== 'FeatureCollection' || !Array.isArray(data.features) ||
        data.features.length !== expected.size) throw new Error('GeoJSON Feature 數量不符');
    var seen = new Set();
    data.features.forEach(function (f) {
      var id = f?.properties?.districtId;
      if (!expected.has(id) || seen.has(id) || expected.get(id) !== f?.properties?.name ||
          !['Polygon', 'MultiPolygon'].includes(f?.geometry?.type)) {
        throw new Error('GeoJSON 行政區名稱、ID 或 geometry 異常');
      }
      seen.add(id);
    });
    var boundary = L.geoJSON(data, {
      style: { color: '#347c63', weight: 2, fillColor: '#82ad98', fillOpacity: 0.24 },
      onEachFeature: function (f, layer) {
        var name = f.properties.name;
        layer.bindTooltip(name, { sticky: true });
        layer.bindPopup(document.createTextNode(name + '區'));
        var chip = document.createElement('span');
        chip.className = 'gis-chip';
        chip.textContent = name + '區';
        list.appendChild(chip);
      }
    }).addTo(map);
    var bounds = boundary.getBounds();
    if (!bounds.isValid()) throw new Error('無有效地理範圍');
    map.fitBounds(bounds.pad(0.06));
    status.className = '';
    status.textContent = '已載入 ' + seen.size + ' 個行政區的 GeoJSON 界線（仍須對照圖資版本與來源記錄）。';
  } catch (error) {
    console.error('[Xibei GIS]', error);
    status.className = 'error';
    status.textContent = 'GIS 資料檢查失敗，無法展示行政區界線；請確認轉檔結果與來源。';
  }
})();
