/* Vue 3 standalone exploration panel. Does not modify the Three.js island application. */
(function () {
  'use strict';
  var root = document.getElementById('explore-app');
  if (!root) return;
  if (!window.Vue || !window.Vue.createApp) {
    root.removeAttribute('v-cloak');
    root.textContent = 'Vue 3 無法載入；請確認網路是否允許連線至 jsDelivr，或返回原本的 3D 小島。';
    return;
  }
  var createApp = window.Vue.createApp;
  createApp({
    data: function () {
      return { districts: [], attractions: [], loading: true, error: '', query: '', districtId: '', category: '' };
    },
    computed: {
      categories: function () {
        return Array.from(new Set(this.attractions.map(function (a) { return a.category; }).filter(Boolean))).sort();
      },
      districtCounts: function () {
        var items = this.attractions;
        return this.districts.map(function (d) {
          return { id: d.id, name: d.name, count: items.filter(function (a) { return a.districtId === d.id; }).length };
        });
      },
      maxCount: function () { return Math.max(1, ...this.districtCounts.map(function (d) { return d.count; })); },
      visibleAttractions: function () {
        var q = this.query.toLocaleLowerCase('zh-Hant');
        var district = this.districtId, category = this.category;
        return this.attractions.filter(function (a) {
          return (!district || a.districtId === district) &&
            (!category || a.category === category) &&
            (!q || [a.name, a.summary, a.category].some(function (field) {
              return String(field || '').toLocaleLowerCase('zh-Hant').includes(q);
            }));
        });
      }
    },
    methods: {
      districtName: function (id) {
        var d = this.districts.find(function (item) { return item.id === id; });
        return d ? d.name : '未對應行政區';
      },
      clearFilters: function () { this.query = ''; this.districtId = ''; this.category = ''; }
    },
    mounted: async function () {
      try {
        var responses = await Promise.all([
          fetch('./data/districts.json'),
          fetch('./data/attractions.json')
        ]);
        if (responses.some(function (r) { return !r.ok; })) throw new Error('HTTP request failed');
        var records = await Promise.all(responses.map(function (r) { return r.json(); }));
        if (!Array.isArray(records[0]) || !Array.isArray(records[1])) throw new Error('Unexpected data format');
        var ids = new Set(records[0].map(function (d) { return d.id; }));
        if (ids.size !== records[0].length || records[1].some(function (a) { return !ids.has(a.districtId); })) {
          throw new Error('Invalid district references');
        }
        this.districts = records[0]; this.attractions = records[1];
      } catch (error) {
        console.error('[Xibei Vue Explorer]', error);
        this.error = '資料讀取失敗，請重新整理頁面；若問題持續，請返回主網站。';
      } finally {
        this.loading = false;
      }
    }
  }).mount(root);
})();
