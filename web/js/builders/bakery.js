/* bakery shop builder */
/* ===== realistic cakes — layered sponge, cream band, glaze drip, piping and real toppings.
   A cake is NOT a plain cylinder: it has a plate, two sponge layers split by a cream band,
   a domed glaze cap whose drips run unevenly down the side, piped rosettes, and a topping
   with stems / leaves / shards — so it reads as a cake from Near and from the street. ===== */
function cherryOn(p,x,y,z,s){sph(p,.032*s,L('#a31621'),x,y,z,8);const st=cyl(p,.004*s,.004*s,.05*s,L('#4a2c14'),x+.015*s,y+.04*s,z,4);st.rotation.z=-.5;sph(p,.011*s,L('#e86a7a'),x-.013*s,y+.013*s,z+.013*s,5)}
function strawberryOn(p,x,y,z,s){const b=sph(p,.034*s,L('#d9232e'),x,y,z,8);b.scale.set(1,1.25,1);cyl(p,.02*s,.007*s,.02*s,L('#2e7d32'),x,y+.046*s,z,6);for(let k=0;k<4;k++)sph(p,.005*s,L('#ffe9a8'),x+rr(-.018,.018)*s,y+rr(-.02,.02)*s,z+.03*s,4)}
function cakeTier(p,x,y,z,r,h,body,glaze,deco){const g=grp(p,x,y,z);
 cyl(g,r*1.2,r*1.24,.025,L('#e8e2d2'),0,.012,0,14);
 cyl(g,r,r*1.05,h,L(body),0,.025+h/2,0,16);
 cyl(g,r*1.012,r*1.012,h*.15,L('#fff6e8'),0,.025+h*.44,0,16);
 cyl(g,r*1.02,r*1.02,h*.09,L(body),0,.025+h*.8,0,16);
 const cap=sph(g,r*.98,L(glaze),0,.025+h,0,14);cap.scale.y=.26;
 cyl(g,r*1.03,r*1.03,.034,L(glaze),0,.02+h-.014,0,16);
 for(let k=0;k<9;k++){const a=k/9*Math.PI*2+((k*29)%7)*.05,len=h*(.26+((k*37)%5)*.1),dx=Math.cos(a)*r*1.015,dz=Math.sin(a)*r*1.015;cyl(g,.015,.012,len,L(glaze),dx,.02+h-len/2,dz,5);sph(g,.015,L(glaze),dx,.02+h-len,dz,5)}
 for(let k=0;k<10;k++){const a=k/10*Math.PI*2;sph(g,.019,L('#fffaf0'),Math.cos(a)*r*.8,.045+h+.012,Math.sin(a)*r*.8,6);sph(g,.017,L('#fffaf0'),Math.cos(a)*r*.93,.042,Math.sin(a)*r*.93,6)}
 if(deco==='cherry'){for(let k=0;k<5;k++){const a=k/5*Math.PI*2;cherryOn(g,Math.cos(a)*r*.5,.055+h+.02,Math.sin(a)*r*.5,1)}cherryOn(g,0,.055+h+.02,0,1.15)}
 else if(deco==='berry'){for(let k=0;k<4;k++){const a=k/4*Math.PI*2+.4;strawberryOn(g,Math.cos(a)*r*.55,.05+h+.02,Math.sin(a)*r*.55,1)}}
 else if(deco==='sprinkle'){for(let k=0;k<14;k++){const sp=box(g,.028,.006,.008,L(pick(['#e2543e','#2456a6','#f2c230','#2e9e5b','#c95a7a'])),rr(-r*.6,r*.6),.05+h+.024,rr(-r*.6,r*.6));sp.rotation.y=rr(0,3)}for(let k=0;k<3;k++){const ch=box(g,.05,.075,.008,L('#3a2114'),(k-1)*r*.35,.095+h,(k%2)*.05);ch.rotation.z=(k-1)*.35;ch.rotation.x=-.3}}
 else if(deco==='nut'){for(let k=0;k<7;k++){const a=k/7*Math.PI*2;const n=sph(g,.02,L('#c9a06a'),Math.cos(a)*r*.6,.05+h+.018,Math.sin(a)*r*.6,6);n.scale.y=.7}}
 return g}
