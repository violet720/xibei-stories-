
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from 'parse5';
import { Script, runInNewContext } from 'node:vm';

const html = readFileSync(
  new URL('../index.html', import.meta.url),
  'utf8'
);

test('3D island has the three named Madou storefronts', () => {
  for (const [name, kind] of [
    ['麥當勞', 'mcd'],
    ['星巴克', 'starbucks'],
    ['丹丹漢堡', 'dandan']
  ]) {
    assert.ok(html.includes(name), name + ' sign text missing');
    assert.ok(
      html.includes('madouStore(g,') &&
      html.includes("'" + kind + "');"),
      kind + ' model call missing'
    );
  }
  assert.match(html, /getStorefronts:function/);
});

test('map overlay is not restricted to selected district', () => {
  assert.match(
    html,
    /var show=viewMode==='3d'&&\(!cur\|\|cur.id==='md'\)/
  );
});

test('inline JavaScript has valid syntax', () => {
  const document = parse(html);
  const scripts = [];

  function visit(node) {
    if (node.tagName === 'script') {
      const attrs = node.attrs || [];
      const src = attrs.find(attr => attr.name === 'src');
      const type = attrs.find(attr => attr.name === 'type');

      const isJavaScript = !type ||
        ['text/javascript', 'application/javascript', 'module']
          .includes(type.value.toLowerCase().trim());

      if (!src && isJavaScript) {
        const code = (node.childNodes || [])
          .map(child => child.value || '')
          .join('');

        if (code.trim()) scripts.push(code);
      }
    }

    for (const child of node.childNodes || []) {
      visit(child);
    }
  }

  visit(document);

  assert.ok(scripts.length > 0);

  for (const code of scripts) {
    assert.doesNotThrow(() => new Script(code));
  }
});

test('favorites module toggles valid attractions and persists selection', () => {
  const source = readFileSync(new URL('../src/favorites.js', import.meta.url), 'utf8');
  const values = new Map();
  const storage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value)
  };
  const window = { localStorage: storage };
  runInNewContext(source, { window, Set, JSON });

  const favorites = window.XibeiFavorites.createStore(['a', 'b']);
  assert.equal(favorites.count(), 0);
  assert.equal(favorites.toggle('a'), true);
  assert.equal(favorites.has('a'), true);
  assert.equal(favorites.count(), 1);
  assert.equal(favorites.toggle('missing'), false);
  assert.deepEqual(JSON.parse(values.get('xibei-stories:favorites:v1')), ['a']);
  assert.equal(favorites.toggle('a'), true);
  assert.equal(favorites.has('a'), false);
  assert.equal(favorites.count(), 0);
});

test('favorites module keeps session state if localStorage write fails', () => {
  const source = readFileSync(new URL('../src/favorites.js', import.meta.url), 'utf8');
  const window = {};
  runInNewContext(source, { window, Set, JSON });
  const storage = {
    getItem: () => '[]',
    setItem: () => { throw new Error('Storage unavailable'); }
  };
  const favorites = window.XibeiFavorites.createStore(['a'], storage);
  assert.equal(favorites.toggle('a'), true);
  assert.equal(favorites.has('a'), true);
});

test('SHA-256 produces the published digest for a known input', async () => {
  const { sha256, hashProjectData, DATA_FILES } = await import('../scripts/hash-data.mjs');
  assert.equal(
    sha256(Buffer.from('abc')),
    'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
  );
  const results = hashProjectData();
  assert.equal(results.length, DATA_FILES.length);
  for (const item of results) {
    assert.match(item.sha256, /^[a-f0-9]{64}$/);
  }
});

test('SHA-256 detects a change in file content', async () => {
  const { sha256 } = await import('../scripts/hash-data.mjs');
  assert.notEqual(sha256(Buffer.from('original')), sha256(Buffer.from('modified')));
});

