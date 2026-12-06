import { palette as P } from './palette.js';
import { createModels } from './models.js';

async function loadData() {
  return Promise.all(['districts','attractions','stories'].map(async name => {
    const response = await fetch(new URL('../data/'+name+'.json', import.meta.url));
    if (!response.ok) throw new Error('Cannot load '+name+'.json: '+response.status);
    return response.json();
  }));
}

try {
const [DISTRICTS, ATTRACTIONS, STORIES] = await loadData();
const { M, bx, cn, cy, pr, temple, tree, pond, ic, xiaying, madou, xuejia, beimen, qigu, jiali, guantian, houbi, baihe, dongshan } = createModels(THREE, P);




var DATA=DISTRICTS.map(function(d){return {id:d.id,n:d.name,t:d.description,x:d.scenePosition.x,z:d.scenePosition.z,b:({xy:xiaying,ys:houbi,xyg:jiali,hb:houbi,ly:guantian,bh:baihe,ds:dongshan,xj:xuejia,bm:beimen,jj:jiali,gt:guantian})[d.id]}});
var cv=document.createElement('canvas');document.body.insertBefore(cv,document.body.firstChild);
var R=new THREE.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.NoToneMapping;R.outputEncoding=THREE.sRGBEncoding;
var S=new THREE.Scene();S.background=new THREE.Color(P.sky);S.fog=new THREE.Fog(P.sky,75,140);
var cam=new THREE.PerspectiveCamera(36,1,.1,200);
S.add(new THREE.HemisphereLight('#FFF8E4','#799AA2',.63));
var sun=new THREE.DirectionalLight('#FFF5E5',.71);sun.position.set(-14,23,12);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);var sc=sun.shadow.camera;sc.left=-18;sc.right=18;sc.top=18;sc.bottom=-18;sc.far=60;sun.shadow.radius=4;S.add(sun);
var rim=new THREE.DirectionalLight('#B9D7F0',.12);rim.position.set(16,10,-14);S.add(rim);
var sea=new THREE.Mesh(new THREE.CircleGeometry(92,72),M(P.sea));sea.rotation.x=-Math.PI/2;sea.receiveShadow=true;S.add(sea);
var seaRing=new THREE.Mesh(new THREE.RingGeometry(26,52,80),new THREE.MeshLambertMaterial({color:P.seaDeep,transparent:true,opacity:.16,side:THREE.DoubleSide}));seaRing.rotation.x=-Math.PI/2;seaRing.position.y=.01;S.add(seaRing);
function outline(k){var pts=[];for(var i=0;i<56;i++){var a=i/56*Math.PI*2;var r=1+.07*Math.sin(3*a+.5)+.04*Math.sin(5*a+1.3)+.02*Math.sin(9*a);pts.push(new THREE.Vector2(Math.cos(a)*12.6*r*k,Math.sin(a)*10.6*r*k))}return new THREE.Shape(pts)}
var islandShadowGeo=new THREE.ShapeGeometry(outline(1.03));islandShadowGeo.rotateX(-Math.PI/2);var islandShadow=new THREE.Mesh(islandShadowGeo,new THREE.MeshBasicMaterial({color:P.shadow,transparent:true,opacity:.12}));islandShadow.position.set(.55,.02,.8);S.add(islandShadow);
function slab(k,h,c,y,b){var ge=new THREE.ExtrudeGeometry(outline(k),{depth:h,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:b==null?.11:b,bevelThickness:Math.min(.08,h*.55)});ge.rotateX(-Math.PI/2);var m=new THREE.Mesh(ge,M(c));m.position.y=y;m.receiveShadow=true;m.castShadow=true;S.add(m)}
slab(1.08,.18,P.coast,.0,.08);slab(1.045,.24,P.sand,.06,.07);slab(1.0,.38,P.soil,.07,.09);slab(.992,.12,P.matcha,.43,.05);
var shoreLine=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(outline(1.023).getPoints(100).map(function(v){return new THREE.Vector3(v.x,.465,v.y)})),new THREE.LineBasicMaterial({color:0xF5EEE1,transparent:true,opacity:.78}));S.add(shoreLine);
var TOP=.52;
function inside(x,z){return Math.pow(x/(12.6*.9),2)+Math.pow(z/(10.6*.88),2)<1}
var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
var fc=[P.matcha,P.field2,P.field3,P.stubble];
for(var fx=-9;fx<=9.5;fx+=1.45)for(var fz=-8;fz<=8;fz+=1.45){if(!inside(fx,fz))continue;var near=DATA.some(function(d){return Math.hypot(d.x-fx,d.z-fz)<2.5});if(near||fx<-6.5||fx>7.8)continue;var f=new THREE.Mesh(new THREE.BoxGeometry(1.28,.03,1.28),M(fc[Math.floor(rnd()*4)]));f.position.set(fx,TOP+.015,fz);f.receiveShadow=true;S.add(f)}
[[10.3,-7.4,1.9,1.6],[8.6,-8.4,1.4,1.2],[11,-3.4,1.5,1.2]].forEach(function(h){var g=new THREE.Group();cn(g,h[2],h[3]*2.2,P.hill,0,0,0,7);g.position.set(h[0],TOP,h[1]);S.add(g)});

