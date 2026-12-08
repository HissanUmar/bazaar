/* cloth shop builder */
/* ===== CLOTH builder =====
   v.front: 'glass'|'open'  v.hero: 'suit'|'bolts'  v.display: 'bolts'|'suits'  v.extra: 'rolls'|'board'  v.fixture: 'tubes'|'bulb'
   Signature silhouette: the dressed suit on its stand (or the rainbow bolt pyramid) under the hero light. */
function buildCloth(s,root,anim){const v=s.v;
 shopShell(root,s,{wall:'#e8dcc8',wallSide:'#dfd0b4',floor:'#8a7358',skirt:'#54432e',ceil:'#dccbaa'});
 tpl(root,6.7,1.5,signTex(s,'Lawn  ·  Cotton  ·  Chiffon  ·  Boski  ·  Stitching'),0,3.48,.24);
 if(v.front==='glass')glassFront(root,{tint:'#e9f2e4',frame:'#4a2c1a',door:'#5f1f2e'});
 else{openFront(root,s);for(const sx of [-2.95,2.95]){box(root,.07,2.12,.07,L('#4a2c1a'),sx,1.56,.08);box(root,.52,.85,.03,L(sx<0?'#c0392b':'#2456a6'),sx,1.95,.13);box(root,.52,.12,.035,L('#f5efe0'),sx,2.32,.13)}}
 const pd=heroPlinth(root,-1.95,-.55,{style:'dark'});
 if(v.hero==='suit'){const st=grp(pd,0,1.0,0);cyl(st,.16,.19,.04,L('#334155'),0,.02,0,10);cyl(st,.02,.02,.95,L(STEEL),0,.5,0,6);box(st,.56,.64,.07,L('#2456a6'),0,.82,.02);box(st,.56,.09,.075,L('#f5efe0'),0,1.12,.02);for(const sx of [-1,1]){const sl=box(st,.11,.38,.06,L('#2456a6'),sx*.34,.88,.02);sl.rotation.z=sx*.22}const dp=box(st,.3,.55,.04,L('#c0392b'),.16,.66,.07);dp.rotation.z=.12;box(st,.13,.05,.012,L('#fef3c7'),-.1,.5,.06)}
 else{let by=1.1;for(let lv=0;lv<3;lv++){const n=3-lv;for(let i=0;i<n;i++){const b=cyl(pd,.085,.085,.8,L(pick(['#c0392b','#2456a6','#1e6e46','#e8a812','#7a3a6e','#e07b24'])),(i-(n-1)/2)*.19,by,0,10);b.rotation.z=Math.PI/2}by+=.18}box(pd,.34,.05,.26,L('#7f1d1d'),0,1.0,.18)}
 const cone=new T.Mesh(new T.ConeGeometry(.55,1.15,14,1,true),new T.MeshBasicMaterial({color:'#ffe9c4',transparent:true,opacity:.08,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));cone.position.set(-1.95,2.2,-.55);root.add(cone);
 const ct=counterBase(root,s,{front:'#5f1f2e',top:'#e9e2d2',band:true});
 box(ct,.95,.03,.5,L('#1e6e46'),-.65,1.02,0);const roll=cyl(ct,.07,.07,.55,L('#1e6e46'),-1.2,1.06,0,10);roll.rotation.x=Math.PI/2;
 box(ct,.5,.012,.04,L('#f6c453'),.3,1.0,.2);tor(ct,.045,.008,L(STEEL),.78,1.02,.1);tor(ct,.045,.008,L(STEEL),.88,1.02,.1);
 box(ct,.38,.22,.28,L('#2b2b2b'),.5,1.12,-.12);box(ct,.28,.1,.02,E('#f7ead2'),.5,1.19,-.02);
 for(let i=0;i<3;i++)box(ct,.34,.18,.26,L(pick(['#dbeafe','#fee2e2','#dcfce7'])),1.25,1.1+i*.19,-.05);
 person(root,.6,0,-2.45,0,{cloth:'#ece0c6',shade:'#d9c8a4',cap:'#f5efe0',beard:true});
 person(root,1.55,0,-.78,Math.PI,{cloth:'#b5546a',shade:'#96455a'});box(root,.34,.1,.26,L('#2456a6'),1.33,1.0,-1.06);
 const bk=grp(root,0,0,-3.98);
 if(v.display==='bolts'){box(bk,5.8,2.9,.08,L('#dfd0b4'),0,1.85,-.16);const rows=[.6,1.25,1.9,2.55];rows.forEach((y,ri)=>{box(bk,5.6,.05,.36,L('#6b4426'),0,y,.02);box(bk,5.4,.02,.02,E('#f7ead2'),0,y+.58,.16);for(let i=0;i<7;i++){if(rnd()<.08)continue;const x=-2.55+i*.85+rr(-.03,.03);if(i%3===2){for(let k=0;k<3;k++)box(bk,.5,.13,.3,L(pick(['#f5efe0','#dbeafe','#fee2e2'])),x,y+.12+k*.14,.02)}else{const b=cyl(bk,.078,.078,.62,L(pick(['#c0392b','#2456a6','#1e6e46','#e8a812','#e07b24','#7a3a6e','#c95a7a'])),x,y+.13,.02,10);b.rotation.z=Math.PI/2}}})}
 else{box(bk,5.8,2.9,.08,L('#dfd0b4'),0,1.85,-.16);const rail=cyl(bk,.025,.025,5.4,L(STEEL),0,2.5,.05,8);rail.rotation.z=Math.PI/2;for(let i=0;i<6;i++){if(rnd()<.07)continue;const x=-2.4+i*.95+rr(-.03,.03);box(bk,.5,.88,.05,L(pick(['#c0392b','#2456a6','#1e6e46','#e8a812','#c95a7a','#e07b24'])),x,1.95,.06);box(bk,.2,.7,.04,L(pick(['#f5efe0','#f6c453','#7dd3fc'])),x+.32,1.9,.06)}box(bk,5.6,.05,.36,L('#6b4426'),0,.6,.02);for(let i=0;i<6;i++){if(rnd()<.08)continue;const x=-2.3+i*.92;for(let k=0;k<3;k++)box(bk,.48,.12,.3,L(pick(['#f5efe0','#dbeafe','#fee2e2','#dcfce7'])),x,.72+k*.13,.02)}}
 if(v.extra==='rolls'){const cr=grp(root,2.7,0,1.0);box(cr,.62,.3,.46,L('#8a5a30'),0,.15,0);for(let i=0;i<5;i++)cyl(cr,.065,.065,1.05,L(pick(['#c0392b','#2456a6','#1e6e46','#e8a812','#c95a7a'])),-.22+(i%3)*.22,.82,-.11+((i/3)|0)*.22,8)}
 else streetBoard(root,2.65,1.05,menuTex(s),-.22,'#5f1f2e');
 fixture(root,v.fixture,'#f7ead2');
 return{anchor:[0,2.35,-1.55]}}
