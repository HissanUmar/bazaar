/* market layout, shops in the scene, walk graph, movement, input */
/* ===== grid market: 3 bazaar lanes (east-west) x 3 galis (north-south) ===== */
const LZ=[-18,0,18],LX=[-24,0,24],D2R=Math.PI/180,RO=999;
const SL=[];for(const z0 of LZ)for(const side of [-1,1])for(const x of [-16,-8,8,16])SL.push({z0,side,x});
SL.sort((a,b)=>(a.z0-b.z0)||(a.x-b.x)||(a.side-b.side));SHOPS.forEach((s,i)=>Object.assign(s,SL[i]));
const place=s=>({x:s.x,z:s.z0+s.side*4,ry:s.side<0?0:Math.PI});
const mat=(c,map)=>new T.MeshLambertMaterial(map?{map}:{color:c});
const road=window.ROAD=new T.Mesh(new T.PlaneGeometry(70,70),mat('#26241f'));road.rotation.x=-Math.PI/2;road.position.y=-.03;scene.add(road);
{const t=pavT.clone();t.needsUpdate=true;t.repeat.set(24,1);for(const z0 of LZ)for(const sd of [-1,1]){const m=new T.Mesh(new T.PlaneGeometry(48,1.4),new T.MeshLambertMaterial({map:t}));m.rotation.x=-Math.PI/2;m.position.set(0,.005,z0+sd*3.3);scene.add(m)}}
const brickMat=(()=>{const t=brickT.clone();t.needsUpdate=true;t.repeat.set(2,2);return new T.MeshLambertMaterial({map:t})})();
const bgeo=[];const wb=(x0,x1,z0,z1,h=5.2)=>{const g=new T.BoxGeometry(x1-x0,h,z1-z0);g.translate((x0+x1)/2,h/2,(z0+z1)/2);bgeo.push(g.toNonIndexed())};
for(let b=0;b<2;b++){const za=LZ[b]+4,zb=LZ[b+1]-4;for(const xv of LX){if(xv>-24)wb(xv-4.2,xv-4,za,zb);if(xv<24)wb(xv+4,xv+4.2,za,zb)}}// gali walls
for(const zs of [-1,1]){const zf=zs*22;wb(-4.2,4.2,Math.min(zf,zf+zs*.3),Math.max(zf,zf+zs*.3));for(const sx of [-1,1])wb(Math.min(sx*19.8,sx*28.4),Math.max(sx*19.8,sx*28.4),Math.min(zf,zf+zs*.3),Math.max(zf,zf+zs*.3))}// outer lane faces
for(const sx of [-1,1])wb(Math.min(sx*28,sx*28.6),Math.max(sx*28,sx*28.6),-27,27,6);for(const sz of [-1,1])wb(-28.6,28.6,Math.min(sz*27,sz*27.6),Math.max(sz*27,sz*27.6),6);// perimeter
{const n=bgeo.reduce((a,g)=>a+g.attributes.position.count,0),pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2);let o=0,u=0;for(const g of bgeo){pos.set(g.attributes.position.array,o);nor.set(g.attributes.normal.array,o);uv.set(g.attributes.uv.array,u);o+=g.attributes.position.array.length;u+=g.attributes.uv.array.length}
 const m=new T.BufferGeometry();m.setAttribute('position',new T.BufferAttribute(pos,3));m.setAttribute('normal',new T.BufferAttribute(nor,3));m.setAttribute('uv',new T.BufferAttribute(uv,2));scene.add(new T.Mesh(m,brickMat))}