test('SHA-256 verification matches reviewed districts baseline', async () => {
  const { verifyManifest, compareDigest } = await import('../scripts/verify-data-integrity.mjs');
  const manifest = JSON.parse(readFileSync(new URL('../security/data-integrity.json', import.meta.url), 'utf8'));
  const results = verifyManifest(manifest);
  assert.equal(results.length, Object.keys(manifest.files).length);
  assert.equal(results[0].path, 'data/districts.json');
  assert.equal(results.every(result => result.matches), true);
  assert.equal(compareDigest(Buffer.from('changed'), results[0].expected).matches, false);
});

test('roulette exposes both sampling modes, statistics and deterministic angle mapping', () => {
  const document = parse(html);
  const ids = new Map();
  function walk(node) {
    for (const a of node.attrs || []) if (a.name === 'id') ids.set(a.value, node);
    for (const child of node.childNodes || []) walk(child);
  }
  walk(document);
  for (const id of ['roulette-mode','roulette-probability','roulette-reset','roulette-stats-list','roulette-stats-summary']) {
    assert.ok(ids.has(id), id + ' is missing');
  }
  const options = (ids.get('roulette-mode').childNodes || []).filter(n => n.tagName === 'option');
  assert.deepEqual(options.map(n => (n.attrs || []).find(a => a.name === 'value')?.value), ['replace','unique']);
  assert.match(html, /Math\.floor\(Math\.random\(\)\*DISTRICTS\.length\)/);
  assert.match(html, /remaining\.splice\(pick,1\)\[0\]/);
  assert.match(html, /\(ix\+\.5\)\*angle/);
  assert.match(html, /counts\[ix\]\+\+/);
  assert.match(html, /counts\.fill\(0\)/);
});

test('GIS GeoJSON validator checks district IDs and polygon structure', async () => {
  const { validateDistrictGeoJSON } = await import('../scripts/validate-gis.mjs');
  const districts = JSON.parse(readFileSync(new URL('../data/districts.json', import.meta.url), 'utf8'));
  const geojson = {
    type: 'FeatureCollection',
    features: districts.map(d => ({
      type: 'Feature',
      properties: { districtId: d.id, name: d.name },
      geometry: { type: 'Polygon', coordinates: [[[120,23],[120.01,23],[120.01,23.01],[120,23]]] }
    }))
  };
  assert.deepEqual(validateDistrictGeoJSON(geojson), []);
  const malformed = structuredClone(geojson);
  malformed.features[0].geometry.coordinates[0].pop();
  assert.ok(validateDistrictGeoJSON(malformed).some(e => e.includes('invalid polygon')));
  const duplicate = structuredClone(geojson);
  duplicate.features[1].properties.districtId = duplicate.features[0].properties.districtId;
  assert.ok(validateDistrictGeoJSON(duplicate).some(e => e.includes('duplicate districtId')));
});

test('GIS spatial stats calculate positive area and preserve catalog count totals', () => {
  const source = readFileSync(new URL('../src/gis-stats.js', import.meta.url), 'utf8');
  const context = { module: { exports: {} } };
  runInNewContext(source, context);
  const stats = context.module.exports;
  const geo = JSON.parse(readFileSync(new URL('../data/gis/district-boundaries.geojson', import.meta.url), 'utf8'));
  const attractions = JSON.parse(readFileSync(new URL('../data/attractions.json', import.meta.url), 'utf8'));
  const summaries = stats.summarize(geo.features, attractions);
  assert.equal(summaries.length, 16);
  assert.equal(summaries.reduce((n, item) => n + item.count, 0), attractions.length);
  for (const row of summaries) {
    assert.ok(row.areaKm2 > 0 && row.areaKm2 < 1000, row.name + ' area out of plausible bound');
    assert.ok(Number.isFinite(row.density));
  }
  const rect = { geometry: { type: 'Polygon', coordinates: [[[120, 23], [120.1, 23], [120.1, 23.1], [120, 23.1], [120, 23]]] } };
  assert.ok(stats.featureArea(rect) > 100);
  assert.ok(stats.featureArea(rect) < 130);
});

