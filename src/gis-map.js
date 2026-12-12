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
  // Default view focuses the northwest part of the cultural exploration area.
  // These are map camera centers only, never fabricated administrative boundaries.
  var northwestView = { center: [23.29, 120.17], zoom: 11 };
  var fullView = { center: [23.29, 120.29], zoom: 10 };
  var northwestDistrictIds = new Set(['bm', 'jj', 'xj', 'ys']);
  var selectedView = 'northwest';
  var allBounds = null;
  var northwestBounds = null;
  var map = L.map('gis-map', { scrollWheelZoom: false }).setView(northwestView.center, northwestView.zoom);
  var northwestButton = document.getElementById('gis-view-northwest');
  var allButton = document.getElementById('gis-view-all');

  function showView(view) {
    selectedView = view;
    northwestButton.setAttribute('aria-pressed', String(view === 'northwest'));
    allButton.setAttribute('aria-pressed', String(view === 'all'));
    var bounds = view === 'northwest' ? northwestBounds : allBounds;
    if (bounds && bounds.isValid()) {
      map.fitBounds(bounds.pad(0.12), { maxZoom: 12, animate: true });
    } else {
      var target = view === 'northwest' ? northwestView : fullView;
      map.setView(target.center, target.zoom, { animate: true });
    }
  }
  northwestButton.addEventListener('click', function () { showView('northwest'); });
  allButton.addEventListener('click', function () { showView('all'); });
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
    allBounds = bounds;
    var northwestFeatures = data.features.filter(function (f) {
      return northwestDistrictIds.has(f.properties.districtId);
    });
    if (northwestFeatures.length === northwestDistrictIds.size) {
      northwestBounds = L.geoJSON({ type: 'FeatureCollection', features: northwestFeatures }).getBounds();
    }
    showView(selectedView);
    status.className = '';
    status.textContent = '已載入 ' + seen.size + ' 個行政區界線。來源：國土測繪中心 2025 年圖資之第三方簡化轉製版；僅供地方探索，不可作測量界址。';
  } catch (error) {
    console.error('[Xibei GIS]', error);
    status.className = 'error';
    status.textContent = 'GIS 資料檢查失敗，無法展示行政區界線；請確認轉檔結果與來源。';
  }
})();
