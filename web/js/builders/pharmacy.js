/* pharmacy shop builder */
/* ===== PHARMACY builder =====
   v.front: 'glass'|'open'  v.display: 'shelves'|'cabinet'  v.hero: 'cross'|'bp'  v.extra: 'scale'|'board'  v.fixture: 'tubes'|'bulb'  v.layout: 'flat'|'gondola' */
function buildPharmacy(s,root,anim){const v=s.v;
 // 1 Frame — shared shopShell (v1.1): mint walls (not pure white), floor darker than the walls, dark skirting, brand accent strip inside
 shopShell(root,s,{wall:'#cfe6d2',wallSide:'#c2dcc6',floor:'#7f9c84',skirt:'#40543f',ceil:'#bcd6c0'});
 // 2 Sign
 tpl(root,6.7,1.5,signTex(s,v.hero==='cross'?'Medicines  ·  BP & Sugar check  ·  Open late':'Medicines  ·  First aid  ·  Vitamins'),0,3.48,.24);
 // front — shared glassFront / openFront (v1.1)
 if(v.front==='glass')glassFront(root,{tint:'#dcfce7',frame:'#3f6212',door:'#14532d'});
 else{openFront(root,s);
  // blade sign: a small cross sign sticking out sideways from the left pillar — the big front panel is gone, nothing stands in front of the hero
  box(root,.05,.06,.14,L('#334155'),-3.42,2.52,.24);const bl=grp(root,-3.42,2.3,.55,Math.PI/2);box(bl,.56,.56,.05,L('#ffffff'),0,0,0);box(bl,.36,.11,.06,E('#22c55e'),0,0,0);box(bl,.11,.36,.06,E('#22c55e'),0,0,0)}
 // signature silhouette (v1.1 §9): a lit green cross on the facade sign band, readable from 10 m, on every pharmacy whatever its front or hero
 {box(root,.46,.46,.06,L('#ffffff'),-3.02,3.48,.27);box(root,.32,.11,.07,E('#22c55e'),-3.02,3.48,.28);box(root,.11,.32,.07,E('#22c55e'),-3.02,3.48,.28)}
 // 3 Hero
 if(v.hero==='cross'){const hx=heroPlinth(root,-1.95,-.55,{style:'green'});box(hx,.62,.62,.06,L('#ffffff'),0,1.72,.18);box(hx,.42,.13,.07,E('#22c55e'),0,1.72,.19);box(hx,.13,.42,.07,E('#22c55e'),0,1.72,.19);box(hx,.5,.16,.01,L('#fef3c7'),0,.95,.28)}
 else{const pd=heroPlinth(root,-1.95,-.55,{style:'marble'});box(pd,.44,.3,.34,L('#1f2937'),0,1.18,0);box(pd,.3,.18,.02,E('#4ade80'),0,1.22,.18);const cuff=tor(pd,.13,.045,L('#1e3a5f'),.28,1.12,.08);cuff.rotation.x=.4;box(pd,.34,.05,.26,L('#a02318'),-.05,1.04,-.12)}
 // BP hero gets its consultation nook: the chair a patient actually sits in, beside the pedestal
 if(v.hero==='bp'){pchair(root,-0.72,-0.3,-.9,'#16a34a');const nt=grp(root,-1.12,0,-.88);box(nt,.42,.05,.36,L('#f8fafc'),0,.52,0);box(nt,.05,.5,.05,L('#334155'),-.16,.26,-.13);box(nt,.05,.5,.05,L('#334155'),.16,.26,.13);const cf2=tor(nt,.1,.04,L('#1e3a5f'),0,.6,.02);cf2.rotation.x=.5;box(nt,.24,.03,.18,L('#ffffff'),.02,.56,-.06)}
 // cross hero: featured vitamins on a little side shelf beside the plinth
 if(v.hero==='cross'){box(root,.62,.04,.3,L('#f0fdf4'),-2.82,.92,-.55);box(root,.04,.18,.04,L('#94a3b8'),-3.05,.82,-.55);box(root,.04,.18,.04,L('#94a3b8'),-2.59,.82,-.55);for(let i=0;i<3;i++)bottle(root,-2.99+i*.18,.94,-.55,.3,pick(['#f59e0b','#ffffff','#dcfce7']))}
 const cone=new T.Mesh(new T.ConeGeometry(.55,1.15,14,1,true),new T.MeshBasicMaterial({color:'#bbf7d0',transparent:true,opacity:.08,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));cone.position.set(-1.95,2.25,-.55);root.add(cone);
 // 4 Counter + pharmacist
 const ct=counterBase(root,s,{front:'#dcefe0',top:'#14532d',band:true});// mint-pale counter front, dark green top — no white counter
 box(ct,.85,.28,.44,Gl('#f0fdf4'),-.95,1.13,0);for(let i=0;i<3;i++)sph(ct,.055,L('#fef9c3'),-1.18+i*.22,1.06,.02,6);
 for(let i=0;i<4;i++)bottle(ct,-.15+i*.28,1.0,.08,.38,pick(['#ffffff','#dbeafe','#fef3c7','#dcfce7']));
 for(let i=0;i<3;i++)packet(ct,.82+i*.18,1.0,.12,.14,.22,pick(['#dc2626','#2563eb','#16a34a']),i===1?.07:0);
 box(ct,.36,.04,.26,L('#ffffff'),.55,1.01,-.14);
 // strip packets hanging off the counter front — the fast-moving stock lives here
 for(let i=0;i<3;i++)packet(ct,-1.25+i*.3,.52,.37,.17,.26,pick(['#dc2626','#2563eb','#f59e0b']),i===1?.06:0);
 // wall first-aid box on the right wall
 box(root,.07,.52,.72,L('#ffffff'),3.42,1.95,-1.6);box(root,.02,.3,.09,E('#dc2626'),3.38,1.95,-1.6);box(root,.02,.09,.3,E('#dc2626'),3.38,1.95,-1.6);
 person(root,.6,0,-2.45,0,{cloth:'#ffffff',shade:'#e2e8f0',cap:'#ffffff',beard:false});
 box(root,.34,.012,.24,L('#f1f5f9'),1.7,.78,1.55).rotation.y=-.3;
 // v1.1 density — two more human traces: a customer at the counter with a prescription slip, a patient waiting on a chair by the wall, and the queue chit stack + hand sanitiser on the counter
 person(root,1.55,0,-.78,Math.PI,{cloth:'#8a7ab8',shade:'#6f5ea3'});box(root,.16,.2,.01,L('#ffffff'),1.78,1.02,-.95).rotation.x=-.3;// v1.2: customer beside the counter end in mid-tone clothes; slip call fixed to (w,h,d,mat,x,y,z) and moved with the customer so it sits in their hand
 pchair(root,2.85,-.35,-2.6,'#16a34a');seated(root,2.85,-.35,Math.PI,'#7a4a28',false);
 {box(ct,.22,.05,.16,L('#ffffff'),1.32,1.02,-.05);cyl(ct,.045,.045,.02,L('#dc2626'),1.32,1.06,-.05,10);bottle(ct,1.05,1.0,.18,.3,'#38bdf8')}
 // 5 Back display + insulin fridge — layout switch moves the whole back arrangement
 const bk=grp(root,v.layout==='gondola'?-1.05:-.55,0,-3.98);
 if(v.display==='shelves'){box(bk,4.7,3.0,.08,L('#cfe3cf'),0,1.9,-.16);const rows=[.55,1.2,1.85,2.5];rows.forEach((y,ri)=>{box(bk,4.5,.06,.4,L('#8fae94'),0,y,.02);box(bk,4.3,.02,.02,E('#f0fdf4'),0,y+.58,.18);for(let i=0;i<6;i++){if(rnd()<.09)continue;const x=-1.95+i*.78+rr(-.04,.04);if((ri===0||ri===2)&&i%2===0){bottle(bk,x,y+.03,.02,.46,pick(['#b45309','#ffffff','#0369a1','#be123c']));continue}box(bk,.52,.4,.26,L(pick(['#dc2626','#2563eb','#16a34a','#ea580c','#0891b2','#ca8a04','#db2777','#65a30d'])),x,y+.26,.02);box(bk,.52,.12,.27,L('#ffffff'),x,y+.3,.02)}})}
 else{box(bk,4.7,3.0,.08,L('#f1f5f9'),0,1.9,-.16);box(bk,4.7,2.7,.05,Gl('#e0f2fe'),0,1.85,.16);for(const y of [1.05,1.85,2.55]){box(bk,4.4,.05,.32,L('#94a3b8'),0,y-.35,.02);for(let i=0;i<5;i++){if(rnd()<.07)continue;const x=-1.75+i*.85+rr(-.04,.04);packet(bk,x,y-.32,.02,.36,.44,pick(['#dc2626','#2563eb','#16a34a','#f59e0b','#ffffff']),i===3?-.08:0)}}box(bk,4.3,.02,.02,E('#f0f9ff'),0,2.95,.14)}
 // insulin fridge — always present: back-right in the flat layout, on the left side wall in the gondola layout
 const fr=v.layout==='gondola'?grp(root,-3.14,0,-3.05,Math.PI/2):grp(root,2.75,0,-3.55);box(fr,.92,2.05,.62,L('#e2e8f0'),0,1.03,0);box(fr,.78,1.65,.03,E('#d9f99d'),0,1.08,.32);box(fr,.78,1.65,.04,Gl('#ecfdf5'),0,1.08,.33);for(let r=0;r<3;r++)for(let c=0;c<3;c++){cyl(fr,.045,.045,.22,L(pick(['#ffffff','#fde68a','#bae6fd'])),-.22+c*.22,.55+r*.5,.18,6)}box(fr,.5,.14,.01,L('#166534'),0,1.92,.32);
 // gondola layout: a free-standing double-sided OTC island mid-shop — vitamins, baby food, toiletries to browse
 if(v.layout==='gondola'){const gd=grp(root,1.7,0,-3.0);box(gd,2.0,.1,.6,L('#334155'),0,.05,0);box(gd,1.9,1.0,.5,L('#f8fafc'),0,.6,0);box(gd,2.02,.06,.62,L('#14532d'),0,1.13,0);box(gd,1.7,.02,.02,E('#f0fdf4'),0,1.05,.27);box(gd,1.7,.02,.02,E('#f0fdf4'),0,1.05,-.27);
  for(const sd of [-1,1])for(const ry2 of [.22,.62])for(let i=0;i<4;i++){if(rnd()<.08)continue;const gx=-.72+i*.48+rr(-.03,.03);if((i+ (ry2>.5?1:0))%2===0)packet(gd,gx,ry2,sd*.29,.3,.34,pick(['#dc2626','#2563eb','#16a34a','#f59e0b','#ffffff']),i===2?.07:0);else bottle(gd,gx,ry2,sd*.29,.4,pick(['#b45309','#0369a1','#be123c','#ffffff']))}
  for(let i=0;i<3;i++)box(gd,.34,.3,.4,L(pick(['#fee2e2','#dbeafe','#fef3c7'])),1.18,.2+i*.31,0);box(gd,.4,.12,.01,L('#fef3c7'),1.18,.78,.21)}
 // wall calendar + clock traces
 box(root,.36,.48,.01,L('#ffffff'),-3.15,3.05,-4.18);box(root,.36,.16,.012,L('#dc2626'),-3.15,3.2,-4.17);
 // 6 Street edge
 if(v.extra==='scale'){const sc=grp(root,2.6,0,1.0);box(sc,.62,.12,.62,L('#334155'),0,.06,0);box(sc,.5,.06,.5,L(STEEL),0,.15,0);cyl(sc,.05,.05,.95,L(STEEL),0,.62,-.18,8);cyl(sc,.19,.19,.06,L('#ffffff'),0,1.12,-.18,12).rotation.x=Math.PI/2;box(sc,.02,.16,.01,L('#dc2626'),0,1.16,-.08);pchair(root,-2.7,1.2,.5,'#16a34a')}
 else{streetBoard(root,2.6,1.05,menuTex(s),-.22,'#166534');box(root,.55,.38,.42,L('#16a34a'),-2.75,.19,1.05);for(let i=0;i<4;i++)bottle(root,-2.9+(i%2)*.28,.38,1.0+((i/2)|0)*.18,.34,pick(['#ffffff','#fef3c7']))}
 // fixture — shared kit helper, pharmacy's own green-tinted preset
 fixture(root,v.fixture,'#eafff0');
 return{anchor:[0,2.3,-1.6]}}