test('GIS map provides Sunset Xibei palette and metric selector', () => {
  const page = readFileSync(new URL('../gis-map.html', import.meta.url), 'utf8');
  const script = readFileSync(new URL('../src/gis-map.js', import.meta.url), 'utf8');
  assert.match(page, /id="gis-metric"/);
  assert.match(page, /id="gis-stats-table"/);
  assert.match(page, /src="\.\/src\/gis-stats\.js"/);
  assert.match(script, /var colors = \['#B84A62', '#E76F51', '#F29F67', '#F7C873', '#FFE16B'\]/);
  assert.match(script, /#FFE16B/);
  assert.match(script, /paletteIndex\(n, min, max\)/);
  assert.match(script, /#B84A62/);
  assert.match(script, /fillOpacity: 0\.86/);
});


test('Taiwan time modes respect fixed boundaries and manual override', () => {
  const match = html.match(/function taiwanLightMode\(hour\)\{[^}]+\}/);
  assert.ok(match);
  const mode = runInNewContext(match[0] + ';taiwanLightMode');
  for (const [hour,expected] of [[0,'night'],[5,'night'],[6,'day'],[15,'day'],[16,'sunset'],[17,'sunset'],[18,'night'],[23,'night']]) assert.equal(mode(hour),expected);
  assert.match(html,/timeZone:'Asia\/Taipei'/);
  assert.match(html,/autoLivingMode=false;livingMode=mode/);
  assert.match(html,/autoLivingMode=true;updateTaiwanClock\(\)/);
  assert.match(html,/buildingWindowMaterial.emissiveIntensity/);
});


test('four additional districts have corresponding GIS features and scene models',()=>{const districts=JSON.parse(readFileSync(new URL('../data/districts.json',import.meta.url),'utf8'));const geo=JSON.parse(readFileSync(new URL('../data/gis/district-boundaries.geojson',import.meta.url),'utf8'));assert.equal(districts.length,16);for(const [id,name] of [['xg','西港'],['lj','六甲'],['jl','佳里'],['qg','七股']]){assert.ok(districts.some(d=>d.id===id&&d.name===name));assert.ok(geo.features.some(f=>f.properties.districtId===id&&f.properties.name===name))}assert.match(html,/qg:qiguWetland/);assert.match(html,/function spoonbill/);assert.match(html,/wetland\.html/)});


test('route optimizer respects budget, returns to start and maximizes visits',async()=>{const {solveRoute}=await import('../src/route-optimizer.js');const input={nodes:['a','b','c'],start:0,travel:[[0,10,30],[10,0,20],[30,20,0]],visit:[15,15,15]};assert.deepEqual(solveRoute({...input,budget:50}),{cost:50,path:[0,1]});const full=solveRoute({...input,budget:105});assert.equal(full.path.length,3);assert.equal(full.cost,105);assert.deepEqual(solveRoute({...input,budget:10}),{cost:0,path:[]})});


test('Qigu uses continuous estuary terrain and manual illustrative tide controls',()=>{assert.match(html,/function wetlandElevation\(/);assert.match(html,/new THREE\.BufferGeometry\(\)/);assert.match(html,/wetlandTide\.target=mode==='high'\?1:0/);assert.match(html,/tide\.water\.position\.y=-\.025\+\.19\*tide\.level/);assert.match(html,/tide\.level=RM\?tide\.target/)});


test('Qigu lagoon has opaque mud substrate and birds select shallow water',()=>{assert.match(html,/濕地不透明底層/);assert.match(html,/七股潟湖與潮汐水面/);assert.match(html,/潟湖外側沙洲/);assert.match(html,/depth<\.012\|\|depth>\.105/);assert.match(html,/b\.bird\.visible=Number\.isFinite\(best\)/)});


test('route catalog preserves IDs and unknown data rather than inventing values',()=>{const catalog=JSON.parse(readFileSync(new URL('../data/route-catalog.json',import.meta.url),'utf8')).sites;const original=JSON.parse(readFileSync(new URL('../data/attractions.json',import.meta.url),'utf8'));assert.deepEqual(catalog.map(s=>s.id),original.map(s=>s.id));assert.equal(catalog.filter(s=>s.coordinateStatus==='official-map-reference').length,6);assert.equal(catalog.filter(s=>s.accessStatus==='published-public').length,5);assert.ok(catalog.filter(s=>s.accessStatus==='unverified').every(s=>s.openingWindows===null&&s.stayMinutes===null));assert.equal(catalog.find(s=>s.id==='yanshui-002').accessStatus,'confirmation-required')});
test('time windows account for waiting, closure and unknown travel',async()=>{const {solveTimeWindows}=await import('../src/route-optimizer.js');const sites=[{stay:10,value:1,windows:[[0,100]]},{stay:10,value:5,windows:[[30,60]]},{stay:20,value:10,windows:[[0,15]]}];const travel=[[0,5,5],[5,0,null],[5,null,0]];const r=solveTimeWindows({sites,travel,start:0,end:0,depart:0,deadline:50});assert.deepEqual(r.path,[0,1]);assert.equal(r.finish,45);assert.equal(r.schedule[1].begin,30);assert.equal(r.value,6);assert.deepEqual(solveTimeWindows({sites,travel,start:0,end:0,depart:0,deadline:20}).path,[0])});


test('supply allocation maximizes fulfillment then minimizes cost, including rerouting',async()=>{const {allocateSupply}=await import('../src/supply-optimizer.js');const r=allocateSupply({supply:[600,400],demand:[500,500],cost:[[4,7],[6,3]]});assert.deepEqual(r.flows,[[500,100],[0,400]]);assert.equal(r.totalCost,3900);const reroute=allocateSupply({supply:[1,1],demand:[1,1],cost:[[1,2],[2,100]]});assert.equal(reroute.totalCost,4);const short=allocateSupply({supply:[3],demand:[5],cost:[[2]]});assert.equal(short.shipped,3);assert.deepEqual(short.unmet,[2]);assert.equal(allocateSupply({supply:[3],demand:[5],cost:[[null]]}).shipped,0)});
test('supply industry references resolve to cultural catalog and unknown actual quantities remain null',()=>{const a=JSON.parse(readFileSync(new URL('../data/attractions.json',import.meta.url),'utf8'));const s=JSON.parse(readFileSync(new URL('../data/supply-chain.json',import.meta.url),'utf8'));assert.equal(s.industries.length,7);assert.ok(s.industries.every(i=>a.some(x=>x.id===i.attractionId&&x.districtId===i.districtId)&&i.productionKg===null&&i.actualCost===null))});


test('transit graph respects direction and minimizes boardings',async()=>{const {buildTransitGraph,fewestBoardings,pointInRing}=await import('../src/transit-analysis.js');const stop=(id,i)=>({StopUID:id,StopSequence:i});const g=buildTransitGraph([{RouteUID:'A',Direction:0,Stops:[stop('a',1),stop('b',2),stop('c',3)]},{RouteUID:'B',Direction:0,Stops:[stop('c',1),stop('d',2)]}]);assert.equal(fewestBoardings(g,'a','c').length,1);assert.equal(fewestBoardings(g,'a','d').length,2);assert.equal(fewestBoardings(g,'d','a'),null);assert.equal(pointInRing(1,1,[[0,0],[2,0],[2,2],[0,2],[0,0]]),true)});


test('ISMS risk thresholds and asset references',async()=>{const {riskLevel}=await import('../src/isms.js');assert.equal(riskLevel(3,5).level,'重大');assert.equal(riskLevel(2,4).score,8);assert.equal(riskLevel(1,3).level,'低');assert.throws(()=>riskLevel(0,5));const assets=JSON.parse(readFileSync(new URL('../security/asset-inventory.json',import.meta.url),'utf8'));const risks=JSON.parse(readFileSync(new URL('../security/risk-register.json',import.meta.url),'utf8'));assert.ok(risks.every(r=>assets.some(a=>a.id===r.assetId)&&r.residualRisk===null));assert.match(html,/isms\.html/)});

 test('wetland model partitions all samples',async()=>{const {classifyTide}=await import('../src/wetland.js');for(const level of [0,.15,.45,.85,1]){const {counts,samples}=classifyTide(level);assert.equal(samples.length,120);assert.equal(counts.dry+counts.shallow+counts.deep,120)}assert.equal(classifyTide(1).counts.dry,0);assert.throws(()=>classifyTide(-1));});

test('spatial weights and Moran permutation are deterministic',async()=>{const {spatialWeights,moran,permutation,boundsCenter}=await import('../src/spatial-analysis.js');const w=spatialWeights([[0,0],[1,0],[2,0],[3,0]],1);assert.equal(w[0][1],1);assert.equal(w[1][0],1);assert.equal(moran([1,1,1,1],w),null);assert.ok(Math.abs(moran([1,1,4,4],w)-1/3)<1e-12);assert.deepEqual(permutation([1,1,4,4],w,99),permutation([1,1,4,4],w,99));assert.deepEqual(boundsCenter({geometry:{type:'Polygon',coordinates:[[[0,0],[2,0],[2,4],[0,0]]]}}),[1,2]);});

test('official population snapshot has 16 matching districts and consistent metrics',async()=>{const {populationMetrics,populationSummary}=await import('../src/population-analysis.js');const d=JSON.parse(readFileSync(new URL('../data/population.json',import.meta.url),'utf8'));const districts=JSON.parse(readFileSync(new URL('../data/districts.json',import.meta.url),'utf8'));assert.equal(new Set(d.rows.map(r=>r.id)).size,16);assert.ok(d.rows.every(r=>districts.some(x=>x.id===r.id&&x.name===r.name)));const rows=d.rows.map(r=>populationMetrics(r,10));const md=rows.find(r=>r.id==='md');assert.equal(md.ageShare,100*10224/42792);assert.equal(md.populationDensity,42487/10);assert.ok(rows.every(r=>r.ageShare>0&&r.ageShare<100));assert.equal(populationSummary(rows).novTotal,rows.reduce((s,r)=>s+r.novTotal,0));assert.throws(()=>populationMetrics({...md,age65:999999},10));});

test('medical supply metrics use explicit population denominator',async()=>{const {medicalMetrics}=await import('../src/medical-analysis.js');const d=JSON.parse(readFileSync(new URL('../data/medical.json',import.meta.url),'utf8'));const p=JSON.parse(readFileSync(new URL('../data/population.json',import.meta.url),'utf8'));assert.equal(new Set(d.rows.map(r=>r.id)).size,16);const rows=d.rows.map(r=>medicalMetrics(r,p.rows.find(x=>x.id===r.id)));assert.equal(rows.reduce((s,r)=>s+r.hospitals,0),7);assert.equal(rows.find(r=>r.id==='md').per10k,10000*45/42792);assert.equal(rows.find(r=>r.id==='bm').generalBeds,0);});

test('healthcare density and walking constraint',async()=>{const {density,eligibleRoutes,directions}=await import('../src/healthcare-analysis.js');assert.equal(density({clinics:5,hospitals:0},{age65:1000},10).clinicsPer1000,5);assert.equal(eligibleRoutes([{mode:'walk',minutes:2,walkMeters:400},{mode:'walk',minutes:5,walkMeters:200},{mode:'walk',minutes:1,walkMeters:null}],'walk',300).length,1);assert.match(directions('A','B','transit'),/travelmode=transit/);const data=JSON.parse(readFileSync(new URL('../data/healthcare-counts.json',import.meta.url),'utf8'));assert.equal(new Set(data.rows.map(r=>r.id)).size,16);});

test('local Moran conditional permutation and 2SFCA reject unknown costs',async()=>{const {localMoran,twoSFCA}=await import('../src/accessibility-analysis.js');const {spatialWeights}=await import('../src/spatial-analysis.js');const w=spatialWeights([[0,0],[1,0],[2,0],[3,0]],1),r=localMoran([1,1,4,4],w,99);assert.equal(r[0].cluster,'LL');assert.equal(r[3].cluster,'HH');assert.deepEqual(r,localMoran([1,1,4,4],w,99));assert.ok(r.every(x=>x.q>=x.p&&x.q<=1));assert.equal(localMoran([1,1,1,1],w)[0].p,null);assert.deepEqual(twoSFCA([100,200],[1,1],[[5,50],[5,10]],15),[1/300,1/300+1/200]);assert.throws(()=>twoSFCA([100],[1],[[null]],15));});