/* V0.6 art direction: restrained handmade miniature, designed from geometric forms. */
function ornament(g,x,y,z,r,c){
 var o=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),M(c));
 o.position.set(x,y,z);o.castShadow=true;g.add(o);return o;
}
function twig(g,x,z,s){
 cy(g,.028*s,.04*s,.34*s,P.wood,x,0,z,6);
 var crown=ornament(g,x,.54*s,z,.34*s,P.field2);
 crown.scale.set(1.05,.85,1.12);
 ornament(g,x-.19*s,.67*s,z+.07*s,.16*s,P.matcha);
 ornament(g,x+.17*s,.6*s,z-.13*s,.14*s,'#409C50');
}
function hedge(g,x,z,len,axis){
 for(var i=0;i<len;i++){
  var dx=axis==='z'?0:i*.24,dz=axis==='z'?i*.24:0;
  var b=ornament(g,x+dx,.16,z+dz,.19,i%3===0?'#469E54':'#56BA69');
  b.scale.set(1,.72,1);
 }
}
function grainPatch(g,x,z,w,d){
 bx(g,w,.028,d,'#E1CE69',x,0,z);
 var rows=Math.max(2,Math.floor(w/.18));
 for(var i=0;i<rows;i++){
  var xx=x-w/2+(i+.5)*w/rows;
  bx(g,.04,.032,d*.86,i%3===0?'#58AF56':'#78CE67',xx,.035,z);
 }
}
function brickWalk(g,x,z,w,l){
 bx(g,w,.032,l,'#DCCBB2',x,0,z);
 for(var k=0;k<Math.floor(l/.36);k++){
  bx(g,w*.88,.007,.014,'#BBAF98',x,.034,z-l/2+.18+k*.36);
 }
}
function streamCurve(g,coords,width,c){
 var p=coords.map(function(v){return new THREE.Vector3(v[0],.055,v[1])});
 var line=new THREE.CatmullRomCurve3(p);
 var n=36,verts=[],ind=[];
 for(var i=0;i<=n;i++){
  var t=i/n,pt=line.getPoint(t),dir=line.getTangent(t),nx=-dir.z,nz=dir.x;
  verts.push(pt.x+nx*width,pt.y,pt.z+nz*width,pt.x-nx*width,pt.y,pt.z-nz*width);
  if(i<n){var b=i*2;ind.push(b,b+1,b+2,b+1,b+3,b+2)}
 }
 var geom=new THREE.BufferGeometry();geom.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geom.setIndex(ind);geom.computeVertexNormals();
 var m=new THREE.Mesh(geom,new THREE.MeshBasicMaterial({color:c||'#E8DABD',side:THREE.DoubleSide}));g.add(m);
}
function groundDetails(){
 var deco=new THREE.Group();deco.position.y=TOP+.045;S.add(deco);
 // A few trails communicate a walkable landscape without pretending geographic accuracy.
 [
  [[-7.3,-.8],[-5.9,-.15],[-4.4,.75],[-2.9,1.4]],
  [[-.9,-4.4],[.6,-5],[1.55,-5.55],[3.2,-5.9]],
  [[-1.2,2.1],[.1,2.7],[1.5,3.25],[2.8,3.8]],
  [[3.1,-1.65],[4.45,-1.35],[5.65,-.8]],
  [[4.5,-4.5],[5.6,-4],[6.9,-4.7]]
 ].forEach(function(path){streamCurve(deco,path,.095,'#E1D2B1')});
 // Small field plots: slightly varied crops and paths, not random confetti.
 [
  [-6.1,-.9,.8,.74],[-5.15,-.55,.7,.75],[-4.85,4.5,1.1,.9],[-3.75,5,1,.75],
  [-1,5.7,.95,.75],[.2,6.2,.95,.78],[2.15,5.8,.92,.7],[4,4.3,1.05,.72],
  [6.2,2.5,.78,.83],[6,4.9,1.0,.8],[5.8,-5.5,.9,.7]
 ].forEach(function(p){grainPatch(deco,p[0],p[1],p[2],p[3])});
 // Landscape groupings with purposeful negative space around landmarks.
 [
  [-6.2,1.2,.72],[-6.7,2.1,.6],[-3.2,5.2,.75],[-2.4,4.7,.65],[-1.25,2.9,.6],
  [.9,6.1,.72],[2.1,4.6,.72],[3.35,3.3,.7],[4.5,2.5,.64],[5.8,3.5,.77],
  [7.2,.7,.64],[7.2,-1.1,.6],[6.6,-6.8,.68],[-3.2,-3.7,.62],[-6.7,-5.5,.6]
 ].forEach(function(p){twig(deco,p[0],p[1],p[2])});
 // Bush clusters and farm boundaries, sparse enough to maintain legibility.
 hedge(deco,-2.0,3.8,6,'x');hedge(deco,3.4,5.25,5,'x');
 hedge(deco,-5.4,3.4,5,'z');hedge(deco,7.1,2.45,4,'z');
 // Warm stone scatter on outer shoreline.
 for(var i=0;i<64;i++){
  var a=i*Math.PI*2/64,r=1+.07*Math.sin(3*a+.5)+.04*Math.sin(5*a+1.3)+.02*Math.sin(9*a);
  var x=Math.cos(a)*12.6*r*.94,z=Math.sin(a)*10.6*r*.94;
  var peb=ornament(deco,x,.045,z,.07+i%4*.017,i%3?'#CFC4A7':'#E2D5B8');
  peb.scale.set(1.4,.5,.9);
 }
 // Fine creek reeds around pools; intentionally decorative rather than geospatial.
 [ [-8.15,-2.3],[-7.75,-2.1],[-8.9,-4.7],[3.65,-8.3],[4.2,-8.9],[5.25,-8.5] ].forEach(function(p){
  for(var i=0;i<3;i++)cn(deco,.042,.3,'#849A70',p[0]+i*.13,0,p[1]+(i%2)*.12,4,.5,1.5);
 });
}
function decorateDistrict(g,d){
 var id=d.id;
 if(id==='xy'){
  // Temple approach, compact lanterns and paired trees.
  brickWalk(g,0,2.1,.8,1.75);
  [-1,1].forEach(function(s){
   cy(g,.045,.05,.44,P.wood,s*1.65,0,1.48,6);
   cy(g,.14,.14,.22,'#B94D3B',s*1.65,.44,1.48,8);
   cn(g,.13,.12,'#D8B95D',s*1.65,.68,1.48,5);
   twig(g,s*2.25,.8,.7);
  });
  bx(g,1.35,.045,.09,'#E0BA61',0,.92,.81);
  for(var i=0;i<6;i++)bx(g,.055,.13,.035,'#F0D3A0',-.62+i*.245,.94,.855);
 }
 if(id==='xyg'||id==='jj'){
  bx(g,3.1,.06,.1,'#534F4A',-.08,0,2.55);bx(g,3.1,.06,.1,'#534F4A',-.08,0,2.85);
  for(var j=0;j<9;j++)bx(g,.08,.025,.39,'#AC896B',-1.5+j*.34,0,2.7);
  twig(g,-1.85,-1,.7);twig(g,2.15,-.4,.65);
 }
 if(id==='hb'||id==='ys'){
  for(var k=0;k<7;k++){bx(g,.025,.025,.52,'#D0B38C',-1.8+k*.6,0,2.5)}
  twig(g,2.15,1.15,.68);
 }
 if(id==='bm'){
  for(var k=0;k<5;k++){
   bx(g,.09,.022,2.0,'#EAE5D9',-1.75+k*.78,.08,.55);
  }
 }
 if(id==='bh'||id==='ly'||id==='gt'){
  for(var a=0;a<5;a++){
   ornament(g,-1.9+a*.28,.11,1.95,.08,a%2?'#F78A9E':'#C9C285');
  }
 }
 if(id==='ds'){
  twig(g,-1.65,.65,.65);twig(g,1.65,1.2,.64);
 }
}


