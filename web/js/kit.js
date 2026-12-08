/* token materials, shape helpers, bake(), props, shop shell helpers */
/* ===== the kit: everything static is baked into 3 merged buffers per shop ===== */
// a "token" material only records which buffer and colour a part belongs to; it is never drawn
const TK={};const tk=(b,c)=>TK[b+c]||(TK[b+c]=Object.assign(new T.MeshBasicMaterial(),{userData:{b,c:new T.Color(c)}}));
const L=c=>tk('L',c),E=c=>tk('E',c),Gl=c=>tk('G',c);
const put=(p,geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);p.add(o);return o};
const box=(p,w,h,d,m,x,y,z)=>put(p,new T.BoxGeometry(w,h,d),m,x,y,z);
const cyl=(p,rt,rb,h,m,x,y,z,s=12)=>put(p,new T.CylinderGeometry(rt,rb,h,s),m,x,y,z);
const sph=(p,r,m,x,y,z,s=10)=>put(p,new T.SphereGeometry(r,s,Math.max(6,s-2)),m,x,y,z);
const tor=(p,r,t,m,x,y,z,arc=Math.PI*2)=>put(p,new T.TorusGeometry(r,t,6,14,arc),m,x,y,z);
const grp=(p,x,y,z,ry=0)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);return g};
function bake(root,lit){root.updateMatrixWorld(true);const B={L:[],E:[],G:[]},keep=[];
 root.traverse(o=>{if(!o.isMesh)return;const u=o.material.userData;if(!u||!u.b){keep.push(o);return}let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);
  const n=g.attributes.position.count,c=new Float32Array(n*3);for(let i=0;i<n;i++){c[i*3]=u.c.r;c[i*3+1]=u.c.g;c[i*3+2]=u.c.b}g.setAttribute('color',new T.BufferAttribute(c,3));g.deleteAttribute('uv');B[u.b].push(g)});
 const out=new T.Group();
 for(const [k,gs] of Object.entries(B)){if(!gs.length)continue;const m=new T.BufferGeometry();for(const a of ['position','normal','color']){const arr=new Float32Array(gs.reduce((s,g)=>s+g.attributes[a].array.length,0));let o=0;for(const g of gs){arr.set(g.attributes[a].array,o);o+=g.attributes[a].array.length}m.setAttribute(a,new T.BufferAttribute(arr,3))}
  const mat=k==='L'?lit:k==='E'?new T.MeshBasicMaterial({vertexColors:true}):(()=>{const g=new T.MeshPhongMaterial({vertexColors:true,transparent:true,opacity:.24,shininess:90,depthWrite:false});GLS.push(g);return g})();
  const mesh=new T.Mesh(m,mat);if(k==='G')mesh.renderOrder=2;out.add(mesh)}
 for(const o of keep){o.updateMatrixWorld();const w=o.matrixWorld.clone();o.parent.remove(o);w.decompose(o.position,o.quaternion,o.scale);out.add(o)}
 return out}
