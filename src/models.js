// 3D geometry helpers and district models; cached materials are scoped to each scene.
export function createModels(THREE, P) {
var C={};function M(c){return C[c]||(C[c]=new THREE.MeshStandardMaterial({color:c,flatShading:true,roughness:1,metalness:0}))}
function bx(g,w,h,d,c,x,y,z){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));m.position.set(x,y+h/2,z);g.add(m);return m}
function cn(g,r,h,c,x,y,z,s,sx,sz){var ge=new THREE.ConeGeometry(r,h,s||6);if(s===4)ge.rotateY(Math.PI/4);var m=new THREE.Mesh(ge,M(c));m.position.set(x,y+h/2,z);m.scale.set(sx||1,1,sz||1);g.add(m);return m}
function cy(g,rt,rb,h,c,x,y,z,s){var m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,s||6),M(c));m.position.set(x,y+h/2,z);g.add(m);return m}
function pr(g,w,h,d,c,x,y,z){var sh=new THREE.Shape([new THREE.Vector2(-w/2,0),new THREE.Vector2(w/2,0),new THREE.Vector2(0,h)]);var ge=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false});ge.translate(0,0,-d/2);var m=new THREE.Mesh(ge,M(c));m.position.set(x,y,z);g.add(m);return m}
function temple(g,x,z,s){var t=new THREE.Group();bx(t,1.5,.1,1.2,P.stone,0,0,0);bx(t,1,.45,.8,P.red,0,.1,.05);cn(t,1,.4,P.roof,0,.55,.05,4,.78,.62);bx(t,.5,.22,.4,P.red,0,.9,.05);cn(t,1,.32,P.roof,0,1.12,.05,4,.46,.38);bx(t,.22,.3,.04,P.ink,0,.1,.46);t.position.set(x,0,z);t.scale.setScalar(s||1);g.add(t);return t}
function tree(g,x,z,c,f){cy(g,.05,.07,.35,P.wood,x,0,z,5);var l=new THREE.Mesh(new THREE.IcosahedronGeometry(.32,0),M(c));l.position.set(x,.55,z);g.add(l);if(f)for(var i=0;i<4;i++){var o=new THREE.Mesh(new THREE.IcosahedronGeometry(.07,0),M(f));var a=i*1.6;o.position.set(x+Math.cos(a)*.3,.5+(i%2)*.15,z+Math.sin(a)*.3);g.add(o)}}
function pond(g,x,z,r,c){var m=cy(g,r,r,.04,c||P.water,x,0,z,8);return m}
function ic(g,r,c,x,y,z,sx,sy,sz){var m=new THREE.Mesh(new THREE.IcosahedronGeometry(r,0),M(c));m.position.set(x,y,z);m.scale.set(sx||1,sy||1,sz||1);g.add(m);return m}
function XY(g){var T='#8E3A2A',G='#D9A441',L='#E6DEC9';
 bx(g,3.4,.08,2.8,P.stone,0,0,0);bx(g,3,.08,2.4,L,0,.08,0);bx(g,1.3,.1,.3,L,0,0,1.35);bx(g,1.3,.05,.3,P.stone,0,0,1.62);
 bx(g,2,.7,1.3,P.red,0,.16,-.1);
 [-.65,-.22,.22,.65].forEach(function(x){cy(g,.06,.07,.7,T,x,.16,.72,6)});
 bx(g,.5,.5,.05,'#5A2A20',0,.16,.57);bx(g,1.7,.06,.1,G,0,.86,.72);
 cn(g,1,.5,P.roof,0,.92,-.05,4,1.8,1.3);
 [-1,1].forEach(function(a){[-1,1].forEach(function(b){cn(g,.09,.3,G,a*1.22,.9,b*.85-.05,4)})});
 bx(g,1,.4,.6,P.red,0,1.05,-.1);cn(g,1,.42,P.roof,0,1.4,-.1,4,1.15,.8);cn(g,.07,.25,G,0,1.82,-.1,5);
 cy(g,.14,.18,.22,G,0,0,2.1,6);
 [-1.2,1.2].forEach(function(x){cy(g,.02,.02,.7,P.wood,x,0,1.9,4);cy(g,.12,.12,.18,P.red,x,.7,1.9,6)});
 var s=new THREE.Group(),B='#3E4A5A';bx(s,1.1,.15,1.1,P.stone,0,0,0);bx(s,.8,.15,.8,L,0,.15,0);cn(s,.5,1,B,0,.3,0,6);cy(s,.34,.4,.25,B,0,.9,0,6);ic(s,.23,'#D9B38C',0,1.38,0);cn(s,.22,.22,G,0,1.55,0,6);bx(s,.06,1.1,.06,G,0,.35,.4);ic(s,.2,'#5E7A55',0,.38,.75,1,.5,1.3);ic(s,.08,'#5E7A55',0,.4,1.05);
 s.position.set(2.6,0,-1.2);s.scale.setScalar(1.4);g.add(s)}
