/* dhaba shop builder */
/* ===== DHABA builder ===== */
function buildDhaba(s,root,anim){const v=s.v;
 box(root,7.6,.14,4.8,L('#8a7a5f'),0,.07,-2.1);box(root,7.6,4,.16,L('#e6d7ba'),0,2,-4.45);box(root,7.6,.9,.18,L('#6b3a28'),0,.45,-4.4);
 for(const [x,z] of [[-3.65,.2],[3.65,.2],[-3.65,-4.3],[3.65,-4.3]])cyl(root,.055,.065,3.6,L('#5d3a1e'),x,1.85,z,8);
 box(root,.16,3.6,4.6,L('#d9c9a8'),-3.75,1.8,-2.1);// side wall left, right side open to the lane
 const roof=new T.Mesh(new T.PlaneGeometry(8.2,5.4),new T.MeshLambertMaterial({map:corrT,side:T.DoubleSide}));roof.position.set(0,3.78,-2.05);roof.rotation.x=-Math.PI/2+.1;root.add(roof);
 tpl(root,6.8,1.36,signTex(s,s.v.stove==='degh'?'Doodh patti  ·  Elaichi  ·  Paratha  ·  Samosa':'Karahi  ·  Tikka  ·  Seekh kabab  ·  Lassi'),0,3.05,.36);
 box(root,6.9,.1,.1,L('#5d3a1e'),0,3.76,.34);box(root,6.9,.1,.1,L('#5d3a1e'),0,2.34,.34);
 {const t=stripeTex(s.color,'#f3e3c2');const val=tpl(root,6.8,.4,t,0,2.12,.36,false,T.DoubleSide)}
 {const mg=grp(root,3.2,0,.5,-.28);box(mg,.05,.5,.05,L('#333'),.3,3.05,0);tpl(mg,1.0,1.25,menuTex(s),0,2.15,.025);box(mg,1.08,1.33,.04,L(W2),0,2.15,0)}
 // stove: brick bhatti + its hero pot
 const st=grp(root,-1.6,.14,-1.7);box(st,3.1,.9,1.1,L('#4a2a20'),0,.45,0);box(st,3.24,.08,1.24,L('#3a3230'),0,.94,0);box(st,.6,.46,.04,E('#120a06'),-1,.3,.56);
 const flame=new T.Mesh(new T.PlaneGeometry(.5,.32),new T.MeshBasicMaterial({color:'#ff7a26',transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false}));flame.position.set(-1,.28,.585);st.add(flame);anim.flame=flame;
 if(v.stove==='degh'){const d=grp(st,-1,.98,0);const b=sph(d,.5,L(BRASS),0,.3,0,14);b.scale.set(1,.78,1);cyl(d,.33,.41,.22,L(BRASS),0,.66,0,14);tor(d,.34,.028,L(BRASS),0,.77,0).rotation.x=Math.PI/2;cyl(d,.32,.32,.02,L('#c97b2e'),0,.76,0,14);
  kettle(st,.2,1.2,.15,.6);cyl(st,.33,.33,.03,L('#2b2b2e'),1.05,1,0,16);cyl(st,.13,.13,.014,L('#e8c98a'),1,1.03,.05,12);
  const sc=grp(st,.75,.98,.62);box(sc,.8,.26,.42,Gl('#ffffff'),0,.13,0);for(let i=0;i<4;i++)put(sc,new T.ConeGeometry(.055,.09,4),L('#d9a45e'),-.25+i*.17,.05,0);
  anim.steam=[-1.6-1,.14+1.82,-1.7];}
 else{for(const x of [-1.05,.15]){const k=grp(st,x,.98,0);const b=put(k,new T.SphereGeometry(.42,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2),L('#1c1c1c'),0,.38,0);cyl(k,.38,.38,.02,L('#b8401c'),0,.34,0,14);for(const s2 of [-1,1])tor(k,.07,.018,L('#1c1c1c'),s2*.44,.36,0,Math.PI).rotation.z=s2*Math.PI/2}
  const gr=grp(st,1.15,.98,0);box(gr,.7,.14,.45,L('#2b2b2b'),0,.07,0);box(gr,.6,.03,.36,E('#ff5a1f'),0,.14,0);for(let i=0;i<5;i++){const sk=cyl(gr,.008,.008,.62,L(STEEL),0,.19,-.16+i*.08,5);sk.rotation.z=Math.PI/2;for(let j=0;j<4;j++)sph(gr,.035,L('#8a3a1a'),-.18+j*.12,.19,-.16+i*.08,6)}
  anim.steam=[-1.6-1.05,.14+1.5,-1.7];}
 // counter in front of the stove
 box(st,3.1,.1,.5,L(W1),0,.78,.9);box(st,.08,.78,.46,L(W2),-1.5,.39,.9);box(st,.08,.78,.46,L(W2),1.5,.39,.9);
 box(st,.5,.02,.32,L(STEEL),-.4,.84,.9);for(let i=0;i<4;i++)chaiGlass(st,-.58+(i%2)*.18+(i>1?.08:0),.85,.84+(i>1?.12:0),v.stove==='degh');
 // cook
 person(root,-.7,.14,-2.45,0,v.stove==='degh'?{cloth:'#e8e0cc',shade:'#d5c6a2',cap:'#f5efe0',beard:true,apron:'#7a4a28',pour:true}:{cloth:'#f4f4f0',cap:'#ffffff',apron:'#9b1c1c',beard:true});
 if(v.stove==='degh')kettle(root,-.25,2.03,-2.12,.5).rotation.z=-.7;
 // back shelf: 8 pieces
 const sh=grp(root,1.6,0,-4.2);box(sh,3.4,2.2,.08,L(W2),0,1.95,-.12);for(const y of [1.2,1.9,2.6]){box(sh,3.3,.05,.36,L(W1),0,y,.06);box(sh,3.1,.02,.03,E('#ffd9a0'),0,y+.55,.2)}
 for(let i=0;i<18;i++){const y=[1.2,1.9,2.6][i%3]+.03,x=-1.4+((i/3|0)*.55)+rr(-.05,.05);
  if(v.shelf==='glasses'){if(i%3===2)dabba(sh,x,y,.05,.34,pick(LIDS));else for(let k=0;k<3;k++)chaiGlass(sh,x-.08+k*.08,y,.06,false,true)}
  else{if(i%2){const m=grp(sh,x,y,.05);const b=sph(m,.16,L('#a0522d'),0,.14,0,10);b.scale.y=1.1;cyl(m,.07,.09,.08,L('#8a4422'),0,.3,0,8)}else bottle(sh,x,y,.05,.4,pick(['#6b8e23','#8b0000','#c9a24a']))}}
 // seating
 if(v.seat==='charpai'){const c=grp(root,2.7,.14,-1.6,Math.PI/2);box(c,1.9,.07,.72,L('#a5824f'),0,.45,0);for(let i=0;i<6;i++)box(c,1.86,.02,.05,L(i%2?'#8a6a3c':'#c2a06a'),0,.5,-.27+i*.11);for(const [a,b] of [[-.88,-.3],[.88,-.3],[-.88,.3],[.88,.3]])box(c,.07,.45,.07,L(W2),a,.22,b)}
 else{const b=grp(root,2.6,.14,-1.4,Math.PI/2);box(b,2.2,.08,.75,L(W1),0,.74,0);for(const x of [-1,1])box(b,.08,.74,.6,L(W2),x,.37,0);for(const zz of [-.65,.65]){box(b,2.1,.06,.3,L(W1),0,.45,zz);for(const x of [-.9,.9])box(b,.06,.45,.26,L(W2),x,.22,zz)}
  const cool=grp(root,3.2,.14,-3.6);cyl(cool,.22,.22,.6,L('#2456a6'),0,.3,0,12);cyl(cool,.04,.04,.08,L(STEEL),0,.25,.23,6).rotation.x=Math.PI/2}
 ptable(root,1.6,1.2);
 // extra life: customers, plates, cylinder, buckets, crates, hanging bits
 seated(root,2.2,1.0,-1.9,v.stove==='degh'?'#7a8ba0':'#5d6d4a',false);seated(root,-2.5,1.5,1.57,v.stove==='degh'?'#a08b62':'#8a5a5a',true);
 plate(root,1.75,.74,1.05,v.stove==='degh'?'paratha':'tikka');plate(root,-1.75,.74,1.4,v.stove==='degh'?'samosa':'tikka');
 cyl(root,.19,.19,.62,L(v.stove==='degh'?'#7a4a8a':'#c0392b'),-3.4,.45,-1.2,10);cyl(root,.06,.06,.08,L(STEEL),-3.4,.8,-1.2,6);
 cyl(root,.16,.13,.3,L('#2456a6'),-3.3,.29,-2.0,10);cyl(root,.14,.11,.26,L('#e07b24'),-3.35,.27,-2.5,10);
 {const cr=grp(root,.9,.14,-3.8);box(cr,.66,.3,.44,L(v.stove==='degh'?'#c0392b':'#2456a6'),0,.15,0);for(let i=0;i<6;i++){cyl(cr,.05,.055,.2,L('#f2ead2'),-.22+(i%3)*.22,.4,-.11+((i/3)|0)*.22,8)}}
 if(v.stove==='degh'){box(root,.34,.012,.26,L('#e8e2d2'),-2.2,.75,1.7).rotation.y=.4;const rd=grp(root,-3.3,1.05,-3.9);box(rd,.36,.22,.14,L('#5a3a22'),0,0,0);cyl(rd,.05,.05,.02,L('#c9a24a'),.09,.02,.075,8).rotation.x=Math.PI/2;
  for(let i=0;i<5;i++)chaiGlass(root,-1.0+i*.14,.92,-.72,i!==2);kettle(root,-.6,1.2,-1.55,.45)}
 else{for(const x of [-.6,.0,.6]){const n=grp(root,x,2.9,-3.4);cyl(n,.004,.004,.4,L('#5a4a30'),0,.2,0,4);for(let i=0;i<5;i++)sph(n,.05,L(x?'#c47a5a':'#f0e6d0'),rr(-.06,.06),-.05-i*.06,rr(-.06,.06),6)}
  box(root,.4,.5,.4,L('#7a5a3a'),3.0,.39,.6);box(root,.4,.5,.4,L('#7a5a3a'),2.2,.39,1.7);for(let i=0;i<3;i++)cyl(root,.16,.16,.05,L('#e8c070'),-.3+i*.35,1.04,-.75,10)}
 ptable(root,-1.9,1.5,v.stove==='degh'?'#e8e2d2':'#d9d4c6');
 const C=v.chairs;pchair(root,2.2,1.0,-1.9,C[0]);pchair(root,1.0,1.5,1.9,C[1]);pchair(root,-2.5,1.5,1.57,C[2]);pchair(root,-1.3,1.5,-1.57,C[3]);
 chaiGlass(root,1.5,.74,1.1);chaiGlass(root,1.75,.74,1.3);if(v.stove!=='degh'){cyl(root,.16,.13,.05,L('#1c1c1c'),-1.9,.76,1.5,12);cyl(root,.14,.14,.01,L('#b8401c'),-1.9,.79,1.5,12)}
 // light fixtures
 if(v.stove==='degh'){for(let i=1;i<14;i++){const t=i/14,x=-3.6+t*7.2,y=3.3-Math.sin(t*Math.PI)*.3;sph(root,.032,E(['#ffd9a0','#ff9d5c','#ffe9a8','#ffb45e'][i%4]),x,y-.1,.3,6)}
  box(root,7.2,.012,.012,L('#1c1712'),0,3.12,.3);cyl(root,.008,.008,.5,L('#222'),-2.6,3.4,-1.7,4);sph(root,.05,E('#ffe2ae'),-2.6,3.12,-1.7,6)}
 else{box(root,1.2,.05,.06,E('#f4fbff'),-1.6,3.45,-1.2);box(root,1.2,.05,.06,E('#f4fbff'),1.6,3.45,-1.2);const lt=grp(root,-3.2,2.6,.25);box(lt,.18,.26,.18,L('#2b2b2b'),0,0,0);box(lt,.14,.2,.14,E('#ffb45e'),0,0,0)}
 return{anchor:[0,2.4,-1.4]}}