// textured pieces stay real meshes (signs, menus, awnings)
const tpl=(p,w,h,tex,x,y,z,basic=true,side)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),basic?new T.MeshBasicMaterial({map:tex,side:side||T.FrontSide}):new T.MeshLambertMaterial({map:tex,side:side||T.FrontSide}));m.position.set(x,y,z);p.add(m);return m};
/* --- shared small parts --- */
const W1='#6b4426',W2='#3b2414',STEEL='#b9c0c6',BRASS='#c9973f',LIDS=['#c0392b','#1e6e46','#2456a6','#e07b24','#c9a24a','#6b3fa0'];
const jar=(p,x,y,z,s,fill,lid)=>{const g=grp(p,x,y,z);cyl(g,s*.42,s*.46,s*.9,L(fill),0,s*.45,0,10);cyl(g,s*.5,s*.52,s,Gl('#ffffff'),0,s*.5,0,10);cyl(g,s*.52,s*.52,s*.13,L(lid),0,s*1.05,0,10);box(g,s*.5,s*.28,.01,L('#f5edd8'),0,s*.5,s*.52);return g};
const dabba=(p,x,y,z,s,lid)=>{const g=grp(p,x,y,z);cyl(g,s*.5,s*.46,s*.9,L(STEEL),0,s*.45,0,12);cyl(g,s*.53,s*.53,s*.12,L(lid),0,s*.95,0,12);return g};
const packet=(p,x,y,z,w,h,c,lean=0)=>{const b=box(p,w,h,.07,L(c),x,y+h/2,z);b.rotation.z=lean;box(p,w*.8,h*.32,.075,L('#f5edd8'),x,y+h*.62,z).rotation.z=lean};
const bottle=(p,x,y,z,s,c)=>{const g=grp(p,x,y,z);cyl(g,s*.34,s*.38,s*.8,L(c),0,s*.4,0,10);cyl(g,s*.13,s*.2,s*.3,L(c),0,s*.92,0,8);cyl(g,s*.15,s*.15,s*.1,L('#c9a24a'),0,s*1.1,0,8)};
const chaiGlass=(p,x,y,z,full=true,down=false)=>{const g=grp(p,x,y,z);cyl(g,.032,.026,.085,Gl('#eaf4f2'),0,.043,0,8);if(full&&!down)cyl(g,.029,.024,.055,L('#b45f1d'),0,.05,0,8);if(down){g.rotation.x=Math.PI;g.position.y+=.085}};
const sack=(p,x,z,grain,label,s=1)=>{const g=grp(p,x,.05,z);g.scale.setScalar(s);const b=sph(g,.34,L('#a5824f'),0,.3,0);b.scale.set(1,.82,1);tor(g,.21,.045,L('#9a7746'),0,.56,0).rotation.x=Math.PI/2;cyl(g,.2,.2,.03,L(grain),0,.55,0,12);box(g,.2,.13,.015,L(label),0,.3,.33)};
function person(p,x,y,z,ry,o){const g=grp(p,x,y,z,ry),skin=L('#c68a5e'),cloth=L(o.cloth);
 const t=cyl(g,.2,.29,.76,cloth,0,1.05,0,12);t.scale.z=.78;box(g,.05,.48,.02,L(o.shade||o.cloth),0,1.1,.19);
 sph(g,.142,skin,0,1.61,0);const h=sph(g,.145,L('#241a12'),0,1.645,-.012);h.scale.set(1,.82,1);
 if(o.cap)cyl(g,.103,.113,.075,L(o.cap),0,1.715,0,12);if(o.beard){const b=sph(g,.112,L('#2e2118'),0,1.515,.045);b.scale.set(.92,.78,.8)}
 sph(g,.03,skin,0,1.57,.142,6);for(const s of [-1,1])sph(g,.013,L('#17110c'),s*.05,1.615,.13,6);
 if(o.vest)box(g,.5,.48,.42,L(o.vest),0,1.18,-.01);if(o.apron)box(g,.44,.55,.02,L(o.apron),0,.88,.21);
 for(const s of [-1,1]){if(o.pour&&s>0){const a=cyl(g,.052,.062,.52,cloth,.34,1.5,.18,8);a.rotation.z=-.5;a.rotation.x=-.4;sph(g,.052,skin,.46,1.72,.32,6);continue}
  const a=cyl(g,.052,.062,.5,cloth,s*.3,1.12,.16,8);a.rotation.z=s*.48;a.rotation.x=-.8;sph(g,.052,skin,s*.39,.93,.38,6)}return g}
function seated(p,x,z,ry,cloth,cap){const g=grp(p,x,0,z,ry),skin=L('#b57a4e'),cl=L(cloth);const t=cyl(g,.19,.26,.62,cl,0,.86,0,10);t.scale.z=.8;sph(g,.135,skin,0,1.36,0,8);const h=sph(g,.138,L('#1d140d'),0,1.395,-.01,8);h.scale.set(1,.82,1);if(cap)cyl(g,.098,.108,.07,L(cap),0,1.465,0,10);
 for(const s2 of [-1,1]){const th=box(g,.13,.15,.42,L('#3a3f4a'),s2*.11,.47,.18);box(g,.12,.44,.13,L('#3a3f4a'),s2*.11,.22,.36);const a=cyl(g,.045,.055,.44,cl,s2*.27,.95,.14,6);a.rotation.z=s2*.4;a.rotation.x=-.8}}