window.CORE=null;
const shadeT=cnv(128,64,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.35,'rgba(255,255,255,.9)');gr.addColorStop(.55,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);const m=g.getImageData(0,0,w,h);for(let x=0;x<w;x++){const e=Math.min(1,Math.min(x,w-x)/18);for(let y=0;y<h;y++)m.data[(y*w+x)*4+3]*=e}g.putImageData(m,0,0)});
const SH=[];window.SHX=SH;
for(const s of SHOPS){const root=new T.Group(),anim={};const info=BUILDERS[s.type](s,root,anim);
 const lit=new T.MeshLambertMaterial({vertexColors:true,emissive:new T.Color(s.light.glow),emissiveIntensity:s.light.k});const g=bake(root,lit);
 const P0=place(s);g.position.set(P0.x,0,P0.z);g.rotation.y=P0.ry;scene.add(g);g.updateMatrixWorld(true);
 const n=new T.Vector3(Math.sin(P0.ry),0,Math.cos(P0.ry));
 const pool=new T.Mesh(new T.PlaneGeometry(6,6),new T.MeshBasicMaterial({map:glowT,color:s.light.pool,transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false}));pool.rotation.x=-Math.PI/2;pool.position.set(P0.x+n.x*1.4,.01,P0.z+n.z*1.4);scene.add(pool);POOLS.push(pool);
 const sh=new T.Mesh(new T.PlaneGeometry(8.4,3.2),new T.MeshBasicMaterial({map:shadeT,color:'#000',transparent:true,opacity:0,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.rotation.z=P0.ry;sh.position.set(P0.x+n.x*.7,.012,P0.z+n.z*.7);sh.renderOrder=1;scene.add(sh);SHADE.push(sh);
 const a=new T.Vector3(...info.anchor).applyMatrix4(g.matrixWorld);
 let steam=null;if(anim.steam){const N=28,pos=new Float32Array(N*3),meta=[];for(let i=0;i<N;i++)meta.push({o:rnd(),s:rr(.14,.3),w:rr(.5,1.4)});const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));
  steam=new T.Points(geo,new T.PointsMaterial({color:'#f4ede0',size:.09,transparent:true,opacity:.32,depthWrite:false}));steam.userData={c:new T.Vector3(...anim.steam).applyMatrix4(g.matrixWorld),meta};scene.add(steam)}
 const flame=g.children.find(o=>o.material&&o.material.blending===T.AdditiveBlending&&o.geometry.parameters&&o.geometry.parameters.width===.5);
 g.traverse(o=>o.userData.shop=s);
 const num=p=>+String(p).replace(/[^0-9.\/]/g,'').split('/')[0]||0,ps=s.items.map(i=>num(i[1])).filter(Boolean),lo=Math.min(...ps),hi=Math.max(...ps),fmt=v=>'Rs '+v.toLocaleString('en-PK');
 s.range=lo===hi?fmt(lo):`${fmt(lo)} – ${fmt(hi)}`;
 // street info card: hangs beside the shopfront, over the pavement
 const pc=document.createElement('canvas');pc.width=512;pc.height=470;const q=pc.getContext('2d');
 q.fillStyle='rgba(255,250,241,.97)';q.beginPath();q.roundRect(4,4,504,462,26);q.fill();q.fillStyle=s.color;q.beginPath();q.roundRect(4,4,504,118,[26,26,0,0]);q.fill();
 q.textBaseline='middle';q.fillStyle='#fff';fit(q,s.name,470,44,800);q.fillText(s.name,22,46);q.globalAlpha=.88;fit(q,s.kind,470,28,600);q.fillText(s.kind,22,94);q.globalAlpha=1;
 q.fillStyle='#2a1d14';fit(q,s.range,470,40,800);q.fillText(s.range,22,160);q.fillStyle='#e6d3ae';q.fillRect(22,190,468,3);
 const shown=s.items.slice(0,5);shown.forEach(([nm,pr],k)=>{const y=222+k*44;q.fillStyle='#3b2b1d';q.font='600 27px "Baloo 2",sans-serif';q.textAlign='right';const pw=q.measureText(pr).width;q.fillText(pr,490,y);q.textAlign='left';fit(q,nm,440-pw,27,500);q.fillText(nm,22,y)});
 q.fillStyle='#8a7560';q.font='600 23px "Baloo 2",sans-serif';q.fillText((s.items.length>5?`+${s.items.length-5} more · `:'')+'tap the shop for the full list',22,444);
 const pt=new T.CanvasTexture(pc);pt.colorSpace=T.SRGBColorSpace;pt.anisotropy=4;const pin=new T.Sprite(new T.SpriteMaterial({map:pt,transparent:true,depthTest:false,depthWrite:false,opacity:0,toneMapped:false}));
 const tx=Math.cos(P0.ry),tz=-Math.sin(P0.ry);pin.scale.set(1.9,1.75,1);const fe=Math.sign(s.x)*(Math.abs(s.x)>12?1:-1);pin.position.set(P0.x+fe*4.85,3.4,P0.z+n.z*.9);pin.renderOrder=10;scene.add(pin);
 // map label: name + niche, sits over the roof in the isometric view
 const mc=document.createElement('canvas');mc.width=512;mc.height=136;const w=mc.getContext('2d');w.fillStyle='rgba(255,250,241,.97)';w.beginPath();w.roundRect(4,4,504,128,24);w.fill();w.fillStyle=s.color;w.beginPath();w.arc(40,68,16,0,7);w.fill();
 w.textBaseline='middle';w.fillStyle='#2a1d14';fit(w,s.name,430,42,800);w.fillText(s.name,68,46);w.fillStyle='#6b5a48';const l2=`${s.kind} · ${s.range}`;fit(w,l2,430,28,600);w.fillText(l2,68,96);
 const mt=new T.CanvasTexture(mc);mt.colorSpace=T.SRGBColorSpace;mt.anisotropy=4;const ml=new T.Sprite(new T.SpriteMaterial({map:mt,transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));ml.scale.set(6.6,1.75,1);ml.position.set(P0.x-n.x*2.2,5.6,P0.z-n.z*2.2);ml.renderOrder=11;ml.visible=false;scene.add(ml);
 SH.push({s,lit,g,pool,anchor:a,steam,flame,pin,ml,front:new T.Vector3(P0.x,0,P0.z),pv:0})}
// lamps at the junctions
for(const lx of LX)for(const lz of LZ){const lp=new T.Group();lp.position.set(lx+3.2,0,lz-3.2);scene.add(lp);const pole=new T.Mesh(new T.CylinderGeometry(.05,.07,4.4,8),mat('#2c3138'));pole.position.y=2.2;lp.add(pole);
 const head=new T.Mesh(new T.SphereGeometry(.12,8,6),new T.MeshBasicMaterial({color:'#ffd9a0'}));head.position.y=4.4;lp.add(head);const gl=new T.Mesh(new T.PlaneGeometry(4,4),new T.MeshBasicMaterial({map:glowT,color:'#4a3a28',transparent:true,blending:T.AdditiveBlending,depthWrite:false}));gl.rotation.x=-Math.PI/2;gl.position.y=-.15;lp.add(gl);LAMPS.push({head,gl})}
/* ===== movement graph: lane nodes every 2 m, shared at junctions ===== */
const NODES=[],ADJ=[],KEY={};const addN=(x,z)=>{const k=x+','+z;if(KEY[k]!==undefined)return KEY[k];NODES.push([x,z]);ADJ.push([]);return KEY[k]=NODES.length-1};const link=(a,b)=>{ADJ[a].push(b);ADJ[b].push(a)};
for(const z of LZ){let p=-1;for(let x=-24;x<=24;x+=2){const i=addN(x,z);if(p>=0)link(p,i);p=i}}
for(const x of LX){let p=-1;for(let z=-18;z<=18;z+=2){const i=addN(x,z);if(p>=0&&!ADJ[p].includes(i))link(p,i);p=i}}
const dirTo=(a,b)=>{const dx=NODES[b][0]-NODES[a][0],dz=NODES[b][1]-NODES[a][1],l=Math.hypot(dx,dz);return[dx/l,dz/l]};
const yawOf=h=>Math.atan2(-h[0],-h[1]);
const best=(i,h,min)=>{let bi=-1,bd=min;for(const j of ADJ[i]){const d=dirTo(i,j),dt=d[0]*h[0]+d[1]*h[1];if(dt>bd){bd=dt;bi=j}}return bi};
const side=(i,h,s)=>{for(const j of ADJ[i]){const d=dirTo(i,j),dt=d[0]*h[0]+d[1]*h[1],cr=h[0]*d[1]-h[1]*d[0];if(Math.abs(dt)<.35&&Math.sign(cr)===s)return d}return null};
let node=KEY['-24,18'],hd=[1,0],view=0,tw=null,dirty=true;const C={x:-24,z:18,yaw:-Math.PI/2,y:1.65};
// 60° to look at shops; a full 90° only where a side street opens that way
const lookAng=(n,h,v)=>!v?0:v*(side(n,h,v===1?-1:1)?Math.PI/2:1.05);
const busy=()=>tw&&performance.now()-tw.t0<tw.dur*.6;
function go2(nn,nh,nv,dur){const ty=yawOf(nh)+lookAng(nn,nh,nv);let dy=ty-C.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));const p=NODES[nn];tw={t0:performance.now(),dur,f:{...C},dx:p[0]-C.x,dz:p[1]-C.z,dy,mv:nn!==node};node=nn;hd=nh;view=nv;updStatus()}
const cont=(j,m)=>{const k=best(j,m,.7);return k<0?m:dirTo(j,k)};
const sideDir=()=>view?side(node,hd,view===1?-1:1):null;
const fwd=()=>{if(busy())return;if(view){const d=sideDir();if(!d)return;const j=best(node,d,.85);if(j>=0)go2(j,cont(j,dirTo(node,j)),0,520);return}const j=best(node,hd,.85);if(j>=0)go2(j,cont(j,dirTo(node,j)),0,520)};
const back=()=>{if(busy())return;const j=best(node,[-hd[0],-hd[1]],.85);if(j<0)return;const m=dirTo(node,j),c=cont(j,m);go2(j,[-c[0],-c[1]],view,520)};
const look=d=>{if(busy())return;const v=Math.max(-1,Math.min(1,view+d));if(v!==view)go2(node,hd,v,380)};
const turnTo=h=>{if(h&&!busy())go2(node,h,0,460)};
const where=()=>{const [x,z]=NODES[node],ln=['North bazaar','Middle bazaar','South bazaar'][LZ.indexOf(z)],gl=['West gali','Centre gali','East gali'][LX.indexOf(x)];return ln&&gl?`${ln} × ${gl}`:ln||gl}
function updStatus(){$('fw').disabled=view?!sideDir():best(node,hd,.85)<0;$('bk').disabled=best(node,[-hd[0],-hd[1]],.85)<0;$('ll').disabled=view===1;$('lr').disabled=view===-1;
 const L=!view&&side(node,hd,-1),Rt=!view&&side(node,hd,1);$('jl').style.display='none';$('jr').style.display='none';$('jn').style.display='none';$('nx').hidden=!ROUTE;if(ROUTE)$('nx').textContent=Q.length?'Walking…':ROUTE.leg<ROUTE.seq.length-1?`Next stop ${ROUTE.leg+2} ▶`:'Last stop ✓';
 const near=SH.filter(o=>Math.hypot(o.front.x-NODES[node][0],o.front.z-NODES[node][1])<5.2).map(o=>o.s.name);
 if(typeof MAP!=='undefined'&&MAP){hint.textContent='Tap a shop for prices · drag to turn the map';return}
 hint.textContent=[where(),(L||Rt)&&!view?'junction: look ◀ ▶ then ↑ to turn':'',view&&sideDir()?'↑ to walk this way':'',view===1?'looking left':view===-1?'looking right':'',near.join(' · ')].filter(Boolean).join(' — ')}
