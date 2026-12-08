/* interior: glide the camera into a seat / to the counter, then show the menu as real HTML
   (crisp at any size, screen-reader friendly, zero GPU cost). The 3D shop stays behind it. */
const INT={
 dhaba:{mode:'booklet',inside:{eye:[-2.1,1.15,.2],at:[.9,.55,-3.8]},outside:{eye:[1.5,1.15,3.1],at:[-.4,.75,-2.6]}},
 bakery:{mode:'screen',eye:[0,1.62,1.1],at:[0,.55,-3.2]},
 kiryana:{mode:'screen',eye:[0,1.62,1.1],at:[0,.55,-3.2]},
 mithai:{mode:'screen',eye:[0,1.62,1.1],at:[0,.5,-3.2]},
};
const interiorOf=s=>{const p=INT[s.type];if(!p)return null;if(p.mode==='booklet'){const out=s.v.stove==='degh';return{mode:'booklet',out,...(out?p.outside:p.inside)}}return p};
window.INSIDE=null;
const _tmpCam=new T.PerspectiveCamera();
const poseAt=(o,eye,at)=>{const e=o.g.localToWorld(new T.Vector3(...eye)),a=o.g.localToWorld(new T.Vector3(...at));_tmpCam.position.copy(e);_tmpCam.lookAt(a);return{p:e,q:_tmpCam.quaternion.clone()}};
function enterShop(o){const it=interiorOf(o.s);if(!it||INSIDE)return;
 if(MAP)walkTo(o);
 cam.position.set(C.x,C.y,C.z);cam.rotation.set(0,C.yaw,0,'YXZ');
 INSIDE={o,it,from:{p:cam.position.clone(),q:cam.quaternion.clone()},to:poseAt(o,it.eye,it.at),t0:performance.now(),dur:reduce?1:1100,leaving:false};
 for(const s of SH){s.pin.visible=false;s.pin.material.opacity=0;s.pv=0}
 PL[0].position.copy(o.anchor);PL[0].color.set(o.s.light.point);PL[0].intensity=Math.max(TP.pl,8);
 $('fig').classList.add('inside');setTimeout(()=>openMenu(o,it),reduce?0:700);dirty=true}
function leaveShop(){if(!INSIDE||INSIDE.leaving)return;closeMenu();const f={p:cam.position.clone(),q:cam.quaternion.clone()};
 cam.position.set(C.x,C.y,C.z);cam.rotation.set(0,C.yaw,0,'YXZ');
 INSIDE.from=f;INSIDE.to={p:cam.position.clone(),q:cam.quaternion.clone()};cam.position.copy(f.p);cam.quaternion.copy(f.q);
 INSIDE.t0=performance.now();INSIDE.dur=reduce?1:800;INSIDE.leaving=true}
// called first thing in frame(); returns true while the interior owns the camera
function interiorFrame(now){if(!INSIDE)return false;const I=INSIDE,t=Math.min(1,(now-I.t0)/I.dur),e=ease(t);
 cam.position.lerpVectors(I.from.p,I.to.p,e);cam.quaternion.slerpQuaternions(I.from.q,I.to.q,e);
 if(t<1||dirty){R.render(scene,cam);dirty=false}
 if(t>=1&&I.leaving){INSIDE=null;$('fig').classList.remove('inside');dirty=true;updStatus();return false}
 return true}

