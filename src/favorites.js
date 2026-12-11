/* Favorites data store. UI rendering stays in index.html. */
(function (global) {
  'use strict';
  var STORAGE_KEY = 'xibei-stories:favorites:v1';

  function createStore(validIds, storage) {
    var allowed = new Set(validIds);
    var favorites = [];
    var target = storage;

    try {
      if (target === undefined) target = global.localStorage;
      var stored = JSON.parse(target.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(stored)) {
        favorites = stored.filter(function (id) {
          return typeof id === 'string' && allowed.has(id);
        });
      }
    } catch (error) {
      favorites = [];
    }

    function has(id) {
      return favorites.indexOf(id) !== -1;
    }

    function toggle(id) {
      if (!allowed.has(id)) return false;
      favorites = has(id)
        ? favorites.filter(function (item) { return item !== id; })
        : favorites.concat([id]);
      try {
        target.setItem(STORAGE_KEY, JSON.stringify(favorites));
      } catch (error) {
        /* Storage may be unavailable; retain favorites for this session. */
      }
      return true;
    }

    return {
      has: has,
      toggle: toggle,
      count: function () { return favorites.length; }
    };
  }

  global.XibeiFavorites = { createStore: createStore };
})(window);