function blossom(g,x,z,s,c1,c2){
 cy(g,.01*s,.012*s,.14*s,P.wood,x,0,z,4);
 for(var i=0;i<5;i++){
  var a=i*Math.PI*2/5;
  cn(g,.035*s,.03*s,i%2?c1:c2,x+Math.cos(a)*.048*s,.14*s,z+Math.sin(a)*.048*s,6);
 }
 cy(g,.015*s,.015*s,.022*s,'#F6E8A6',x,.145*s,z,6);
}
function blossomPatch(g,x,z,n,spread,c1,c2,s){
 for(var i=0;i<n;i++){
  var a=i*2.31,r=(i%5)/5*spread+0.02;
  blossom(g,x+Math.cos(a)*r,z+Math.sin(a)*r,s||1,c1,c2);
 }
}
function fence(g,x,z,count,axis){
 for(var i=0;i<count;i++){
  var dx=axis==='z'?0:i*.28,dz=axis==='z'?i*.28:0;
  cy(g,.016,.02,.18,P.wood,x+dx,0,z+dz,4);
  cy(g,.016,.02,.18,P.wood,x+dx+(axis==='z'?0:.18),0,z+dz+(axis==='z'?.18:0),4);
  if(axis==='z'){bx(g,.04,.014,.2,'#D3B990',x+dx,.08,z+dz+.09);bx(g,.04,.014,.2,'#D3B990',x+dx,.14,z+dz+.09);}
  else{bx(g,.2,.014,.04,'#D3B990',x+dx+.09,.08,z+dz);bx(g,.2,.014,.04,'#D3B990',x+dx+.09,.14,z+dz);}
 }
}
function benchMini(g,x,z,r){
 var b=new THREE.Group();
 bx(b,.26,.03,.12,'#D3B990',0,0,0);bx(b,.26,.03,.04,'#D3B990',0,.14,-.04);
 [-.1,.1].forEach(function(px){cy(b,.012,.012,.12,P.wood,px,0,-.03,4);cy(b,.012,.012,.12,P.wood,px,0,.03,4)});
 b.position.set(x,0,z);b.rotation.y=r||0;g.add(b);
}
function lamp(g,x,z){
 cy(g,.015,.02,.42,'#8D795B',x,0,z,5);
 cy(g,.075,.085,.1,'#FFF5CC',x,.38,z,8);
}
function signpost(g,x,z){
 cy(g,.018,.02,.24,P.wood,x,0,z,4);
 bx(g,.18,.07,.03,'#F5E7BF',x,.18,z);
 bx(g,.11,.015,.035,'#98B27B',x,.18,z+.03);
}
function cozyLifeSimDetails(){
 var cozy=new THREE.Group();cozy.position.y=TOP+.05;S.add(cozy);
 // plaza near the middle for a friendly town-core feeling
 pond(cozy,.55,.45,1.18,'#EEE0C6');
 for(var p=0;p<10;p++){var a=p*Math.PI*2/10;blossom(cozy,.55+Math.cos(a)*1.38,.45+Math.sin(a)*1.05,.92,p%2?'#FF8EAB':'#F9B95D','#F4E8C8');}
 [0,Math.PI/2,Math.PI,-Math.PI/2].forEach(function(r,i){benchMini(cozy,.55+Math.cos(r)*1.6,.45+Math.sin(r)*1.18,r+Math.PI/2)});
 signpost(cozy,-.28,.92);lamp(cozy,1.7,.1);lamp(cozy,-.52,.1);
 // flower meadows around districts
 [
  [0.0,-.4,18,.52,'#FA83A3','#F6B74C'],[-2.7,-4.2,14,.45,'#E88FCC','#F5E7AA'],[-.1,-6.1,12,.42,'#F9B95D','#E9B3A5'],
  [2.6,-4.9,14,.45,'#F4C7B4','#E8D9A5'],[4.8,-1.55,14,.43,'#DFA0E9','#F4D74F'],[-4.25,1.55,12,.4,'#F995AA','#F6D54D'],
  [-6.7,3.45,13,.44,'#F1C1AD','#E6D08B'],[-7.8,-3.6,12,.4,'#F7D8A9','#F2BEBA'],[6.4,4.05,13,.46,'#F67F77','#F4D35E'],[6.55,-6.55,12,.4,'#F6CE4D','#E88FCC']
 ].forEach(function(p){blossomPatch(cozy,p[0],p[1],p[2],p[3],p[4],p[5],.95)});
 // fences and little paths around a few spots to make the island feel lived-in
 fence(cozy,-5.95,4.05,6,'x');fence(cozy,-6.45,3.45,4,'z');
 fence(cozy,4.95,-1.0,5,'x');fence(cozy,4.55,-1.55,4,'z');
 fence(cozy,6.05,-6.05,4,'x');fence(cozy,-.55,-1.05,5,'x');
 // tiny campsite / picnic accents
 bx(cozy,.42,.03,.34,'#E0AFA0',-3.8,-.005,2.35);ic(cozy,.07,'#FFF3E0',-3.92,.08,2.24);ic(cozy,.07,'#FFF3E0',-3.7,.08,2.42);
 pr(cozy,.36,.18,.22,'#D98A6E',-3.15,.01,2.0);
 // more signposts to invite exploration
 [[-2.3,-3.5],[2.2,-5.05],[4.35,4.1],[-7.45,-2.7],[5.65,-7.4]].forEach(function(s){signpost(cozy,s[0],s[1])});
}