/* ---------- menu overlay ---------- */
const PER_PAGE=9;
function pagesOf(s){const pg=[];for(const sec of s.menu){for(let i=0;i<sec.items.length;i+=PER_PAGE)pg.push({title:sec.section+(i?' (cont.)':''),items:sec.items.slice(i,i+PER_PAGE)})}return pg}
const priceTxt=it=>'Rs '+it.price.toLocaleString('en-US')+(it.unit?` <small>/${esc(it.unit)}</small>`:'');
const rowHTML=it=>`<li><span class="mn">${esc(it.name)}${it.note?` <em>${esc(it.note)}</em>`:''}</span><i></i><b>${priceTxt(it)}</b></li>`;
let MENU=null;
function openMenu(o,it){if(!INSIDE||INSIDE.leaving)return;const s=o.s,el=$('menu');
 el.innerHTML='';el.hidden=false;el.className='menu '+it.mode;el.style.setProperty('--brand',s.color);el.style.setProperty('--trim',s.trim);
 if(it.mode==='booklet'){
  const pages=[{cover:true},...pagesOf(s)];MENU={o,pages,i:0,mode:'booklet'};
  el.innerHTML=`<div class="bk-book" id="bkb"></div><div class="bk-nav"><button id="bkp" aria-label="Previous page">◀</button><span id="bkl" aria-live="polite"></span><button id="bkn" aria-label="Next page">▶</button></div>`;
  $('bkp').onclick=()=>turn(-1);$('bkn').onclick=()=>turn(1);
  let sx=null;$('bkb').addEventListener('pointerdown',e=>{sx=e.clientX});$('bkb').addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>40)turn(e.clientX<sx?1:-1);sx=null});
  drawBook(0)}
 else{
  const cats=s.menu.map(c=>c.section);MENU={o,mode:'screen',cat:0};
  el.innerHTML=`<div class="sc-head"><b>${esc(s.name)}</b><span>${esc(s.ur||'')}</span></div>
  <div class="sc-tabs" role="tablist">${cats.map((c,k)=>`<button role="tab" data-k="${k}">${esc(c)}</button>`).join('')}</div>
  <ul class="sc-list" id="scl" tabindex="0" aria-live="polite"></ul><div class="sc-foot">Prices checked ${esc(s.last_checked||'—')}</div>`;
  el.querySelectorAll('.sc-tabs button').forEach(b=>b.onclick=()=>showCat(+b.dataset.k));showCat(0)}
 const x=document.createElement('button');x.className='menu-x';x.textContent='Leave shop';x.onclick=leaveShop;el.appendChild(x);x.focus()}
function closeMenu(){const el=$('menu');el.hidden=true;el.innerHTML='';MENU=null}
function pageHTML(p,s){if(!p)return'<div class="pg blank"></div>';
 if(p.cover)return`<div class="pg cover"><div class="cv-name">${esc(s.name)}</div><div class="cv-ur">${esc(s.ur||'')}</div><div class="cv-tag">${esc(s.tag||'')}</div>
  <ol class="cv-toc">${s.menu.map(c=>`<li>${esc(c.section)}</li>`).join('')}</ol><div class="cv-foot">Menu · prices checked ${esc(s.last_checked||'—')}</div></div>`;
 return`<div class="pg"><h3>${esc(p.title)}</h3><ul>${p.items.map(rowHTML).join('')}</ul></div>`}
const spread=()=>$('fig').clientWidth>=900;
function drawBook(dir){const M=MENU,s=M.o.s,b=$('bkb'),two=spread();if(two&&M.i%2)M.i--;
 b.innerHTML=two?pageHTML(M.pages[M.i],s)+pageHTML(M.pages[M.i+1],s):pageHTML(M.pages[M.i],s);b.classList.toggle('two',two);$('menu').classList.toggle('wide',two);
 if(dir&&!reduce){b.classList.remove('fl','fr');void b.offsetWidth;b.classList.add(dir>0?'fl':'fr')}
 const last=M.pages.length-1,step=two?2:1;$('bkp').disabled=M.i===0;$('bkn').disabled=M.i+step>last;
 const cur=M.pages[M.i];$('bkl').textContent=`${two&&M.pages[M.i+1]?`Pages ${M.i+1}–${M.i+2}`:`Page ${M.i+1}`} of ${M.pages.length}`+(cur.cover?'':` · ${cur.title}`)}
function turn(d){const M=MENU;if(!M||M.mode!=='booklet')return;const step=spread()?2:1,n=M.i+d*step;if(n<0||n>M.pages.length-1)return;M.i=n;drawBook(d)}
function showCat(k){const M=MENU,s=M.o.s;M.cat=k;$('menu').querySelectorAll('.sc-tabs button').forEach((b,j)=>b.setAttribute('aria-selected',j===k));
 const l=$('scl');l.innerHTML=s.menu[k].items.map(rowHTML).join('');l.scrollTop=0}
addEventListener('keydown',e=>{if(!INSIDE)return;if(e.key==='Escape')leaveShop();else if(MENU&&MENU.mode==='booklet'&&(e.key==='ArrowRight'||e.key==='ArrowLeft'))turn(e.key==='ArrowRight'?1:-1);
 else if(MENU&&MENU.mode==='screen'&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){const n=MENU.o.s.menu.length;showCat((MENU.cat+(e.key==='ArrowRight'?1:n-1))%n)}else return;e.preventDefault();e.stopImmediatePropagation()},true);
addEventListener('resize',()=>{if(MENU&&MENU.mode==='booklet')drawBook(0)});
window.enterShopBySpec=s=>{const o=SH.find(x=>x.s===s);if(o)enterShop(o)};