const plate=(p,x,y,z,food)=>{cyl(p,.12,.1,.02,L('#e8e2d2'),x,y+.01,z,10);if(food==='paratha')cyl(p,.09,.09,.015,L('#d9b06a'),x,y+.028,z,10);else if(food==='samosa'){for(let i=0;i<3;i++)put(p,new T.ConeGeometry(.04,.07,4),L('#d9a45e'),x-.04+i*.04,y+.05,z)}else for(let i=0;i<4;i++)sph(p,.03,L('#8a3a1a'),x-.05+i*.033,y+.04,z,5)};
const ptable=(p,x,z,c='#e8e2d2')=>{cyl(p,.42,.42,.04,L(c),x,.72,z,16);cyl(p,.05,.05,.7,L('#c9c2ae'),x,.36,z,8);cyl(p,.3,.34,.04,L('#c9c2ae'),x,.03,z,12)};
const pchair=(p,x,z,ry,c)=>{const g=grp(p,x,0,z,ry),m=L(c);box(g,.44,.04,.42,m,0,.46,0);const b=box(g,.44,.5,.04,m,0,.78,-.2);b.rotation.x=-.1;for(const [a,d] of [[-.19,-.18],[.19,-.18],[-.19,.18],[.19,.18]])box(g,.045,.46,.045,m,a,.23,d)};
const kettle=(p,x,y,z,s)=>{const g=grp(p,x,y,z);const b=sph(g,s*.5,L(STEEL),0,0,0);b.scale.y=.82;cyl(g,s*.16,s*.2,s*.16,L(STEEL),0,s*.42,0,8);const sp=cyl(g,s*.045,s*.075,s*.55,L(STEEL),s*.5,s*.18,0,6);sp.rotation.z=-.85;tor(g,s*.3,s*.035,L('#2b2b2b'),0,s*.3,0,Math.PI);return g};
function signTex(s,sub){sub=s.sub||sub;return cnv(1024,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,s.color);gr.addColorStop(1,'#0b0b0b');g.globalAlpha=1;g.fillStyle=s.color;g.fillRect(0,0,w,h);g.fillStyle=gr;g.globalAlpha=.35;g.fillRect(0,0,w,h);g.globalAlpha=1;
 g.strokeStyle=s.trim;g.lineWidth=8;g.strokeRect(10,10,w-20,h-20);g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=2;g.strokeRect(22,22,w-44,h-44);
 if(s.type==='dhaba')[[46,46],[w-46,46],[46,h-46],[w-46,h-46]].forEach(([x,y])=>{for(let i=0;i<6;i++){const a=i*Math.PI/3;g.fillStyle='#e2543e';g.beginPath();g.ellipse(x+Math.cos(a)*13,y+Math.sin(a)*13,8,5,a,0,7);g.fill()}g.fillStyle='#ffd94a';g.beginPath();g.arc(x,y,6,0,7);g.fill()});
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff4d0';fit(g,s.name.toUpperCase(),860,72,800);g.fillText(s.name.toUpperCase(),w/2,72);
 g.fillStyle='#fff';fit(g,s.ur,700,44,600,'"Noto Nastaliq Urdu",serif');g.fillText(s.ur,w/2,150);g.fillStyle=s.trim;fit(g,sub,860,30,600);g.fillText(sub,w/2,214)})}
function menuTex(s){return cnv(512,640,(g,w,h)=>{g.fillStyle='#20291f';g.fillRect(0,0,w,h);g.strokeStyle=s.trim;g.lineWidth=6;g.strokeRect(10,10,w-20,h-20);g.fillStyle='#ffe9a8';g.textAlign='center';g.font='800 52px "Baloo 2"';g.fillText('MENU',w/2,66);
 g.textAlign='left';s.items.forEach(([n,p],i)=>{const y=150+i*68;g.fillStyle='#f6e9d4';fit(g,n,300,32,700);g.fillText(n,36,y);g.fillStyle='#ffd98a';g.textAlign='right';g.font='700 32px "Baloo 2"';g.fillText(p.replace('Rs ','Rs '),w-36,y);g.textAlign='left';g.strokeStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(36,y+16);g.lineTo(w-36,y+16);g.stroke()});
 g.fillStyle='#ff9d5c';g.textAlign='center';fit(g,s.tag,440,26,700);g.fillText(s.tag,w/2,h-30)})}
function stripeTex(a,b){return cnv(256,48,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?b:a;g.fillRect(i*32,0,32,48)}},[3,1])}
/* ===== Spec v1.1 shared kit helpers — the frame is written ONCE here; niche builders only add what is specific to their niche =====
   Palette rule (v1.1 §10): no pure-white walls (lightness ≤92%), floor darker than the walls, one brand accent inside. */