/* V0.8 miniature village toolkit: shapes are original, handmade, and refer to local rural life. */
function roundedTree(g,x,z,s,leaf){
 var t=new THREE.Group();cy(t,.052,.064,.48,'#8F7250',0,0,0,7);
 var y=.67;
 [[-.17,0,.29],[.18,.02,.28],[0,.15,.32]].forEach(function(p,i){
  var m=new THREE.Mesh(new THREE.IcosahedronGeometry(p[2],1),M(i===1?'#A9C481':leaf||'#8DAE76'));
  m.position.set(p[0],y+p[1],0);m.scale.set(1,.87,1);m.castShadow=true;t.add(m);
 });t.position.set(x,0,z);t.scale.setScalar(s);g.add(t);
}
function tinyHome(g,x,z,s,wall,roof){
 var h=new THREE.Group();
 bx(h,.80,.56,.70,wall||'#EBD5B4',0,0,0);
 var rg=new THREE.ConeGeometry(.65,.42,4);rg.rotateY(Math.PI/4);
 var rm=new THREE.Mesh(rg,M(roof||'#B66D5A'));rm.position.y=.78;rm.scale.set(1,1,.95);rm.castShadow=true;h.add(rm);
 bx(h,.19,.31,.024,'#80644E',0,.02,.362);
 [-.24,.24].forEach(function(px){bx(h,.13,.14,.025,'#A4C9C9',px,.29,.364);bx(h,.024,.15,.029,'#FFF7E8',px,.29,.388)});
 bx(h,.09,.06,.10,'#EFCEAA',0,.22,.39);
 h.position.set(x,0,z);h.rotation.y=0;h.scale.setScalar(s);g.add(h);
 return h;
}
function planter(g,x,z,c){
 cy(g,.16,.20,.16,'#BB8E6B',x,0,z,7);
 for(var i=0;i<4;i++){var a=i*Math.PI/2;
  var p=ic(g,.10,i%2?'#92B77F':c,x+Math.cos(a)*.09,.23,z+Math.sin(a)*.09);
  p.scale.set(1.1,.7,1.1);
 }
}
function marketBooth(g,x,z,s,awning){
 var k=new THREE.Group();
 bx(k,.65,.08,.42,'#BC9870',0,.36,0);
 [-.26,.26].forEach(function(v){cy(k,.025,.03,.62,'#8A7255',v,0,-.17,5);cy(k,.025,.03,.62,'#8A7255',v,0,.17,5)});
 bx(k,.82,.055,.55,awning||'#D59675',0,.72,0);
 for(var i=0;i<5;i++)bx(k,.155,.025,.58,i%2?'#F5E8CF':awning||'#D59675',-.32+i*.16,.775,0);
 for(var j=0;j<5;j++)ic(k,.065,j%2?'#7EA366':'#E6BD63',-.2+j*.1,.44,.05);
 k.position.set(x,0,z);k.scale.setScalar(s||1);g.add(k);
}
function villageGarden(g,x,z){
 bx(g,1.0,.03,.75,'#E5D8B4',x,0,z);
 for(var a=0;a<3;a++)for(var b=0;b<4;b++){
  var xx=x-.37+b*.24,zz=z-.23+a*.23;
  cy(g,.022,.023,.12,'#78945F',xx,.04,zz,5);
  ic(g,.064,(a+b)%2?'#E8B09F':'#E4CB7D',xx,.20,zz,1,.65,1);
 }
 fence(g,x-.5,z-.43,4,'x');
}
function roundPond(g,x,z,s){
 var edge=cy(g,s+.085,s+.085,.055,'#D4C2A2',x,0,z,20);
 var water=cy(g,s,s,.057,'#8EBABD',x,.025,z,20);
 for(var i=0;i<5;i++){var a=i*1.26;var lx=x+Math.cos(a)*s*.7,lz=z+Math.sin(a)*s*.7;
  var lily=cy(g,.10,.12,.01,'#7D9E73',lx,.063,lz,7);
  if(i===1||i===3)ic(g,.04,'#E7B9C2',lx,.1,lz);
 }
 return water;
}
function villageMoment(g,x,z,kind){
 var v=new THREE.Group();v.position.set(x,0,z);g.add(v);
 if(kind==='homes'){
  tinyHome(v,-.55,0,.75,'#EEDDBB','#B87860');tinyHome(v,.5,-.1,.68,'#F0DFCC','#849E83');
  roundedTree(v,-1.25,-.3,.68);roundedTree(v,1.2,.3,.72);
  villageGarden(v,.1,.95);benchMini(v,-.55,1.05,0);signpost(v,.95,1.06);
 }else if(kind==='market'){
  marketBooth(v,-.6,-.3,.8,'#E6B08E');marketBooth(v,.5,-.25,.8,'#9EBD9D');
  bx(v,2.2,.025,.38,'#E2CFAD',-.05,0,.65);planter(v,-1.1,.75,'#94AF78');planter(v,1.0,.75,'#B1C783');
  lamp(v,-1.1,-.45);lamp(v,1.0,-.45);
 }else if(kind==='park'){
  roundPond(v,0,-.1,.55);roundedTree(v,-1.1,-.3,.88);roundedTree(v,1.12,-.25,.76);
  benchMini(v,-.7,.85,Math.PI/2);benchMini(v,.7,.85,-Math.PI/2);
  blossomPatch(v,0,1.0,12,.55,'#E8ACAF','#F1DEA0',.8);
 }else if(kind==='farm'){
  grainPatch(v,-.45,-.25,.9,.8);grainPatch(v,.56,-.25,.9,.8);
  fence(v,-1.0,-.85,8,'x');roundedTree(v,1.38,.65,.75);
  marketBooth(v,-.25,1.0,.64,'#E0B68D');
 }
}
function livingVillageClusters(){
 var g=new THREE.Group();g.position.y=TOP+.072;S.add(g);
 // Garden neighborhoods placed in open parts of the conceptual island.
 villageMoment(g,-4.7,5.5,'homes');
 villageMoment(g,-2.0,5.5,'market');
 villageMoment(g,2.7,5.4,'farm');
 villageMoment(g,6.75,2.75,'homes');
 villageMoment(g,5.55,-5.8,'park');
 villageMoment(g,-6.2,.85,'market');
 villageMoment(g,-5.7,-5.8,'farm');
 villageMoment(g,.5,3.2,'park');
 // Small tree lanes frame the central walking paths but keep the map readable.
 [[-1.6,4.2,.67],[-.9,4.55,.58],[1.0,4.9,.64],[1.85,4.4,.62],
 [3.6,3.15,.7],[4.2,3.35,.62],[-3.65,3.65,.7],[-4.15,3.15,.6],
 [-6.35,-1.25,.68],[-6.85,-.95,.6],[6.8,-2.8,.65],[7.4,-2.55,.58]]
 .forEach(function(t){roundedTree(g,t[0],t[1],t[2])});
 // Hand-crafted paths to knit together scenes, instead of random decoration.
 [
  [[-6.4,1.0],[-5.0,1.9],[-3.2,2.9],[-1.8,4.5]],
  [[-2.2,5.65],[-.8,4.8],[.5,4.2],[2.1,5.25]],
  [[2.9,5.0],[4.5,4.15],[6.5,2.9]],
  [[5.8,-5.6],[5.45,-4.7],[4.7,-3.7]],
  [[-6.5,-5.75],[-5.45,-4.95],[-4.8,-3.9]]
 ].forEach(function(path){streamCurve(g,path,.10,'#E7D6B4')});
}