function realisticCake(p,x,y,z,s,body,glaze,deco){const g=grp(p,x,y,z);g.scale.setScalar(s);cakeTier(g,0,0,0,.3,.2,body,glaze,deco);return g}
/* lean shelf/case cake — same read (plate, sponge, cream band, domed glaze, drips, one topping) at a fraction of the triangles, so a case of twelve stays in budget */
function miniCake(p,x,y,z,s,body,glaze,deco){const g=grp(p,x,y,z);g.scale.setScalar(s);
 cyl(g,.34,.36,.022,L('#e8e2d2'),0,.011,0,10);cyl(g,.29,.31,.15,L(body),0,.095,0,12);cyl(g,.30,.30,.028,L('#fff6e8'),0,.115,0,12);
 const cap=sph(g,.28,L(glaze),0,.175,0,8);cap.scale.y=.3;cyl(g,.305,.305,.03,L(glaze),0,.165,0,12);
 for(let k=0;k<6;k++){const a=k/6*Math.PI*2+.3,len=.05+((k*37)%3)*.02,dx=Math.cos(a)*.295,dz=Math.sin(a)*.295;cyl(g,.014,.011,len,L(glaze),dx,.165-len/2,dz,4)}
 if(deco==='cherry')cherryOn(g,0,.205,0,.9);else if(deco==='berry')strawberryOn(g,0,.20,0,.9);
 else if(deco==='sprinkle'){for(let k=0;k<8;k++){const sp=box(g,.026,.006,.008,L(pick(['#e2543e','#2456a6','#f2c230','#2e9e5b'])),rr(-.16,.16),.205,rr(-.16,.16));sp.rotation.y=rr(0,3)}}
 else{for(let k=0;k<5;k++){const a=k/5*Math.PI*2;const n=sph(g,.018,L('#c9a06a'),Math.cos(a)*.17,.20,Math.sin(a)*.17,5);n.scale.y=.7}}
 return g}
function twoTierCake(p,x,y,z){const g=grp(p,x,y,z);cakeTier(g,0,0,0,.3,.19,'#f3d9c8','#c95a7a','cherry');cakeTier(g,0,.245,0,.205,.155,'#fff6e8','#7a3b1e','berry');return g}
/* ===== BAKERY builder =====
   v.front: 'glass'|'open'  v.hero: 'cake'|'bread'  v.display: 'shelves'|'case'  v.extra: 'tins'|'crates'  v.fixture: 'tubes'|'bulb'
   Signature silhouette: the two-tier cake under its glass dome, lit on the plinth — plus the oven's orange glow at the back. */
