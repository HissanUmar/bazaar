/* mobile shop builder */
/* ===== MOBILE builder =====
   v.front: 'glass'|'open'  v.display: 'cabinet'|'hooks'|'shelves'  v.hero: 'phone'|'tablet'  v.extra: 'stand'|'crates'  v.fixture: 'tubes'|'bulb'  v.demo: 'table'|'speaker' */
function buildMobile(s,root,anim){const v=s.v;
 // 1 Frame — shared shopShell (v1.1): light grey-blue walls (not pure white), floor darker than the walls, dark skirting, brand accent strip inside
 shopShell(root,s,{wall:'#c3d2e2',wallSide:'#b7c8da',floor:'#7e93a9',skirt:'#3d4c60',ceil:'#aebfd2'});
 // 2 Sign
 tpl(root,6.7,1.5,signTex(s,v.hero==='phone'?'Latest phones  ·  Covers  ·  Easyload  ·  Repair':'Phones  ·  Tablets  ·  Accessories  ·  Repair'),0,3.48,.24);
 // menu / price board hanging at right (textured plane 2)
 {const mg=grp(root,3.18,0,.55,-.3);box(mg,.05,.55,.05,L('#334155'),.28,3.0,0);tpl(mg,.95,1.18,menuTex(s),0,2.1,.02);box(mg,1.03,1.26,.04,L('#1e293b'),0,2.1,0)}
 // front type — shared glassFront / openFront (v1.1)
 if(v.front==='glass')glassFront(root,{tint:'#dbeafe',frame:'#334155',door:'#1e3a5f'});
 else{openFront(root,s);
  // v1.2 open-front rule: the centre stays OPEN. A slim header strip (0.38 m, under the shutter box) carries the glow panels — all above 2.6 m;
  // the colour cards hang on two side posts at |x|>2.6, resting on the kickboard. No backing board across the middle, nothing floating.
  box(root,6.4,.38,.04,L('#22314a'),0,2.81,.02);box(root,6.4,.06,.06,L('#334155'),0,2.6,.05);
  for(const x of [-2.2,0,2.2])box(root,.5,.28,.03,E('#7dd3fc'),x,2.81,.05);
  for(const sx of [-2.95,2.95]){box(root,.08,2.12,.08,L('#334155'),sx,1.56,.08);for(let i=0;i<3;i++)box(root,.24,.32,.03,L(pick(['#ef4444','#3b82f6','#22c55e','#eab308','#a855f7','#f97316'])),sx,1.02+i*.52,.13)}}
 // 3 Hero — lit pedestal, front-left, visible from street
 const pd=heroPlinth(root,-1.95,-.55,{style:'dark'});
 if(v.hero==='phone'){box(pd,.1,.5,.06,L('#0f172a'),0,1.32,.05);const ph=box(pd,.34,.62,.04,L('#111827'),0,1.38,0);ph.rotation.x=-.18;box(pd,.30,.54,.045,E('#38bdf8'),0,1.39,.005);box(pd,.30,.10,.046,E('#ffffff'),0,1.58,.006);cyl(pd,.14,.16,.05,L(BRASS),0,1.04,0,10)}
 else{const tb=box(pd,.58,.78,.05,L('#111827'),0,1.42,0);tb.rotation.x=-.14;box(pd,.52,.70,.055,E('#818cf8'),0,1.43,.005);box(pd,.4,.12,.056,E('#ffffff'),0,1.62,.006);box(pd,.2,.06,.2,L('#334155'),0,1.06,0)}
 const cone=new T.Mesh(new T.ConeGeometry(.55,1.15,14,1,true),new T.MeshBasicMaterial({color:'#bae6fd',transparent:true,opacity:.08,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));cone.position.set(-1.95,2.2,-.55);root.add(cone);
 box(root,.5,.16,.01,L('#fef3c7'),-1.95,1.08,.30);
 // hero screen detail: app grid on the lit screen + a second handset lying on the pedestal
 {const hy=v.hero==='phone'?1.39:1.43,hs=v.hero==='phone'?.042:.06;for(let r=0;r<3;r++)for(let c=0;c<3;c++)box(pd,hs,hs,.02,E(pick(['#f8fafc','#fde68a','#fca5a5','#86efac','#93c5fd'])),(c-1)*(hs*2.1),hy-.13+r*(hs*2.3),.032);
  const lp=box(pd,.17,.31,.02,L('#111827'),.3,1.03,.1);lp.rotation.y=.45;const ls=box(pd,.15,.27,.022,E('#67e8f9'),.3,1.035,.1);ls.rotation.y=.45;box(pd,.12,.05,.012,L('#fef3c7'),.3,1.0,.24)}
 // 4 Counter + keeper — glass case of live phones
 const ct=counterBase(root,s,{front:'#1e293b',top:'#eef2f6'});
 box(ct,1.5,.34,.52,Gl('#e0f2fe'),-0.65,1.16,0);for(let i=0;i<4;i++){const px=-1.22+i*.36;box(ct,.24,.02,.2,L('#334155'),px,1.01,.06);const ph2=box(ct,.26,.42,.03,L('#0f172a'),px,1.2,.08);ph2.rotation.x=-.12;box(ct,.22,.36,.035,E(pick(['#38bdf8','#a78bfa','#34d399','#fbbf24'])),px,1.2,.095);box(ct,.13,.05,.012,L('#ffffff'),px,1.04,.29)}
 box(ct,.42,.24,.3,L('#0f172a'),.95,1.10,0);box(ct,.32,.12,.02,E('#4ade80'),.95,1.18,.16);box(ct,.34,.05,.26,L('#7f1d1d'),.45,1.02,.12);
 for(let i=0;i<3;i++)packet(ct,1.18+i*.16,1.0,.14,.14,.22,pick(['#2563eb','#dc2626','#16a34a']),i===1?.08:0);
 // QR payment stand on the counter end (textured plane 3 of 4)
 {const qr=cnv(128,160,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#047857';g.fillRect(0,0,w,34);g.fillStyle='#fff';g.font='800 17px "Baloo 2"';g.textAlign='center';g.fillText('SCAN TO PAY',w/2,23);g.fillStyle='#111827';for(let r=0;r<9;r++)for(let c=0;c<9;c++)if(Math.abs(Math.sin(r*7.3+c*3.7))>.42)g.fillRect(24+c*9,48+r*9,8,8);g.fillStyle='#475569';g.font='700 12px "Baloo 2"';g.fillText('Easyload · JazzCash · Bank',w/2,h-8)});
  box(ct,.3,.4,.03,L('#0f172a'),1.42,1.2,-.02);tpl(ct,.27,.36,qr,1.42,1.2,.005)}
 person(root,.65,0,-2.45,0,{cloth:'#2563eb',shade:'#1e40af'});// mobile keeper: bare-headed, blue polo shirt — no topi (that reads kiryana/pharmacy, not mobile)
 // small human traces on counter: newspaper + chai glass
 box(root,.34,.012,.26,L('#f1f5f9'),1.65,.99,-1.35).rotation.y=.35;chaiGlass(root,-.55,1.0,-1.35,true);
 // v1.1 density — two more human traces: a customer waiting at the counter, and a customer's phone left charging on it (cable looped to the counter edge), plus a queue chit pad by the till
 person(root,1.55,0,-.78,Math.PI,{cloth:'#c07a3a',shade:'#a05f28'});// v1.2: customer stands beside the counter end (x +1.55, clear of the sightline strip), mid-tone clothes
 {const cp=box(root,.16,.02,.28,L('#111827'),1.52,1.01,-1.52);box(root,.13,.022,.24,E('#67e8f9'),1.52,1.015,-1.52);const cb=tor(root,.09,.009,L('#111827'),1.66,1.0,-1.6);cb.rotation.y=.5;box(root,.07,.1,.02,L('#f8fafc'),1.98,.93,-1.42)}
 {const pad=box(root,.22,.014,.28,L('#ffffff'),.05,1.0,-1.42);pad.rotation.y=-.25;for(let i=0;i<3;i++)box(root,.17,.016,.02,L('#94a3b8'),.05,1.002,-1.5+i*.07)}
 // 5 Back display — three vocabularies
 const bk=grp(root,0,0,-3.98);
 if(v.display==='cabinet'){box(bk,5.6,2.9,.1,L('#e2e8f0'),0,1.85,-.16);box(bk,5.6,2.9,.06,Gl('#dbeafe'),0,1.85,.18);for(let b=0;b<=2;b++)box(bk,.07,2.9,.36,L('#475569'),-2.8+b*2.8,1.85,.02);const rows=[.65,1.35,2.05];rows.forEach((y,ri)=>{box(bk,5.4,.05,.34,L('#64748b'),0,y,.02);box(bk,5.2,.02,.02,E('#e0f2fe'),0,y+.62,.16);for(let i=0;i<6;i++){if(rnd()<.09)continue;const x=-2.25+i*.9+rr(-.05,.05);box(bk,.52,.44,.22,L(pick(['#f8fafc','#dbeafe','#fee2e2','#dcfce7'])),x,y+.28,.02);box(bk,.3,.18,.23,E(pick(['#0ea5e9','#6366f1','#111827'])),x,y+.30,.02);if(i%2===1)box(bk,.2,.15,.12,L(pick(['#111827','#f59e0b','#dc2626'])),x+.2,y+.1,.15)}})}
 else if(v.display==='hooks'){box(bk,5.8,2.7,.08,L('#334155'),0,1.8,-.14);for(const y of [1.05,1.65,2.25,2.75])box(bk,5.6,.03,.03,L(STEEL),0,y,.02);for(let r=0;r<4;r++)for(let i=0;i<8;i++){if(rnd()<.10)continue;const x=-2.45+i*.7+rr(-.04,.04),y=[1.05,1.65,2.25,2.75][r];box(bk,.4,.48,.04,L(pick(['#ef4444','#3b82f6','#22c55e','#eab308','#ec4899','#111827','#f97316','#14b8a6'])),x,y-.28,.06);box(bk,.22,.14,.045,L('#f8fafc'),x,y-.22,.06);if(i%3===2)tor(bk,.085,.012,L('#111827'),x+.3,y-.3,.06)}for(const y of [.55,2.95])box(bk,5.4,.02,.02,E('#bae6fd'),0,y,.14)}
 else{box(bk,5.8,2.9,.08,L('#f1f5f9'),0,1.85,-.16);const rows=[.6,1.3,2.0,2.65];rows.forEach((y,ri)=>{box(bk,5.6,.06,.38,L('#475569'),0,y,.02);box(bk,5.3,.02,.02,E('#e0f2fe'),0,y+.58,.18);for(let i=0;i<6;i++){if(rnd()<.08)continue;const x=-2.3+i*.92+rr(-.05,.05);if(ri%2===0)packet(bk,x,y+.03,.02,.34,.5,pick(['#2563eb','#dc2626','#16a34a','#eab308']),i===2?-.09:0);else bottle(bk,x,y+.03,.02,.42,pick(['#0ea5e9','#111827','#64748b']))}})}
 // side peg strip — chargers hanging near door
 for(const x of [2.55,2.85]){const st2=grp(root,x,2.7,-.4);box(st2,.02,.8,.02,L('#64748b'),0,-.35,0);for(let i=0;i<4;i++)box(st2,.18,.22,.04,L(pick(['#f8fafc','#fee2e2','#dbeafe'])),0,-.08-i*.2,.04)}
 // wall clock — life trace on the back wall, clear of the display
 {const ck=grp(root,-3.22,3.15,-4.18);cyl(ck,.15,.15,.04,L('#f8fafc'),0,0,0,12).rotation.x=Math.PI/2;tor(ck,.15,.014,L('#334155'),0,0,.02);box(ck,.012,.1,.01,L('#111'),0,.035,.03);box(ck,.075,.012,.01,L('#111'),.028,-.005,.03)}
 // repair bench along the right wall — where the ustaad actually works
 {const rb=grp(root,3.16,0,-3.0,-Math.PI/2);box(rb,1.4,.06,.5,L('#475569'),0,.78,0);box(rb,1.3,.68,.06,L('#334155'),0,.4,-.2);for(const lx of [-.62,.62])box(rb,.06,.75,.44,L('#334155'),lx,.38,0);
  cyl(rb,.03,.03,.3,L(STEEL),-.48,1.0,-.05,6);const sh2=put(rb,new T.ConeGeometry(.11,.12,10,1,true),L('#1e293b'),-.48,1.18,-.05);sh2.rotation.x=Math.PI;sph(rb,.035,E('#fef9c3'),-.48,1.1,-.05,6);
  for(let i=0;i<3;i++){const tl2=cyl(rb,.012,.012,.16,L(pick(['#dc2626','#2563eb','#111827'])),-.15+i*.14,.83,.08,6);tl2.rotation.z=Math.PI/2;tl2.rotation.x=.3}
  const op1=box(rb,.16,.3,.015,L('#111827'),.32,.83,.02);op1.rotation.z=.5;const op2=box(rb,.16,.3,.015,L('#1f2937'),.44,.83,-.04);op2.rotation.z=-.35;box(rb,.2,.02,.14,E('#38bdf8'),.36,.845,.0);
  tor(rb,.07,.012,L(STEEL),.05,.8,.14);box(rb,.34,.42,.3,L('#334155'),0,.21,.42)}
 // entrance mat at the door
 box(root,1.15,.025,.68,L(s.color),2.85,.115,.75);
 // 5b Demo zone (front-right, inside) — layout switch: hands-on table or speaker stack
 if(v.demo==='table'){const dt=grp(root,2.0,0,-.55);box(dt,1.5,.07,.62,L('#1e293b'),0,.6,0);box(dt,1.44,.05,.56,L('#f8fafc'),0,.65,0);for(const [lx,lz] of [[-.66,-.24],[.66,-.24],[-.66,.24],[.66,.24]])box(dt,.06,.58,.06,L('#334155'),lx,.3,lz);
  for(let i=0;i<3;i++){const px=-.48+i*.48;const st3=box(dt,.2,.16,.05,L('#0f172a'),px,.72,.02);st3.rotation.x=-.45;const dp=box(dt,.24,.4,.03,L('#111827'),px,.86,.06);dp.rotation.x=-.45;const ds=box(dt,.2,.34,.032,E(pick(['#38bdf8','#a78bfa','#34d399'])),px,.865,.075);ds.rotation.x=-.45;tor(dt,.05,.008,L('#64748b'),px-.14,.68,.14);box(dt,.13,.05,.012,L('#fef3c7'),px,.68,.22)}
  box(dt,.5,.14,.01,L('#fef3c7'),0,.42,.29)}
 else{const sk=grp(root,2.05,0,-.6);box(sk,1.3,.12,.55,L('#1e293b'),0,.06,0);
  for(const sx of [-.33,.33]){box(sk,.52,.62,.42,L('#111827'),sx,.43,0);cyl(sk,.15,.15,.02,L('#1f2937'),sx,.48,.22,12).rotation.x=Math.PI/2;cyl(sk,.06,.06,.02,L('#374151'),sx,.22,.22,8).rotation.x=Math.PI/2;tor(sk,.155,.012,E('#38bdf8'),sx,.48,.225)}
  box(sk,1.15,.16,.2,L('#111827'),0,.9,0);box(sk,1.05,.03,.02,E('#4ade80'),0,.9,.11);box(sk,.34,.05,.26,L('#7f1d1d'),-.45,.2,.32)}
 // 6 Street edge
 if(v.extra==='stand'){const ab=grp(root,2.55,0,1.05,.25);box(ab,.72,.95,.05,L('#0284c7'),0,.62,0);box(ab,.62,.55,.055,E('#e0f2fe'),0,.68,0);box(ab,.62,.18,.056,L('#facc15'),0,.32,0);box(ab,.05,.62,.05,L('#334155'),-.3,.31,-.12);box(ab,.05,.62,.05,L('#334155'),.3,.31,-.12);pchair(root,-2.7,1.15,.4,'#0284c7');box(root,.5,.35,.4,L('#475569'),-2.65,.18,1.0)}
 else{for(let s=0;s<2;s++){const cr=grp(root,2.65,0,.75+s*.62);box(cr,.78,.36,.5,L(s?'#0ea5e9':'#334155'),0,.18+s*.0,0);for(let i=0;i<5;i++){box(cr,.16,.2,.06,L(pick(['#f8fafc','#111827','#facc15'])),-.26+(i%3)*.26,.46,-.12+((i/3)|0)*.24)}}box(root,.6,.08,.45,L('#f8fafc'),-2.75,.55,1.25);for(let i=0;i<4;i++)box(root,.14,.18,.04,L(pick(['#ef4444','#3b82f6','#22c55e','#111827'])),-2.95+i*.14,.64,1.25)}
 // fixture — shared kit helper, mobile's own blue preset
 fixture(root,v.fixture,'#dcefff');
 return{anchor:[0,2.35,-1.55]}}