groundDetails();
cozyLifeSimDetails();
livingVillageClusters();
var folks=[],RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function person(o){var p=new THREE.Group();cy(p,.035,.035,.1,'#4A453D',-.03,0,0,5);cy(p,.035,.035,.1,'#4A453D',.03,0,0,5);cn(p,.1,.24,o.c||'#6F8FA0',0,.1,0,6);ic(p,.06,'#D9B38C',0,.38,0);
 if(o.hat)cn(p,.15,.06,'#D8C38A',0,.4,0,8);if(o.pack)bx(p,.1,.14,.05,o.pack,0,.16,-.08);if(o.stick)cy(p,.012,.012,.34,o.stick,.12,.05,.04,4);
 if(o.scope){cy(p,.01,.01,.22,P.ink,.16,0,.1,4);cy(p,.025,.025,.1,P.ink,.16,.22,.1,5).rotation.x=1.2}
 if(o.rake){cy(p,.012,.012,.5,P.wood,.13,0,.05,4);bx(p,.14,.02,.02,P.wood,.13,.5,.05)}
 p.scale.setScalar(1.3);p.position.set(o.x,TOP,o.z);p.rotation.y=o.r||0;S.add(p);p.traverse(function(m){if(m.isMesh)m.castShadow=true});
 if(o.to)folks.push({p:p,a:[o.x,o.z],b:o.to,s:o.s||.3,t:o.t||0});return p}
