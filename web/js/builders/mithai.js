/* mithai shop builder */
/* ===== shared fruit part ===== */
const bananaBunch=(p,x,y,z)=>{const g=grp(p,x,y,z);cyl(g,.02,.02,.12,L('#6a7a2a'),0,.05,0,6);for(let i=0;i<5;i++){const bn=tor(g,.085,.02,L(i%2?'#f2c230':'#e8b92a'),(i-2)*.032,-.045,(i%2)*.028,Math.PI*1.15);bn.rotation.z=.55+(i-2)*.32;bn.rotation.y=(i-2)*.28}return g};
/* ===== MITHAI builder =====
   v.front: 'glass'|'open'  v.hero: 'tower'|'jalebi'  v.display: 'shelves'|'case'  v.extra: 'scale'|'boxes'  v.fixture: 'tubes'|'bulb'
   Signature silhouette: the brass mithai tray tower glowing on its plinth. Sightline: customer at x +1.55; open front carries only side boxes above 2.6 m. */
function buildMithai(s,root,anim){const v=s.v;
 shopShell(root,s,{wall:'#eed9c4',wallSide:'#e7cfb2',floor:'#9a7a5c',skirt:'#5f4630',ceil:'#e2c9a6'});
 tpl(root,6.7,1.5,signTex(s,v.hero==='tower'?'Gulab jamun  ·  Barfi  ·  Jalebi  ·  Ladoo':'Jalebi  ·  Barfi  ·  Cham cham  ·  Mix mithai'),0,3.48,.24);
 if(v.front==='glass')glassFront(root,{tint:'#fde8d8',frame:'#7c2d12',door:'#5f1f0e'});
 else{openFront(root,s);for(const sx of [-3.0,3.0])box(root,.36,.3,.3,L(sx<0?'#e2543e':'#c9a24a'),sx,2.85,.1)}
 const pd=heroPlinth(root,-1.95,-.55,{style:'marble'});
 if(v.hero==='tower'){let ty=1.06;const TC=['#8a3a1a','#f3e3c2','#e2543e','#e8a812'];for(let i=0;i<4;i++){const r=.36-i*.05;cyl(pd,r,r,.05,L(BRASS),0,ty,0,14);for(let k=0;k<6-i;k++){const a=k/(6-i)*6.283+i*1.3;sph(pd,.045,L(TC[i]),Math.cos(a)*(r-.08),ty+.07,Math.sin(a)*(r-.08),6)}cyl(pd,.028,.028,.08,L(BRASS),0,ty+.05,0,6);ty+=.14}box(pd,.4,.13,.01,L('#fef3c7'),0,.95,.3)}
 else{const kd=grp(pd,0,1.02,0);const kb=sph(kd,.3,L('#2b2b2e'),0,.12,0,12);kb.scale.y=.55;cyl(kd,.25,.25,.03,L('#e8a33d'),0,.2,0,12);for(let i=0;i<5;i++){const j=tor(kd,.05,.016,L('#e07b24'),-.14+(i%3)*.14,.24,-.07+((i/3)|0)*.15,Math.PI*1.6);j.rotation.x=Math.PI/2}box(pd,.34,.05,.26,L('#7f1d1d'),.05,.99,.16)}
 const cone=new T.Mesh(new T.ConeGeometry(.55,1.15,14,1,true),new T.MeshBasicMaterial({color:'#ffd9a0',transparent:true,opacity:.08,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));cone.position.set(-1.95,2.2,-.55);root.add(cone);
 const ct=counterBase(root,s,{front:'#7f1d1d',top:'#f4eee0',band:true});
 box(ct,1.6,.3,.5,Gl('#fff7e6'),-.6,1.14,0);
 for(let t2=0;t2<3;t2++){box(ct,.44,.04,.36,L(STEEL),-1.25+t2*.55,1.03,.02);for(let k=0;k<4;k++)sph(ct,.04,L(['#8a3a1a','#f3e3c2','#e8a812'][t2]),-1.36+t2*.55+(k%2)*.2,1.1,-.06+((k/2)|0)*.16,6)}
 box(ct,.4,.22,.3,L('#2b2b2b'),.95,1.12,0);box(ct,.3,.1,.02,E('#ffd98a'),.95,1.2,.16);
 if(v.extra==='scale'){const tz=grp(ct,-.05,1.0,.05);cyl(tz,.09,.12,.03,L(BRASS),0,.015,0,10);cyl(tz,.012,.012,.34,L(BRASS),0,.19,0,6);box(tz,.62,.018,.018,L(BRASS),0,.36,0);for(const dx of [-.29,.29])cyl(tz,.085,.05,.025,L('#d9b45e'),dx,.24,0,10);for(let k=0;k<3;k++)sph(tz,.035,L('#8a3a1a'),-.29+(k-1)*.045,.27,0,6)}
 else for(let i=0;i<3;i++)packet(ct,.72+i*.2,1.0,.1,.16,.24,pick(['#e2543e','#c9a24a','#9d2449']),i===1?.07:0);
 person(root,.6,0,-2.45,0,{cloth:'#f5efe0',shade:'#e0d3b2',cap:'#ffffff',beard:true});
 person(root,1.55,0,-.78,Math.PI,{cloth:'#4f9d8f',shade:'#3a7a6e'});box(root,.3,.07,.22,L('#e2543e'),1.33,1.0,-1.06);
 chaiGlass(root,-.5,1.0,-1.35,true);
 const bk=grp(root,0,0,-3.98);
 if(v.display==='shelves'){box(bk,5.6,2.9,.08,L('#e7cfb2'),0,1.85,-.16);const rows=[.6,1.3,2.0,2.65];rows.forEach((y,ri)=>{box(bk,5.4,.05,.36,L('#8a5a30'),0,y,.02);box(bk,5.2,.02,.02,E('#ffe9c4'),0,y+.6,.16);for(let i=0;i<6;i++){if(rnd()<.09)continue;const x=-2.3+i*.92+rr(-.04,.04);if(ri%2===0){box(bk,.5,.09,.3,L(STEEL),x,y+.08,.02);for(let k=0;k<4;k++)sph(bk,.042,L(pick(['#8a3a1a','#e8a812','#f3e3c2','#c95a7a'])),x-.13+(k%2)*.26,y+.16,-.06+((k/2)|0)*.15,6)}else box(bk,.44,.34,.24,L(pick(['#e2543e','#c9a24a','#9d2449','#1e6e46'])),x,y+.22,.02)}})}
 else{box(bk,5.6,2.6,.5,L('#8a5a30'),0,1.5,-.05);box(bk,5.5,2.4,.06,Gl('#fff7e6'),0,1.55,.24);for(const y of [.85,1.55,2.25]){box(bk,5.3,.04,.4,L('#a06a38'),0,y-.25,.05);for(let i=0;i<5;i++){if(rnd()<.08)continue;const x=-2.1+i*1.05+rr(-.04,.04);box(bk,.6,.09,.34,L(STEEL),x,y-.18,.05);for(let k=0;k<5;k++)sph(bk,.04,L(pick(['#8a3a1a','#e8a812','#f3e3c2','#e2543e'])),x-.18+(k%3)*.18,y-.1,-.06+((k/3)|0)*.15,6)}}}
 if(v.extra==='boxes'){for(let i=0;i<4;i++)box(root,.52,.3,.4,L(['#e2543e','#c9a24a','#9d2449','#e2543e'][i]),2.7,.15+i*.31,.95);pchair(root,-2.75,1.15,.4,'#c0392b')}
 else streetBoard(root,2.65,1.05,menuTex(s),-.22,'#7f1d1d');
 fixture(root,v.fixture,'#ffe9c4');
 return{anchor:[0,2.35,-1.55]}}
