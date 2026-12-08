/* fruit shop builder */
/* ===== varied fruit shapes — a stall is NOT only spheres =====
   Each fruit gets the silhouette it actually has: mango is a kidney oval, apple is squat
   with a stem, leaf and top dent, papaya is a long oval, melon is a ribbed oval, pineapple
   is a tapered barrel with a spiky crown, grapes hang as a cluster, peach has a crease,
   a banana curves. Only the orange stays near-round — because an orange is. ===== */
function fMango(p,x,y,z,s,ry){const g=grp(p,x,y,z,ry||0);const b=sph(g,.085*s,L(pick(['#f2b234','#eaa324','#e8c94a','#d99a26'])),0,0,0,8);b.scale.set(.82,.72,1.28);const tip=sph(g,.02*s,L('#c47b1e'),0,-.012*s,.104*s,5);tip.scale.set(1,1,1.4);const st=cyl(g,.008*s,.01*s,.03*s,L('#5d4a22'),0,.068*s,-.02*s,5);st.rotation.x=.3;return g}
function fApple(p,x,y,z,s,ry){const g=grp(p,x,y,z,ry||0);const b=sph(g,.075*s,L(pick(['#c22e1d','#a31621','#d94a3a','#7a9a2e'])),0,0,0,8);b.scale.set(1,.88,1);const dent=sph(g,.03*s,L('#8f1d14'),0,.056*s,0,6);dent.scale.y=.4;const st=cyl(g,.006*s,.008*s,.045*s,L('#5d3a1a'),.01*s,.086*s,0,5);st.rotation.z=-.25;const lf=box(g,.046*s,.006*s,.02*s,L('#3f7a2e'),.036*s,.096*s,0);lf.rotation.z=.5;lf.rotation.y=.4;return g}
function fOrange(p,x,y,z,s){const g=grp(p,x,y,z);const b=sph(g,.072*s,L(pick(['#f28c28','#e87f1e','#f5a83d'])),0,0,0,8);b.scale.y=.92;cyl(g,.012*s,.012*s,.012*s,L('#7a9a3d'),0,.066*s,0,6);return g}
function fPeach(p,x,y,z,s,ry){const g=grp(p,x,y,z,ry||0);const b=sph(g,.07*s,L(pick(['#f2a07a','#e98a6a','#f5b88a'])),0,0,0,8);b.scale.set(1,.92,1);box(g,.006*s,.085*s,.062*s,L('#d97a52'),0,0,.048*s);cyl(g,.005*s,.006*s,.03*s,L('#5d3a1a'),0,.068*s,0,5);return g}
function fPlum(p,x,y,z,s){const g=grp(p,x,y,z);const b=sph(g,.058*s,L(pick(['#5b2a6e','#6e357f','#4a235a'])),0,0,0,9);b.scale.set(1,.92,1.08);cyl(g,.005*s,.006*s,.025*s,L('#3a2a1a'),0,.054*s,0,5);return g}
function fPapaya(p,x,y,z,s,ry){const g=grp(p,x,y,z,ry||0);const b=sph(g,.085*s,L(pick(['#e8a33d','#d98e2b','#a8b545'])),0,0,0,8);b.scale.set(.72,.72,1.55);const st=cyl(g,.01*s,.012*s,.025*s,L('#5d4a22'),0,0,.134*s,5);st.rotation.x=Math.PI/2;return g}
function fMelon(p,x,y,z,s,ry){const g=grp(p,x,y,z,ry||0);const b=sph(g,.13*s,L('#c8d48a'),0,0,0,10);b.scale.set(1.35,1,1);for(let k=0;k<2;k++){const t=tor(g,.126*s,.006*s,L('#e9f0c2'),0,0,0);t.rotation.y=k*Math.PI/3;t.scale.set(1.35,1,1)}const st=cyl(g,.012*s,.014*s,.03*s,L('#6a7a2a'),.172*s,.02*s,0,5);st.rotation.z=-.6;return g}
function fPineapple(p,x,y,z,s){const g=grp(p,x,y,z);const b=cyl(g,.062*s,.084*s,.22*s,L('#d9a441'),0,.11*s,0,10);b.scale.z=.85;for(let k=0;k<2;k++){const ring=tor(g,.07*s,.005*s,L('#a8742a'),0,(.07+k*.08)*s,0);ring.rotation.x=Math.PI/2;ring.scale.z=.85}for(let k=0;k<5;k++){const a=k/5*6.283;const lf=put(g,new T.ConeGeometry(.022*s,.13*s,4),L('#2e7d32'),Math.cos(a)*.03*s,.27*s,Math.sin(a)*.03*s);lf.rotation.z=Math.cos(a)*.5;lf.rotation.x=-Math.sin(a)*.5}put(g,new T.ConeGeometry(.024*s,.15*s,4),L('#3f9a3d'),0,.29*s,0);return g}
function fGrapes(p,x,y,z,s){const g=grp(p,x,y,z);cyl(g,.008*s,.01*s,.05*s,L('#5d4a22'),0,.09*s,0,5);const rows=[[.04,3],[-.02,2]];rows.forEach((rw,ri)=>{for(let k=0;k<rw[1];k++)sph(g,.028*s,L(ri%2?'#6e357f':'#8aa83d'),(k-(rw[1]-1)/2)*.05*s,rw[0]*s,(ri%2)*.02*s,5)});return g}
function fBanana(p,x,y,z,s,ry){const g=grp(p,x,y,z,ry||0);const b=tor(g,.085*s,.02*s,L('#f2c230'),0,0,0,Math.PI*1.15);b.rotation.z=.6;const st=cyl(g,.008*s,.01*s,.03*s,L('#6a7a2a'),.07*s,.062*s,0,5);st.rotation.z=-.5;return g}
function fruitByType(p,type,x,y,z,s,ry){if(type==='mango')return fMango(p,x,y,z,s,ry);if(type==='apple')return fApple(p,x,y,z,s,ry);if(type==='orange')return fOrange(p,x,y,z,s);if(type==='peach')return fPeach(p,x,y,z,s,ry);if(type==='plum')return fPlum(p,x,y,z,s);if(type==='papaya')return fPapaya(p,x,y,z,s,ry);if(type==='grapes')return fGrapes(p,x,y,z,s);if(type==='banana')return fBanana(p,x,y,z,s,ry);if(type==='pineapple')return fPineapple(p,x,y,z,s);return fOrange(p,x,y,z,s)}
const FRUIT_TYPES=['mango','apple','orange','papaya','peach','plum','grapes','pineapple'];
/* ===== FRUIT builder =====
   v.front: 'glass'|'open'  v.hero: 'mango'|'apple'  v.display: 'crates'|'shelves'  v.extra: 'scale'|'board'  v.fixture: 'tubes'|'bulb'
   Signature silhouette: the stepped fruit pyramid on the hero crate, colour visible from down the lane. */