function walk(t){if(RM)return;folks.forEach(function(f){var w=t*f.s+f.t,u=(Math.sin(w)+1)/2,dx=f.b[0]-f.a[0],dz=f.b[1]-f.a[1];f.p.position.set(f.a[0]+dx*u,TOP+Math.abs(Math.sin(t*5+f.t))*.02,f.a[1]+dz*u);f.p.rotation.y=Math.atan2(dx,dz)+(Math.cos(w)>=0?0:Math.PI)})}
var FM='#6F8FA0',PL='#E3D6BC',TR='#D9A441';
[[-1,-6.3,0],[-5.6,-5.4,1],[4.8,-3.2,2],[.3,4.4,3],[5,4.2,4],[-1.6,5.6,5],[2.6,6,6],[-5.8,.6,7],[4.4,1.4,8]].forEach(function(p){person({x:p[0],z:p[1],c:FM,hat:1,stick:P.wood,r:p[2]})});
[[-1.2,-5.4,-3.2,-5.4,.22,0],[-1,3.4,1,3.6,.26,2],[-5.6,-6.4,-3.6,-6.6,.2,4]].forEach(function(p){person({x:p[0],z:p[1],to:[p[2],p[3]],s:p[4],t:p[5],c:FM,hat:1})});
 person({x:-.6,z:-.2,c:PL,stick:P.red,r:3});person({x:.5,z:-.1,c:PL,stick:P.red,r:3.4});person({x:.1,z:.5,c:TR,pack:'#5E7A8A',r:3.2,to:[-1.2,.9],s:.25,t:1});
 person({x:-4.4,z:.1,c:PL,r:3,stick:P.red});person({x:-3.5,z:-.1,c:PL,r:3.3,stick:P.red});
 person({x:-8.6,z:-1.9,c:'#8FB3B5',hat:1,rake:1,r:2});person({x:-7.6,z:-4.9,c:'#8FB3B5',hat:1,rake:1,r:1});
 person({x:-6.6,z:4.7,c:'#7F9A66',scope:1,r:-1.8});person({x:-5.3,z:3.4,c:TR,pack:'#B4533C',r:-1});
 person({x:1.9,z:-5.65,to:[3.4,-5.65],s:.3,c:TR,pack:'#5E7A8A'});person({x:3.1,z:-5.65,to:[1.6,-5.65],s:.22,t:2,c:'#B4533C'});
 person({x:2.7,z:-7.6,c:TR,pack:'#5E7A8A',r:0,to:[2.7,-8.8],s:.2});
 person({x:8.3,z:-3.3,c:'#7F9A66',pack:'#B4533C',r:3.1});person({x:-2,z:4.9,c:'#6F8FA0',hat:1,r:1.5});person({x:4.4,z:-0.3,c:FM,hat:1,r:1.2});