function buildBakery(s,root,anim){const v=s.v;
 shopShell(root,s,{wall:'#eeddc0',wallSide:'#e6d2ac',floor:'#96754e',skirt:'#5d4630',ceil:'#e0cba0'});
 tpl(root,6.7,1.5,signTex(s,'Birthday cakes  ·  Rusk  ·  Biscuits  ·  Fresh bread'),0,3.48,.24);
 if(v.front==='glass')glassFront(root,{tint:'#ffe9c9',frame:'#78350f',door:'#92400e'});
 else{openFront(root,s);for(const sx of [-2.9,2.9]){box(root,.03,.22,.03,L('#78350f'),sx,2.92,.1);cyl(root,.17,.17,.11,L(sx<0?'#c0392b':'#2456a6'),sx,2.72,.1,12)}}
 const pd=heroPlinth(root,-1.95,-.55,{style:'marble'});
 if(v.hero==='cake'){twoTierCake(pd,0,1.03,0);cyl(pd,.37,.37,.62,Gl('#fff7e6'),0,1.36,0,14);sph(pd,.04,L(BRASS),0,1.7,0,8);box(pd,.3,.05,.24,L('#7f1d1d'),.02,.99,.17)}
 else{const bs=grp(pd,0,1.02,0);cyl(bs,.33,.26,.22,L('#a5824f'),0,.11,0,12);for(let i=0;i<5;i++){const lf=sph(bs,.11,L('#d9a45e'),-.16+(i%3)*.16,.26,-.08+((i/3)|0)*.16,8);lf.scale.set(1.4,.72,1)}box(pd,.34,.05,.26,L('#7f1d1d'),.05,.99,.16)}
 const cone=new T.Mesh(new T.ConeGeometry(.55,1.15,14,1,true),new T.MeshBasicMaterial({color:'#ffdfae',transparent:true,opacity:.08,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));cone.position.set(-1.95,2.2,-.55);root.add(cone);
 const ov=grp(root,2.85,0,-3.55);box(ov,.95,1.15,.7,L('#3a3230'),0,.58,0);box(ov,.62,.42,.03,E('#ff7a26'),0,.62,.36);box(ov,.7,.08,.75,L('#2b2b2e'),0,1.19,0);cyl(ov,.07,.07,.8,L('#4a4442'),-.3,1.6,-.1,8);
 const ct=counterBase(root,s,{front:'#78350f',top:'#f4eee0',band:true});
 box(ct,1.5,.28,.48,Gl('#fff7e6'),-.65,1.13,0);
 for(let i=0;i<4;i++){const px=-1.25+i*.4;cyl(ct,.13,.14,.035,L('#e8e2d2'),px,1.02,.02,10);cyl(ct,.11,.12,.07,L(pick(['#f6e3c2','#e8a0b4','#d9a45e','#f8fafc'])),px,1.07,.02,10);const dz1=box(ct,.16,.008,.02,L('#fffaf0'),px,1.115,.02);dz1.rotation.y=.5;const dz2=box(ct,.16,.008,.02,L('#fffaf0'),px,1.115,.02);dz2.rotation.y=-.5;if(i%2)cherryOn(ct,px,1.14,.02,.85);else strawberryOn(ct,px,1.135,.02,.85)}
 box(ct,.4,.22,.3,L('#2b2b2b'),.95,1.12,0);box(ct,.3,.1,.02,E('#ffdfae'),.95,1.2,.16);
 for(let i=0;i<3;i++)packet(ct,.45+i*.19,1.0,.12,.15,.24,pick(['#c0392b','#2456a6','#e8a812']),i===1?.07:0);
 person(root,.6,0,-2.45,0,{cloth:'#f5efe0',shade:'#e0d3b2',cap:'#ffffff',apron:'#7a4a28'});
 person(root,1.55,0,-.78,Math.PI,{cloth:'#79a85e',shade:'#5f8a48'});box(root,.3,.09,.24,L('#f6e3c2'),1.33,1.0,-1.06);
 chaiGlass(root,-.5,1.0,-1.35,true);
 const bk=grp(root,-.4,0,-3.98);
 if(v.display==='shelves'){box(bk,5.2,2.9,.08,L('#e6d2ac'),0,1.85,-.16);const rows=[.6,1.3,2.0,2.65];const CAKESETS=[['#f3d9c8','#c95a7a','cherry'],['#fff6e8','#7a3b1e','sprinkle'],['#f8e8ee','#8a5a30','nut'],['#f6e3c2','#c22e1d','berry']];rows.forEach((y,ri)=>{box(bk,5.0,.05,.36,L('#8a5a30'),0,y,.02);box(bk,4.8,.02,.02,E('#ffdfae'),0,y+.6,.16);for(let i=0;i<6;i++){if(rnd()<.09)continue;const x=-2.05+i*.82+rr(-.03,.03);if(ri===2&&i%2===0){const cs=CAKESETS[(i/2+ri)%4];miniCake(bk,x,y+.03,.02,.62,cs[0],cs[1],cs[2])}else if(ri%2===0){const lf=sph(bk,.11,L(pick(['#d9a45e','#c98d4b','#e8c98a'])),x,y+.13,.02,8);lf.scale.set(1.4,.72,1);for(let sc=0;sc<3;sc++){const cut=box(bk,.1,.008,.012,L('#b57a36'),x-.05+sc*.05,y+.19,.1);cut.rotation.y=sc*.4}}else box(bk,.4,.32,.22,L(pick(['#c0392b','#2456a6','#e8a812','#1e6e46'])),x,y+.2,.02)}})}
 else{box(bk,5.2,2.6,.5,L('#8a5a30'),0,1.5,-.05);box(bk,5.1,2.4,.06,Gl('#fff7e6'),0,1.55,.24);const CASESETS=[['#f3d9c8','#c95a7a','cherry'],['#fff6e8','#7a3b1e','berry'],['#f8e8ee','#b57a36','nut'],['#f6e3c2','#5b8a3c','sprinkle'],['#efe0f0','#6e357f','cherry'],['#fff6e8','#c22e1d','berry'],['#f3d9c8','#7a3b1e','nut'],['#f8fafc','#c95a7a','sprinkle'],['#f6e3c2','#8a5a30','cherry'],['#fff6e8','#2456a6','berry'],['#f8e8ee','#c47b33','nut'],['#efe0f0','#a31621','sprinkle']];let ci=0;for(const y of [.85,1.55,2.25]){box(bk,4.9,.04,.4,L('#a06a38'),0,y-.25,.05);for(let i=0;i<4;i++){ci++;if(rnd()<.08)continue;const x=-1.8+i*1.2+rr(-.04,.04);const cs=CASESETS[ci%CASESETS.length];miniCake(bk,x,y-.21,.05,.68,cs[0],cs[1],cs[2]);box(bk,.2,.045,.01,L('#fef3c7'),x,y-.02,.22)}}}
 if(v.extra==='tins'){for(let i=0;i<3;i++)cyl(root,.19,.19,.24,L(['#c0392b','#2456a6','#e8a812'][i]),2.7,.12+i*.25,1.0,12);pchair(root,-2.75,1.15,.4,'#b45309')}
 else{for(let s2=0;s2<2;s2++){box(root,.62,.26,.45,L('#b3402e'),2.7,.13+s2*.27,1.0);if(s2===1)for(let i=0;i<3;i++){const lf=sph(root,.11,L('#d9a45e'),2.52+i*.18,.45,.95,8);lf.scale.set(1.4,.72,1)}}}
 fixture(root,v.fixture,'#ffdfae');
 return{anchor:[0,2.35,-1.55]}}