function xiaying(g){XY(g);
 bx(g,.22,.1,.14,'#FFFDF6',-2.5,0,.9);cy(g,.025,.035,.3,'#FFFDF6',-2.42,.08,.9,5);bx(g,.07,.04,.07,'#D9A441',-2.38,.38,.9);bx(g,.22,.1,.14,'#FFFDF6',-2.9,0,.7)}
/* detailed spots: these later declarations replace the simple versions above */
function hall(g,k,o){o=o||{};var s=new THREE.Group(),T='#8E3A2A',G='#D9A441',L='#E6DEC9',W=o.wall||P.red;
 bx(s,3,.08,2.4,P.stone,0,0,0);bx(s,2.6,.08,2,L,0,.08,0);bx(s,1.2,.1,.3,L,0,0,1.15);bx(s,1.8,.62,1.1,W,0,.16,-.1);
 [-.55,-.18,.18,.55].forEach(function(x){cy(s,.055,.065,.62,T,x,.16,.6,6)});bx(s,.44,.44,.05,'#5A2A20',0,.16,.47);bx(s,1.5,.06,.1,G,0,.78,.62);
 cn(s,1,.45,P.roof,0,.84,-.05,4,1.6,1.1);[-1,1].forEach(function(a){[-1,1].forEach(function(b){cn(s,.08,.26,G,a*1.08,.82,b*.72-.05,4)})});
 bx(s,.9,.36,.5,W,0,.95,-.1);cn(s,1,.38,P.roof,0,1.27,-.1,4,1.02,.68);cn(s,.06,.22,G,0,1.62,-.1,5);
 s.position.set(o.x||0,0,o.z||0);s.scale.setScalar(k);g.add(s);return s}
function fruitTree(g,x,z,c,f,n){cy(g,.05,.07,.4,P.wood,x,0,z,5);ic(g,.38,c,x,.7,z);for(var i=0;i<n;i++){var a=i*2.1+x;ic(g,.1,f,x+Math.cos(a)*.3,.55+(i%2)*.2,z+Math.sin(a)*.3)}}
function madou(g){hall(g,.9,{x:0,z:-.4});[[-2,.9],[-1.4,1.8],[1.6,1.6],[2.2,.5],[-2.1,-.9],[2.1,-1]].forEach(function(p){fruitTree(g,p[0],p[1],P.field2,P.pomelo,4)});bx(g,.45,.2,.32,P.wood,.5,0,1.7);for(var i=0;i<3;i++)ic(g,.12,P.pomelo,.35+i*.17,.3,1.7)}
function xuejia(g){hall(g,.95,{x:0,z:-.7});[-.8,-.27,.27,.8].forEach(function(x){cy(g,.05,.06,.7,'#8E3A2A',x,0,1.3,6)});bx(g,1.9,.08,.14,'#D9A441',0,.7,1.3);cn(g,1,.3,P.roof,0,.78,1.3,4,1.45,.38);
 [-1,1].forEach(function(s){ic(g,.13,P.stone,s*.55,.22,1.75,1,1.1,1.3);ic(g,.09,P.stone,s*.55,.4,1.85)});
 for(var i=0;i<3;i++){var x=-1.5+i*.3;cy(g,.015,.015,1.1,P.wood,x-.45+i*.0,0,1.9+i*.2,4);bx(g,.3,.18,.02,i==1?'#D9A441':P.red,x-.3,.8,1.9+i*.2)}}
function beimen(g){var i,j;for(i=0;i<4;i++)for(j=0;j<3;j++){bx(g,.76,.05,.56,'#B9AE98',i*.8-1.2,0,j*.6-.4);bx(g,.66,.07,.46,(i+j)%2?P.salt:P.pan,i*.8-1.2,0,j*.6-.4)}
 [[0,0],[2,1],[3,2]].forEach(function(p){cn(g,.2,.25,P.salt,p[0]*.8-1.2,.07,p[1]*.6-.4,6)});
 bx(g,.8,.45,.6,P.stone,1.9,0,1.4);pr(g,.9,.35,.7,P.roof,1.9,.45,1.4);
 var w=new THREE.Group();cy(w,.04,.04,.7,P.wood,0,0,0,5).rotation.z=Math.PI/2;for(i=0;i<6;i++){var a=i/6*Math.PI*2;var b=bx(w,.07,.5,.04,P.wood,0,0,0);b.position.set(0,.2+Math.sin(a)*.25*0+0,0);b.rotation.z=a;b.position.set(0,.45+Math.cos(a)*.25*0,0)}w.position.set(-1.8,0,1.5);g.add(w);
 cy(g,.03,.03,.5,P.wood,-1.8,0,1.5,5);cy(g,.3,.3,.06,P.wood,-1.8,.45,1.5,8).rotation.z=Math.PI/2}
