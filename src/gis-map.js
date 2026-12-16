/* GIS pilot: requires verified /data/gis/district-boundaries.geojson.
   Never replace absent boundaries with invented shapes. */
(async function () {
  'use strict';
  var status = document.getElementById('gis-status');
  var list = document.getElementById('gis-legend');
  var metricSelect = document.getElementById('gis-metric');
  var summaryEl = document.getElementById('gis-summary');
  var colorScaleEl = document.getElementById('gis-color-scale');
  var statsBody = document.getElementById('gis-stats-body');
  if (!status || !list) return;
  if (!window.L || !window.XibeiGISStats) {
    status.className = 'error';
    status.textContent = '地圖或統計套件載入失敗，請確認連線並重新整理。';
    return;
  }
  // Default view focuses the northwest part of the cultural exploration area.
  // These are map camera centers only, never fabricated administrative boundaries.
  var northwestView = { center: [23.29, 120.17], zoom: 11 };
  var fullView = { center: [23.29, 120.29], zoom: 10 };
  var northwestDistrictIds = new Set(['bm', 'jj', 'xj', 'ys', 'qg', 'jl', 'xg']);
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
      fetch('./data/districts.json'),
      fetch('./data/attractions.json')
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
    if (!results[2].ok) throw new Error('探索項目資料無法讀取');
    var attractions = await results[2].json();
    if (!Array.isArray(attractions) || attractions.some(function (a) { return !expected.has(a.districtId); })) throw new Error('探索項目行政區對應錯誤');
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
    // Sunset over Xibei: warm palette ordered low-to-high, with yellow highlighting higher values.
    var colors = ['#B84A62', '#E76F51', '#F29F67', '#F7C873', '#FFE16B'];
    var stats = window.XibeiGISStats.summarize(data.features, attractions);
    var byId = new Map(stats.map(function (row) { return [row.id, row]; }));
    var chosenMetric = 'count';
    var boundary;

    function valuesForMetric(metric) {
      return stats.map(function (row) { return metric === 'density' ? row.density : row.count; });
    }
    function paletteIndex(value, minValue, maxValue) {
      // Normalize to observed minimum and maximum, so the lowest district
      // is berry red and the highest is bright sunset yellow.
      if (maxValue <= minValue) return 0;
      var normalized = (value - minValue) / (maxValue - minValue);
      return Math.max(0, Math.min(colors.length - 1, Math.floor(normalized * (colors.length - 1) + 1e-9)));
    }
    function valueText(row, metric) {
      return metric === 'density' ? row.density.toFixed(1) + ' 筆／100 km²' : row.count + ' 筆';
    }
    function renderStatistics() {
      chosenMetric = metricSelect.value === 'density' ? 'density' : 'count';
      var values = valuesForMetric(chosenMetric);
      var min = Math.min(...values);
      var max = Math.max(...values);
      boundary.setStyle(function (feature) {
        var row = byId.get(feature.properties.districtId);
        return {
          color: '#704B43', weight: 1.8, fillColor: colors[paletteIndex(chosenMetric === 'density' ? row.density : row.count, min, max)],
          fillOpacity: 0.86
        };
      });
      var totalCount = stats.reduce(function (sum, row) { return sum + row.count; }, 0);
      var totalArea = stats.reduce(function (sum, row) { return sum + row.areaKm2; }, 0);
      summaryEl.replaceChildren();
      [
        stats.length + ' 個行政區', totalCount + ' 筆本站收錄資料',
        '簡化圖資估算面積 ' + totalArea.toFixed(1) + ' km²'
      ].forEach(function (label) {
        var item = document.createElement('span'); item.textContent = label;
        summaryEl.appendChild(item);
      });
      colorScaleEl.replaceChildren();
      // Show only color classes actually used; no misleading empty legend ranges.
      var grouped = new Map();
      stats.forEach(function (row) {
        var n = chosenMetric === 'density' ? row.density : row.count;
        var index = paletteIndex(n, min, max);
        if (!grouped.has(index)) grouped.set(index, []);
        grouped.get(index).push(n);
      });
      Array.from(grouped.keys()).sort(function (a, b) { return a - b; }).forEach(function (i) {
        var item = document.createElement('span'); item.className = 'gis-scale-item';
        var swatch = document.createElement('span'); swatch.className = 'gis-swatch';
        swatch.style.background = colors[i]; swatch.setAttribute('aria-hidden', 'true');
        var value = document.createElement('span');
        var observed = grouped.get(i);
        var low = Math.min(...observed);
        var high = Math.max(...observed);
        var formatter = chosenMetric === 'density'
          ? function (n) { return n.toFixed(1); } : function (n) { return String(n); };
        value.textContent = formatter(low) + (high > low ? '–' + formatter(high) : '') +
          (chosenMetric === 'density' ? ' 筆／100 km²' : ' 筆');
        item.append(swatch, value); colorScaleEl.appendChild(item);
      });
      statsBody.replaceChildren();
      stats.slice().sort(function (a, b) { return (chosenMetric === 'density' ? b.density-a.density : b.count-a.count) || a.name.localeCompare(b.name, 'zh-Hant'); })
        .forEach(function (row) {
          var tr = document.createElement('tr');
          [row.name, String(row.count), row.areaKm2.toFixed(1), row.density.toFixed(1)].forEach(function (v) {
            var cell = document.createElement('td'); cell.textContent = v; tr.appendChild(cell);
          });
          statsBody.appendChild(tr);
        });
      boundary.eachLayer(function (layer) {
        var row = byId.get(layer.feature.properties.districtId);
        layer.unbindPopup();
        var popup = document.createElement('div');
        var title = document.createElement('strong'); title.textContent = row.name + '區';
        var detail = document.createElement('p'); detail.textContent =
          '本站收錄：' + row.count + ' 筆；估算面積：' + row.areaKm2.toFixed(1) +
          ' km²；每 100 km²：' + row.density.toFixed(1) + ' 筆。';
        popup.append(title, detail); layer.bindPopup(popup);
        layer.unbindTooltip(); layer.bindTooltip(row.name + '區 · ' + valueText(row, chosenMetric), { sticky: true });
      });
    }
    boundary = L.geoJSON(data, {
      style: { color: '#704B43', weight: 1.8, fillColor: colors[0], fillOpacity: 0.83 },
      onEachFeature: function (f) {
        var chip = document.createElement('span');
        chip.className = 'gis-chip'; chip.textContent = f.properties.name + '區';
        list.appendChild(chip);
      }
    }).addTo(map);
    metricSelect.addEventListener('change', renderStatistics);
    renderStatistics();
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
    status.textContent = '已載入 ' + seen.size + ' 個行政區界線及本站景點收錄統計。飽和色階代表相對收錄量或估算密度，非實際文化資源排名。';
  } catch (error) {
    console.error('[Xibei GIS]', error);
    status.className = 'error';
    status.textContent = 'GIS 資料檢查失敗，無法展示行政區界線；請確認轉檔結果與來源。';
  }
})();