var hit=[],tags=[],cur=null,items=[];
DATA.forEach(function(d){var g=new THREE.Group();g.position.set(d.x,TOP,d.z);d.b(g);decorateDistrict(g,d);g.traverse(function(o){if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});S.add(g);
 var h=new THREE.Mesh(new THREE.SphereGeometry(2,6,6),new THREE.MeshBasicMaterial({visible:false}));h.position.set(d.x,TOP+.6,d.z);h.userData.d=d;S.add(h);hit.push(h);
 var b=document.createElement('button');b.className='tag';b.textContent=d.n;b.onclick=function(){go(d)};document.body.appendChild(b);d.tag=b});
var panel=document.getElementById('panel');
var directory=document.getElementById('directory'), detail=document.getElementById('detail'), list=document.getElementById('list'), search=document.getElementById('query'), filters=document.getElementById('filters');
var selectedDistrict='all';
function escapeHTML(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function toggleDirectory(open){directory.hidden=!open;document.getElementById('open-directory').setAttribute('aria-expanded',String(open));if(open){renderList();search.focus()}}
function renderFilters(){filters.innerHTML='';[['all','全部']].concat(DISTRICTS.map(function(d){return [d.id,d.name]})).forEach(function(item){var b=document.createElement('button');b.className='filter'+(selectedDistrict===item[0]?' active':'');b.textContent=item[1];b.onclick=function(){selectedDistrict=item[0];renderFilters();renderList()};filters.appendChild(b)})}
function renderList(){list.innerHTML='';var q=search.value.trim();var filtered=ATTRACTIONS.filter(function(a){var d=DISTRICTS.find(function(x){return x.id===a.districtId});return (selectedDistrict==='all'||a.districtId===selectedDistrict)&&(!q||(a.name+a.summary+a.category+(d?d.name:'')).includes(q))});if(!filtered.length){list.textContent='目前沒有符合條件的景點。';return}filtered.forEach(function(a){var d=DISTRICTS.find(function(x){return x.id===a.districtId});var b=document.createElement('button');b.className='attraction';b.innerHTML='<strong>'+escapeHTML(a.name)+'</strong><small>'+escapeHTML(d.name)+' · '+escapeHTML(a.category)+' · '+escapeHTML(a.summary)+'</small>';b.onclick=function(){toggleDirectory(false);showAttraction(a.id)};list.appendChild(b)})}
function home(){cur=null;detail.hidden=true;DATA.forEach(function(d){d.tag.classList.remove('on')});goal.tx=0;goal.ty=0;goal.tz=0;goal.r=30;goal.ph=1.0;document.getElementById('intro').hidden=false}
function go(d){cur=d;DATA.forEach(function(e){e.tag.classList.toggle('on',e===d)});goal.tx=d.x;goal.ty=TOP+.3;goal.tz=d.z;goal.r=9;goal.ph=1.0;document.getElementById('intro').hidden=true;var first=ATTRACTIONS.find(function(a){return a.districtId===d.id});if(first)showAttraction(first.id,false)}
function showAttraction(id,focus){var a=ATTRACTIONS.find(function(a){return a.id===id});if(!a)return;var d=DISTRICTS.find(function(d){return d.id===a.districtId});var scene=DATA.find(function(x){return x.id===a.districtId});if(focus!==false&&scene){cur=scene;DATA.forEach(function(e){e.tag.classList.toggle('on',e===scene)});goal.tx=scene.x;goal.ty=TOP+.3;goal.tz=scene.z;goal.r=9;goal.ph=1.0}document.getElementById('intro').hidden=true;
 var html='<div class="rowhead"><span class="eyebrow">'+escapeHTML(d.name)+'區 · 溪北地方文化</span><button class="btn" id="back">回到全島</button></div><h2>'+escapeHTML(a.name)+'</h2><span class="pill">'+escapeHTML(a.category)+'</span><span class="pill">'+escapeHTML(a.verificationStatus)+'</span><p>'+escapeHTML(a.summary)+'</p>';
 var related=STORIES.filter(function(s){return s.attractionId===a.id});if(related.length){html+='<p class="eyebrow">溪北人說故事 · LOCAL STORIES</p>';related.forEach(function(s){html+='<section class="story"><h3>'+escapeHTML(s.title)+'</h3><p>'+escapeHTML(s.body)+'</p><small>'+escapeHTML(s.provenance)+'</small></section>'})}else{html+='<div class="story"><p>這個地方的完整文化故事仍在整理中。歡迎先透過地圖認識它的位置與主題。</p></div>'}
 html+='<small>地址、開放資訊及文史來源將逐筆補查；目前為策展候選資料。</small><a href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('臺南市 '+d.name+' '+a.name)+'" target="_blank" rel="noopener noreferrer">在 Google 地圖搜尋 ↗</a><p class="caution">3D 地景為文化意象；導航連結採名稱搜尋，請以地圖搜尋結果與官方資訊核實。</p>';
 detail.innerHTML=html;detail.hidden=false;document.getElementById('back').onclick=home;detail.scrollTop=0}
document.getElementById('open-directory').onclick=function(){toggleDirectory(directory.hidden)};document.getElementById('close-directory').onclick=function(){toggleDirectory(false)};search.addEventListener('input',renderList);renderFilters();renderList();
var st={tx:0,ty:0,tz:0,r:36,th:.55,ph:1.0},goal={tx:0,ty:0,tz:0,r:30,th:.55,ph:1.0};
home();
var ptr={},moved=0,pd=0;
cv.addEventListener('pointerdown',function(e){cv.setPointerCapture(e.pointerId);ptr[e.pointerId]={x:e.clientX,y:e.clientY};moved=0;pd=pinch()});
cv.addEventListener('pointermove',function(e){var p=ptr[e.pointerId];if(!p)return;var dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;var ids=Object.keys(ptr);if(ids.length==1){moved+=Math.abs(dx)+Math.abs(dy);goal.th-=dx*.006;goal.ph=Math.min(1.35,Math.max(.35,goal.ph-dy*.005))}else{var n=pinch();goal.r=clampR(goal.r*pd/n);pd=n;moved=99}});
function pinch(){var k=Object.keys(ptr);return k.length<2?1:Math.hypot(ptr[k[0]].x-ptr[k[1]].x,ptr[k[0]].y-ptr[k[1]].y)||1}
function clampR(r){return Math.min(36,Math.max(6,r))}
cv.addEventListener('pointerup',function(e){if(moved<6){var rc=new THREE.Raycaster();rc.setFromCamera(new THREE.Vector2(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),cam);var i=rc.intersectObjects(hit)[0];if(i)go(i.object.userData.d)}delete ptr[e.pointerId]});
cv.addEventListener('pointercancel',function(e){delete ptr[e.pointerId]});
cv.addEventListener('wheel',function(e){e.preventDefault();goal.r=clampR(goal.r*(1+e.deltaY*.001))},{passive:false});
function size(){R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.fov=innerWidth<640?52:36;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();
var v=new THREE.Vector3();
function loop(){requestAnimationFrame(loop);for(var k in st)st[k]+=(goal[k]-st[k])*.08;
 cam.position.set(st.tx+st.r*Math.sin(st.ph)*Math.sin(st.th),st.ty+st.r*Math.cos(st.ph),st.tz+st.r*Math.sin(st.ph)*Math.cos(st.th));cam.lookAt(st.tx,st.ty,st.tz);
 walk(performance.now()/1000);R.render(S,cam);
 DATA.forEach(function(d){v.set(d.x,TOP+(d.id=='xy'?3:1.7),d.z).project(cam);var vis=v.z<1&&(!cur||cur===d||st.r>14);d.tag.style.display=vis?'block':'none';d.tag.style.transform='translate('+((v.x*.5+.5)*innerWidth)+'px,'+((-v.y*.5+.5)*innerHeight)+'px) translate(-50%,-100%)'})}
loop();
})();
} catch (error) {
  console.error('溪北散策啟動失敗', error);
  const warning=document.createElement('p');
  warning.className='startup-error';
  warning.setAttribute('role','alert');
  warning.textContent='網站資料暫時無法載入，請確認網路連線後重新整理。';
  document.body.appendChild(warning);
}