function qigu(g){cn(g,1.2,1.15,P.salt,.5,0,-.5,7);cn(g,.6,.7,'#E4E1D6',-.5,0,-.2,6);cn(g,.45,.5,P.salt,1.3,0,.1,6);bx(g,.3,.05,.3,P.wood,.5,1.12,-.5);cy(g,.015,.015,.4,P.wood,.5,1.15,-.5,4);bx(g,.2,.12,.02,P.red,.6,1.45,-.5);
 pond(g,-.4,1.8,1.3,P.water);for(var i=0;i<5;i++){cy(g,.015,.015,.4,P.wood,-1.1+i*.2,.04,2.2,4);cy(g,.015,.015,.4,P.wood,-1.1+i*.2,.04,2.4,4)}bx(g,1,.03,.06,P.wood,-.7,.35,2.2);bx(g,1,.03,.06,P.wood,-.7,.35,2.4);
 [[.5,2.3],[.9,1.6]].forEach(function(p){cy(g,.02,.04,.3,P.wood,p[0],.04,p[1],4);ic(g,.2,'#6F8558',p[0],.5,p[1])});
 for(var k=0;k<3;k++){var b=new THREE.Group();ic(b,.1,'#FFFDF6',0,.22,0,1.3,.8,.8);cy(b,.012,.012,.2,P.ink,0,0,0,4);bx(b,.14,.03,.07,P.ink,.15,.26,0);ic(b,.05,'#FFFDF6',.11,.3,0);b.position.set(1.4-k*.4,.05,2+k*.1);b.rotation.y=k;g.add(b)}}
function jiali(g){bx(g,2.2,.55,.9,P.brick,0,0,0);for(var i=0;i<4;i++)pr(g,.55,.3,.92,P.roof,-.82+i*.55,.55,0);bx(g,.6,.7,.7,P.brick,-.7,0,1.1);pr(g,.7,.3,.72,P.roof,-.7,.7,1.1);
 cy(g,.1,.15,1.9,P.brick,1.5,0,-.5,8);bx(g,.36,.08,.36,P.ink,1.5,1.9,-.5);bx(g,.34,.1,.34,P.stone,1.5,1.5,-.5);
 cy(g,.18,.18,.3,'#6F8FA0',1.5,.7,.9,8);cy(g,.03,.03,.7,P.wood,1.35,0,.9,4);cy(g,.03,.03,.7,P.wood,1.65,0,.9,4);
 bx(g,3.2,.03,.06,P.ink,-.2,0,2);bx(g,3.2,.03,.06,P.ink,-.2,0,2.25);for(var j=0;j<9;j++)bx(g,.05,.02,.34,P.wood,-1.7+j*.35,0,2.12);
 var t=new THREE.Group();bx(t,.55,.22,.28,P.ink,0,.08,0);cy(t,.12,.12,.34,P.ink,.1,.1,0,8).rotation.z=Math.PI/2;cy(t,.05,.04,.22,P.ink,.28,.3,0,6);bx(t,.22,.2,.28,P.red,-.2,.3,0);bx(t,.6,.04,.34,P.roof,-.2,.5,0);t.position.set(.5,.0,2.12);g.add(t)}
function guantian(g){pond(g,0,0,1.7,P.water);for(var i=0;i<26;i++){var a=i*2.4,r=.2+((i*37)%10)/10*1.4;var l=cy(g,.2,.2,.02,i%3?P.field2:'#7F9A66',Math.cos(a)*r,.04,Math.sin(a)*r,6);l.rotation.y=i}
 var b=cy(g,.38,.28,.16,P.wood,.5,.04,.4,8);for(var k=0;k<4;k++)ic(g,.07,'#5B3D4A',.4+k*.08,.28,.4+(k%2)*.1);
 var j=new THREE.Group();ic(j,.07,'#8C6A4A',0,.1,0,1.4,.9,.9);ic(j,.04,'#FFFDF6',.08,.16,0);cy(j,.01,.01,.12,P.ink,0,0,0,4);bx(j,.3,.02,.03,P.ink,-.22,.1,0);j.position.set(-.6,.08,-.5);g.add(j);
 for(var s=0;s<5;s++){bx(g,.18,.04,.18,P.field3,-1.7+s*.2,0,1.9)}}