function shopShell(p,s,o){box(p,7.2,.1,4.5,L(o.floor),0,.05,-2.15);box(p,7.2,3.9,.14,L(o.wall),0,1.95,-4.28);
 for(const x of [-3.55,3.55])box(p,.16,3.9,4.4,L(o.wallSide||o.wall),x,1.95,-2.1);box(p,7.2,.16,4.5,L(o.ceil||o.wall),0,3.92,-2.15);
 box(p,7.2,.42,.05,L(o.skirt),0,.26,-4.18);for(const x of [-3.44,3.44])box(p,.05,.42,4.3,L(o.skirt),x,.26,-2.1);// darker skirting board
 box(p,.6,3.9,.42,L(s.color),-3.28,1.95,.02);box(p,.6,3.9,.42,L(s.color),3.28,1.95,.02);box(p,7.2,.72,.42,L(s.color),0,3.5,.02);
 box(p,5.6,.05,.03,E(s.trim),0,3.55,-4.18);return p}// brand-colour LED accent strip inside, under the ceiling on the back wall
function glassFront(p,o){const alu=L(o.frame);for(const cx of [-1.85,.55]){put(p,new T.PlaneGeometry(2.15,2.45),Gl(o.tint),cx,1.55,.04);box(p,2.15,.06,.08,alu,cx,2.8,.04);box(p,2.15,.06,.08,alu,cx,.3,.04);box(p,.06,2.5,.08,alu,cx-1.07,1.55,.04);box(p,.06,2.5,.08,alu,cx+1.07,1.55,.04)}box(p,.07,2.7,.09,alu,2.85,1.65,.04);const dr=box(p,1.05,2.55,.05,L(o.door),3.05,1.6,-.7);dr.rotation.y=.85}
/* Open front, defined (v1.1 §8): a kickboard exactly 0.5 m tall, a shutter box above, and NOTHING floating —
   every prop a builder adds at an open front must rest on the kickboard/floor or hang from the shutter box or a rail. */
function openFront(p,s){box(p,7.0,.5,.18,L(s.color),0,.25,.08);box(p,7.0,.34,.22,L('#6d7276'),0,3.18,.06);for(let i=0;i<4;i++)box(p,7.0,.03,.23,L('#4e5459'),0,3.06+i*.08,.06)}
function heroPlinth(p,x,z,o){const g=grp(p,x,0,z),st=(o&&o.style)||'dark';
 if(st==='marble'){box(g,.8,.14,.64,L('#3a2a1e'),0,.07,0);box(g,.68,.82,.52,L('#e9e2d2'),0,.55,0);box(g,.82,.06,.66,L('#f4eee0'),0,.99,0)}
 else if(st==='green'){box(g,.84,.14,.66,L('#14532d'),0,.07,0);box(g,.72,1.05,.54,L('#eef7ee'),0,.66,0);box(g,.76,.06,.58,L('#ffffff'),0,1.22,0)}
 else{box(g,.8,.14,.64,L('#1e293b'),0,.07,0);box(g,.68,.82,.52,L('#eef2f6'),0,.55,0);box(g,.82,.06,.66,L('#ffffff'),0,.99,0)}return g}
function counterBase(p,s,o){const g=grp(p,.45,0,-1.75);box(g,3.2,.9,.68,L(o.front),0,.48,0);box(g,3.36,.07,.84,L(o.top),0,.96,0);if(o.band)box(g,3.2,.18,.68,L(s.color),0,.18,0);return g}
function fixture(p,kind,color){if(kind==='tubes'){for(const x of [-1.7,1.7])box(p,1.7,.05,.07,E(color),x,3.72,-1.9)}else{cyl(p,.008,.008,.55,L('#222'),.4,3.65,-1.6,4);sph(p,.055,E(color),.4,3.32,-1.6,6);box(p,.9,.04,.05,E(color),-1.8,3.4,-.4)}}
function streetBoard(p,x,z,tex,ry,color){const g=grp(p,x,0,z,ry||0);box(g,.74,.98,.05,L(color||'#334155'),0,.64,0);if(tex)tpl(g,.66,.82,tex,0,.64,.03);box(g,.05,.62,.05,L('#334155'),-.32,.31,-.12);box(g,.05,.62,.05,L('#334155'),.32,.31,-.12);return g}