$('nx').onclick=()=>{window.SEARCH.next();window.renderRoute&&renderRoute()};$('fw').onclick=fwd;$('bk').onclick=back;$('ll').onclick=()=>look(1);$('lr').onclick=()=>look(-1);$('ta').onclick=()=>turnTo([-hd[0],-hd[1]]);$('jl').onclick=()=>turnTo(side(node,hd,-1));$('jr').onclick=()=>turnTo(side(node,hd,1));
addEventListener('keydown',e=>{if(INSIDE)return;const k=e.key;if(k==='ArrowUp'||k==='w')fwd();else if(k==='ArrowDown'||k==='s')back();else if(k==='ArrowLeft'||k==='a')look(1);else if(k==='ArrowRight'||k==='d')look(-1);else if(k===' ')turnTo([-hd[0],-hd[1]]);else return;e.preventDefault()});
let sx0=null;cv.addEventListener('pointerdown',e=>{sx0=e.clientX});cv.addEventListener('pointerup',e=>{if(sx0===null||INSIDE)return;const dx=e.clientX-sx0;sx0=null;if(MAP){if(Math.abs(dx)>8)return}else if(Math.abs(dx)>50){look(dx>0?1:-1);return}
 const r=cv.getBoundingClientRect(),rc=new T.Raycaster();rc.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),MAP?OC:cam);const h=rc.intersectObjects(SH.filter(o=>o.g.visible).map(o=>o.g),true)[0];if(h&&(MAP||h.distance<14)){const sh=h.object.userData.shop;if(MAP){SEL=sh;const o=SH.find(o=>o.s===sh);fx0=o.front.x;fz0=o.front.z;zoom=Math.max(zoom,2.2);dirty=true}openShop(sh)}else if(MAP&&Math.abs(dx)<8){SEL=null;dirty=true}});
function size(){const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=Math.max(55,Math.min(86,2*Math.atan(Math.tan(46*Math.PI/180)/cam.aspect)*180/Math.PI));cam.updateProjectionMatrix();dirty=true}
new ResizeObserver(size).observe(cv);
const ease=t=>t<.5?2*t*t:1-(-2*t+2)**2/2,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