function houbi(g){var B=['#B26A4E','#D4C3A0','#9C5A44','#C8B48C'];for(var i=0;i<4;i++){var x=-1.5+i*.8,h=.55+(i%2)*.15;bx(g,.76,h,.8,B[i],x,0,-.5);bx(g,.76,.08,.82,P.stone,x,h,-.5);if(i%2)cn(g,.2,.15,P.stone,x,h+.08,-.5,4);[-.2,.2].forEach(function(d){bx(g,.1,.16,.02,P.ink,x+d,.3,-.09)});bx(g,.24,.28,.02,P.ink,x,0,-.09)}
 for(var j=0;j<4;j++){var x2=-1.5+j*.8,h2=.5+(j%3)*.1;bx(g,.76,h2,.8,B[(j+2)%4],x2,0,1.2);bx(g,.76,.08,.82,P.stone,x2,h2,1.2);bx(g,.24,.28,.02,P.ink,x2,0,.79)}
 bx(g,3.4,.02,.9,'#CDBF9F',-.1,0,.35);
 bx(g,1.3,.03,.9,P.stone,0,0,2.2);for(var k=0;k<6;k++)bx(g,.05,.1,.05,'#C9B04E',-.55+k*.2,0,2.2);
 cy(g,.015,.015,.5,P.wood,2.4,0,1.7,4);bx(g,.4,.015,.015,P.wood,2.4,.35,1.7);cn(g,.16,.12,P.wood,2.4,.5,1.7,6);ic(g,.07,'#D9B38C',2.4,.45,1.7)}
function baihe(g){pond(g,0,0,1.7,P.water);bx(g,.4,.04,2.6,P.wood,-1.9,0,0);var i;for(i=0;i<10;i++)bx(g,.45,.02,.12,P.wood,-.6,.05,-1.2+i*.28);
 for(i=0;i<16;i++){var a=i*2.1,r=.15+((i*29)%10)/10*1.3;if(Math.abs(Math.cos(a)*r+.6)<.3)continue;var x=Math.cos(a)*r,z=Math.sin(a)*r;cy(g,.015,.015,.4,'#6F8558',x,.02,z,4);cy(g,.3,.3,.03,i%2?P.field2:'#7F9A66',x,.04,z,7);
 if(i%3==0){cy(g,.015,.015,.6,'#6F8558',x+.2,.02,z+.1,4);cn(g,.12,.1,P.lotus,x+.2,.62,z+.1,7);cn(g,.07,.1,'#F2D9D4',x+.2,.66,z+.1,6)}else if(i%3==1){cy(g,.012,.012,.5,'#6F8558',x-.2,.02,z,4);cn(g,.05,.14,P.lotus,x-.2,.52,z,5)}}}
function dongshan(g){var r=[1.5,1.1,.7],h=[.45,.4,.45],y=0,i,k;for(i=0;i<3;i++){cy(g,r[i]*.9,r[i],h[i],i%2?'#8DA06F':P.hill,0,y,0,8);y+=h[i]}
 for(i=0;i<3;i++)for(k=0;k<7-i*2;k++){var a=k/(7-i*2)*Math.PI*2+i;var rr=r[i]*.72;var yy=i==0?.45:i==1?.85:1.3;if(i==2)rr=.35;var sx=Math.cos(a)*rr,sz=Math.sin(a)*rr;ic(g,.13,'#5F7A4C',sx,yy+.08,sz,1,.8,1);ic(g,.035,'#B4433C',sx+.06,yy+.15,sz+.05)}
 bx(g,.7,.4,.5,P.stone,.1,1.35,0);pr(g,.8,.3,.52,P.wood,.1,1.75,0);bx(g,.1,.3,.1,P.brick,.35,1.75,-.1);bx(g,.16,.16,.02,P.ink,.1,1.4,.26);
 cy(g,.015,.015,.5,P.wood,-.5,1.35,.3,4);cy(g,.1,.08,.12,'#FFFDF6',-.5,1.8,.3,7);bx(g,.05,.07,.02,'#FFFDF6',-.38,1.82,.3)}
return { M, bx, cn, cy, pr, temple, tree, pond, ic, xiaying, madou, xuejia, beimen, qigu, jiali, guantian, houbi, baihe, dongshan };
}