function buildFruit(s,root,anim){const v=s.v;const FC={mango:'#f2b234',apple:'#c22e1d',orange:'#f28c28'};
 shopShell(root,s,{wall:'#e6e0c8',wallSide:'#ddd2ac',floor:'#8f8262',skirt:'#57503a',ceil:'#d8d0ae'});
 tpl(root,6.7,1.5,signTex(s,'Chaunsa  ·  Kinnow  ·  Apple  ·  Banana  ·  Grapes'),0,3.48,.24);
 if(v.front==='glass')glassFront(root,{tint:'#fef9c3',frame:'#3f6212',door:'#365314'});
 else{openFront(root,s);for(const sx of [-2.95,2.95]){box(root,.07,2.12,.07,L('#5d4a22'),sx,1.56,.08);bananaBunch(root,sx,2.32,.16)}}
 const pd=heroPlinth(root,-1.95,-.55,{style:'dark'});
 box(pd,.62,.24,.46,L('#a5824f'),0,1.14,0);box(pd,.62,.05,.46,L('#8a6a3c'),0,1.28,0);
 {let fy=1.38;for(let lv=0;lv<3;lv++){const n=3-lv;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const fx=(i-(n-1)/2)*.17,fz=(j-(n-1)/2)*.17;if(v.hero==='mango')fMango(pd,fx,fy,fz,1,rr(-.5,.5));else fApple(pd,fx,fy,fz,1,rr(-.4,.4))}fy+=.115}
  fMelon(root,-2.85,.26,-.15,1.15,0);fPineapple(root,-1.12,.1,.58,1);fPineapple(root,-.88,.1,.4,.85);fPapaya(root,-2.62,.17,.62,1,.7)}
 const cone=new T.Mesh(new T.ConeGeometry(.55,1.15,14,1,true),new T.MeshBasicMaterial({color:'#ffedb8',transparent:true,opacity:.08,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));cone.position.set(-1.95,2.2,-.55);root.add(cone);
 const ct=counterBase(root,s,{front:'#6a4a22',top:'#a5824f'});
 {const CTYPES=['mango','apple','papaya'];for(let i=0;i<3;i++){box(ct,.4,.16,.34,L('#a5824f'),-1.2+i*.5,1.06,.02);for(let k=0;k<3;k++)fruitByType(ct,CTYPES[i],-1.3+i*.5+k*.13,1.19,.02,.72,rr(-.5,.5))}}
 for(let i=0;i<3;i++)box(ct,.16,.2,.02,L('#f5efe0'),.75+i*.05,1.1,-.1+i*.06);
 box(ct,.38,.22,.28,L('#2b2b2b'),1.3,1.12,-.1);box(ct,.28,.1,.02,E('#bef264'),1.3,1.19,-.0);
 person(root,.6,0,-2.45,0,{cloth:'#ece0c6',shade:'#d9c8a4',cap:'#f5efe0',beard:true});
 person(root,1.55,0,-.78,Math.PI,{cloth:'#c95a7a',shade:'#a84a64'});box(root,.2,.26,.03,L('#f5efe0'),1.34,.92,-1.06);
 bananaBunch(root,-2.9,2.62,-3.4);cyl(root,.008,.008,1.1,L('#444444'),-2.9,3.3,-3.4,4);
 const bk=grp(root,0,0,-3.98);
 if(v.display==='crates'){for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=-2.45+c*1.62,y=.32+r*.5,tp=FRUIT_TYPES[(r*4+c)%FRUIT_TYPES.length];box(bk,1.45,.44,.55,L('#a5824f'),x,y,.0);box(bk,1.45,.06,.55,L('#8a6a3c'),x,y+.22,0);if(tp==='pineapple'){for(let k=0;k<3;k++)fPineapple(bk,x-.4+k*.4,y+.25,-.02,.9)}else if(tp==='papaya'){fMelon(bk,x-.32,y+.34,0,.85,rr(0,1));fPapaya(bk,x+.4,y+.29,0,.85,rr(-.4,.4))}else for(let k=0;k<3;k++)fruitByType(bk,tp,x-.32+k*.32,y+.29,-.1+(k%2)*.2,1,rr(-.6,.6))}}
 else{box(bk,5.8,2.9,.08,L('#ddd2ac'),0,1.85,-.16);const rows=[.65,1.4,2.15];rows.forEach((y,ri)=>{box(bk,5.6,.05,.4,L('#6b4426'),0,y,.02);box(bk,5.4,.02,.02,E('#ffedb8'),0,y+.68,.16);for(let i=0;i<5;i++){if(rnd()<.08)continue;const x=-2.2+i*1.1+rr(-.04,.04),tp=FRUIT_TYPES[(ri*5+i)%FRUIT_TYPES.length];cyl(bk,.27,.2,.18,L('#a5824f'),x,y+.12,.02,10);if(tp==='pineapple')fPineapple(bk,x,y+.2,.02,.8);else if(tp==='papaya'){fPapaya(bk,x-.06,y+.26,.02,.85,.3);fPapaya(bk,x+.1,y+.26,-.04,.8,-.4)}else for(let k=0;k<3;k++)fruitByType(bk,tp,x-.11+(k%2)*.22,y+.27,-.05+((k/2)|0)*.13,.85,rr(-.6,.6))}})}
 if(v.extra==='scale'){const tz=grp(root,2.75,0,-1.15);cyl(tz,.035,.045,2.1,L('#5d4a22'),0,1.05,0,8);box(tz,.85,.04,.04,L(BRASS),0,2.02,0);for(const dx of [-.38,.38]){cyl(tz,.006,.006,.42,L('#8a8a8a'),dx,1.8,0,4);cyl(tz,.15,.11,.04,L(BRASS),dx,1.56,0,10)}for(let k=0;k<3;k++)sph(tz,.05,L('#f28c28'),-.38+(k-1)*.06,1.62,0,7)}
 else streetBoard(root,2.65,1.05,menuTex(s),-.22,'#4d7c0f');
 for(let s2=0;s2<2;s2++)box(root,.62,.26,.45,L('#8a6a3c'),-2.75,.13+s2*.27,1.15);
 fixture(root,v.fixture,'#ffedb8');
 return{anchor:[0,2.35,-1.55]}}
