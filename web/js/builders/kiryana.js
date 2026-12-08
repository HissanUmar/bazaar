/* kiryana shop builder */
/* ===== KIRYANA builder ===== */
function buildKiryana(s,root){const v=s.v,W=7;
 box(root,W,.06,4.4,L(v.rack==='wood'?'#cdbf9f':'#d9dcde'),0,.03,-2.1);box(root,W,3.9,.15,L(v.rack==='wood'?'#e9dcc0':'#eef1f3'),0,1.95,-4.2);
 for(const x of [-W/2,W/2])box(root,.15,3.9,4.2,L(v.rack==='wood'?'#e2d2b2':'#e4e8eb'),x,1.95,-2.1);box(root,W,.14,4.4,L('#d8c8a4'),0,3.86,-2.1);
 const dk=v.rack==='wood'?'#7a4a28':'#2c3e50';box(root,.55,3.9,.4,L(dk),-W/2+.27,1.95,0);box(root,.55,3.9,.4,L(dk),W/2-.27,1.95,0);box(root,W,.85,.4,L(s.color),0,3.48,0);
 tpl(root,6.6,1.55,signTex(s,v.rack==='wood'?'Rozana soda  ·  Dal  ·  Chawal  ·  Masalay':'Cold drinks  ·  Dairy  ·  Bakery  ·  Daily needs'),0,3.48,.21);box(root,W,.3,.42,L('#8a5a30'),0,.15,0);
 const alu=L('#3a4046');for(const [cx,w] of [[-2.05,2.3],[.35,2.3]]){put(root,new T.PlaneGeometry(w,2.55),Gl('#cfe4ea'),cx,1.6,.02);box(root,w,.07,.09,alu,cx,2.9,.02);box(root,w,.07,.09,alu,cx,.32,.02);box(root,.07,2.6,.09,alu,cx-w/2,1.6,.02);box(root,.07,2.6,.09,alu,cx+w/2,1.6,.02)}
 box(root,.08,2.9,.1,alu,1.55,1.75,.02);box(root,.08,2.9,.1,alu,3.18,1.75,.02);const door=box(root,1.45,2.7,.06,L('#5d3a1e'),2.95,1.7,-.85);door.rotation.y=.9;
 {const aw=new T.Mesh(new T.PlaneGeometry(7.2,1.4,10,1),new T.MeshLambertMaterial({map:stripeTex(v.awning,'#f3e3c2'),side:T.DoubleSide}));aw.position.set(0,3.3,.85);aw.rotation.x=-.5;root.add(aw)}
 // shelves: 3 rows x 4 = 12 pieces
 const cab=grp(root,0,0,-3.95),rack=v.rack==='wood'?L(W1):L('#9aa3ab');box(cab,6.2,3,.08,v.rack==='wood'?L(W2):L('#c9ced3'),0,1.95,-.18);
 for(let b=0;b<=3;b++)box(cab,.08,3,.4,rack,-3.1+b*2.07,1.95,.04);const rows=[.6,1.25,1.9,2.55];box(cab,6.3,.3,.44,rack,0,.3,.04);
 rows.forEach((y,ri)=>{box(cab,6.1,.06,.4,rack,0,y,.04);box(cab,5.8,.02,.03,E(v.fixture==='bulb'?'#ffd9a0':'#eef8ff'),0,y+.6,.22);
  for(let i=0;i<7;i++){if(rnd()<.08)continue;const x=-2.7+i*.9+rr(-.06,.06),top=y+.03;
   if(v.rack==='wood'){if(ri>=2)jar(cab,x,top,.06,.36,pick(['#e8a812','#c22e1d','#3f7a2e','#8a4b12']),pick(LIDS));else if(ri===1)(i%2?dabba(cab,x,top,.06,.4,pick(LIDS)):packet(cab,x,top,.06,.28,.44,pick(['#c0392b','#e07b24','#1e6e46','#2456a6']),i===2?-.1:0));else bottle(cab,x,top,.06,.5,pick(['#b8860b','#7a4b12','#8a1f1f']))}
   else{if(ri>=2)packet(cab,x,top,.06,.3,.42,pick(['#e74c3c','#f1c40f','#3498db','#2ecc71']));else if(ri===1){for(let k=0;k<2;k++)bottle(cab,x-.12+k*.24,top,.06,.5,pick(['#c0392b','#1a1a1a','#e67e22']))}else box(cab,.42,.32,.3,L(pick(['#f5f5f5','#e8d9b0','#d4e6f1'])),x,top+.18,.06)}}});
 // wall clock, calendar, side shelf, hanging strips
 {const ck=grp(root,-1.2,3.35,-4.1);cyl(ck,.16,.16,.04,L('#f5f0e6'),0,0,0,14).rotation.x=Math.PI/2;tor(ck,.16,.015,L('#2b2b2b'),0,0,.02);box(ck,.01,.11,.01,L('#111'),0,.04,.03);box(ck,.08,.01,.01,L('#111'),.03,0,.03)}
 box(root,.36,.5,.01,L('#f5edd8'),1.4,3.2,-4.1);box(root,.36,.2,.012,L(s.color),1.4,3.35,-4.09);
 {const ss=grp(root,-3.3,0,-2.2);for(const y of [1.0,1.6]){box(ss,.36,.05,1.4,L(v.rack==='wood'?W1:'#9aa3ab'),0,y,0);for(let i=0;i<4;i++){if(v.rack==='wood')dabba(ss,0,y+.03,-.5+i*.33,.3,pick(LIDS));else packet(ss,0,y+.03,-.5+i*.33,.22,.3,pick(['#e74c3c','#f1c40f','#3498db']))}}}
 for(const x of [1.4,1.75]){const st2=grp(root,x,2.95,-.35);box(st2,.02,.9,.02,L('#666'),0,-.4,0);for(let i=0;i<5;i++)box(st2,.16,.14,.04,L(v.rack==='wood'?pick(['#e07b24','#c0392b','#f1c40f']):pick(['#3498db','#ecf0f1','#2ecc71'])),0,-.1-i*.17,.03)}
 // counter + keeper
 const ct=grp(root,.35,0,-1.7);box(ct,3.1,.92,.66,L(W1),0,.5,0);box(ct,3.28,.07,.82,L('#efe6d4'),0,.99,0);
 if(v.rack==='wood'){const tz=grp(ct,.25,1.03,0);cyl(tz,.09,.12,.03,L(BRASS),0,.015,0,10);cyl(tz,.012,.012,.34,L(BRASS),0,.19,0,6);box(tz,.62,.018,.018,L(BRASS),0,.36,0);for(const dx of [-.29,.29])cyl(tz,.085,.05,.025,L('#d9b45e'),dx,.24,0,10);box(ct,.34,.05,.25,L('#a02318'),.85,1.05,.08)}
 else{box(ct,.4,.22,.3,L('#2b2b2b'),.7,1.13,0);box(ct,.3,.1,.02,E('#6fe39b'),.7,1.2,.16);box(ct,.6,.3,.4,Gl('#ffffff'),-.9,1.17,0);for(let i=0;i<4;i++)sph(ct,.06,L('#e8c070'),-1.1+i*.13,1.08,0,6)}
 person(root,.55,0,-2.35,0,v.rack==='wood'?{cloth:'#ece0c6',shade:'#d9c8a4',cap:'#f5efe0',beard:true,vest:'#4a3620'}:{cloth:'#5d7fa8',shade:'#4a6a90'});
 // hero pedestal
 const pd=grp(root,-1.95,0,-.6);box(pd,.78,.14,.62,L('#3a2a1e'),0,.07,0);box(pd,.68,.78,.52,L('#e9e2d2'),0,.53,0);box(pd,.8,.06,.64,L('#f4eee0'),0,.95,0);
 if(v.hero==='badam'){cyl(pd,.2,.23,.06,L(BRASS),0,1.01,0,12);for(let i=0;i<14;i++){const a=rnd()*6.28,r=rnd()*.14;sph(pd,.035,L(pick(['#e3c188','#d9b878','#cfa963'])),Math.cos(a)*r,1.1+rnd()*.28,Math.sin(a)*r,6).scale.y=1.35}cyl(pd,.235,.25,.5,Gl('#ffffff'),0,1.28,0,14);cyl(pd,.24,.24,.05,L('#8a6a2a'),0,1.56,0,14)}
 else{cyl(pd,.17,.19,.42,L('#d98e0b'),0,1.19,0,12);cyl(pd,.2,.2,.45,Gl('#ffe9a0'),0,1.2,0,12);cyl(pd,.21,.21,.08,L('#c9a24a'),0,1.45,0,12);box(pd,.22,.14,.01,L('#fff4d0'),0,1.2,.205)}
 const cone=new T.Mesh(new T.ConeGeometry(.55,1.1,16,1,true),new T.MeshBasicMaterial({color:v.fixture==='bulb'?'#ffd9a0':'#e8f4ff',transparent:true,opacity:.07,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));cone.position.set(-1.95,2.15,-.6);root.add(cone);
 // what tells them apart
 if(v.extra==='sacks'){sack(root,2.55,-1.15,'#f2ead2','#c0392b',1.1);sack(root,3.0,-.45,'#e8dcc0','#2456a6');sack(root,2.15,-.35,'#e8b13a','#1e6e46',.92);sack(root,2.95,-1.95,'#ffffff','#e07b24',.95);for(let i=0;i<3;i++)jar(ct,1.0+i*.18,1.03,-.15,.18,pick(['#e8a812','#c22e1d','#3f7a2e']),pick(LIDS));sack(root,-2.95,.85,'#e8b13a','#1e6e46',.9);box(root,.62,.26,.44,L(W1),-3.1,.16,1.55);for(let i=0;i<6;i++)sph(root,.045,L('#efe3cc'),-3.28+(i%3)*.16,.33,1.48+((i/3)|0)*.16,6).scale.y=1.2;
  cyl(root,.008,.008,.5,L('#222'),.4,3.6,-1.4,4);sph(root,.05,E('#ffe2ae'),.4,3.32,-1.4,6);const f=grp(root,-.9,3.72,-2);cyl(f,.03,.03,.2,L('#4a3420'),0,0,0,6);for(let i=0;i<3;i++){const h=grp(f,0,0,0,i*2.09);box(h,.9,.015,.15,L('#6e5136'),.48,-.1,0)}}
 else{const fr=grp(root,2.75,0,-3.3,-.5);box(fr,.8,1.9,.6,L('#c0392b'),0,.95,0);box(fr,.66,1.5,.02,E('#d6f0ff'),0,1.05,.31);for(let r=0;r<4;r++)for(let c=0;c<4;c++)cyl(fr,.04,.045,.24,L(['#1a1a1a','#e67e22','#27ae60','#c0392b'][(r+c)%4]),-.22+c*.15,.45+r*.34,.24,6);
  for(const zz of [.85,1.45]){box(root,.62,.3,.44,L('#c0392b'),-3.05,.15,zz);for(let i=0;i<6;i++)bottle(root,-3.25+(i%3)*.2,.3,zz-.1+((i/3)|0)*.2,.32,'#1a1a1a')}
  for(const x of [-1.6,1.6])box(root,1.6,.05,.07,E('#f4fbff'),x,3.75,-2);
  const fz=grp(root,2.6,0,-.9);box(fz,1.1,.8,.6,L('#f2f2f2'),0,.4,0);box(fz,1.0,.02,.5,Gl('#dff4ff'),0,.81,0);for(let i=0;i<6;i++)box(fz,.14,.1,.2,L(pick(['#e74c3c','#f1c40f','#8e44ad','#3498db'])),-.35+i*.14,.74,0);box(fz,.5,.12,.01,L('#1d4e89'),0,.55,.305);
  const br=grp(root,-3.0,0,2.2);for(const y of [.4,.8])box(br,.9,.04,.4,L('#9aa3ab'),0,y,0);for(const y of [.42,.82])for(let i=0;i<3;i++)box(br,.24,.14,.3,L('#e8c27a'),-.3+i*.3,y+.08,0);for(const x of [-.43,.43])box(br,.03,.9,.03,L('#9aa3ab'),x,.45,0);
  for(let i=0;i<4;i++)packet(ct,.0+i*.16,1.03,.1,.12,.18,pick(['#e74c3c','#f1c40f','#2ecc71']))}
 return{anchor:[0,2.3,-1.6]}}

