/* render loop + start */
function frame(now){if(interiorFrame(now)){requestAnimationFrame(frame);return}if(!tw&&Q.length){const s=Q.shift();if(s.face){const h=hd;view=faceShop(node,s.face,h);go2(node,h,view,420);if(window.onArrive)onArrive()}else{const d=dirTo(node,s.n);go2(s.n,d,0,230)}}
 if(tw){const t=Math.min(1,(now-tw.t0)/tw.dur),e=ease(t);C.x=tw.f.x+tw.dx*e;C.z=tw.f.z+tw.dz*e;C.yaw=tw.f.yaw+tw.dy*e;C.y=1.65+(tw.mv?Math.sin(t*Math.PI*2)*.03:0);if(t>=1)tw=null;dirty=true}
 cam.position.set(C.x,C.y,C.z);cam.rotation.set(0,C.yaw,0,'YXZ');let anim=false;const tt=now*.001;
 const byD=SH.map(o=>({o,d:Math.hypot(o.front.x-C.x,o.front.z-C.z)})).sort((a,b)=>a.d-b.d);
 if(MAP){meG.position.set(C.x,0,C.z);meG.rotation.y=C.yaw;for(const o of SH){o.g.visible=true;o.pool.visible=TP.pool>0;if(o.steam)o.steam.visible=false;o.pin.visible=false;o.ml.visible=o.s===SEL||zoom>=2.6;const k=Math.max(.55,1/zoom);o.ml.scale.set(9.4*k,2.5*k,1)}setOC();if(dirty||warm>0){warm--;R.render(scene,OC);dirty=false}requestAnimationFrame(frame);return}
 for(let i=0;i<2;i++){const o=byD[i].o;PL[i].position.copy(o.anchor);PL[i].color.set(o.s.light.point);PL[i].intensity=TP.pl}
 let shown=0;for(const {o,d} of byD){const vis=d<(MAP?999:Math.max(30,Math.min(TP.ff,45)));o.g.visible=vis;o.pool.visible=vis&&TP.pool>0;if(o.steam)o.steam.visible=vis;
  const fx=o.front.x-C.x,fz=o.front.z-C.z,fc=-Math.sin(C.yaw)*fx-Math.cos(C.yaw)*fz;let pt=fc>.5&&d>2.2&&d<15?1:0;{const dc=Math.hypot(o.pin.position.x-C.x,o.pin.position.z-C.z),k=Math.min(2.3,Math.max(.7,dc/5));o.pin.scale.set(1.9*k,1.75*k,1);if(dc<3.2)pt=0;if(pt){if(shown>=2)pt=0;else shown++}}o.ml.visible=false;if(Math.abs(pt-o.pv)>.01){o.pv+=(pt-o.pv)*.14;anim=true}else o.pv=pt;o.pin.material.opacity=o.pv;o.pin.visible=o.pv>.01;
  const near=d<11&&!reduce;
  if(near&&o.steam){anim=true;const u=o.steam.userData,p=o.steam.geometry.attributes.position;for(let i=0;i<u.meta.length;i++){const m=u.meta[i],ph=(tt*m.s+m.o)%1;p.array[i*3]=u.c.x+Math.sin(tt*m.w+i)*.05+ph*.25*Math.sin(i*2.3);p.array[i*3+1]=u.c.y+ph*1.1;p.array[i*3+2]=u.c.z+Math.cos(tt*m.w*.7+i)*.05}p.needsUpdate=true}
  if(near&&o.flame)o.flame.material.opacity=.65+.25*Math.sin(tt*11)+.1*Math.sin(tt*23)}
 if(dirty||anim||tw){R.render(scene,cam);dirty=false}requestAnimationFrame(frame)}
$('load').remove();size();setTime('day');setMode(true);requestAnimationFrame(frame);
window.__calls=()=>{R.render(scene,cam);return R.info.render.calls};window.__tri=()=>{let t=0;scene.traverse(o=>{if(o.isMesh){const g=o.geometry;t+=(g.index?g.index.count:g.attributes.position.count)/3}});return Math.round(t)};
