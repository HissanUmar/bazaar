/* side panel: shop prices, search box, route list */
function openShop(s){$('panel').innerHTML=`<button class="btn" id="out0" style="margin:0 0 10px">← Search & route</button><h2>${esc(s.name)}</h2><div class="ur">${esc(s.ur)}</div><span class="tag" style="background:${s.color}">${esc(s.kind)}</span><table>${s.items.map(([n,p])=>`<tr><td>${esc(n)}</td><td>${esc(p)}</td></tr>`).join('')}</table><p class="empty">${esc(s.tag)}</p><p class="empty" style="font-size:13px">Prices last checked ${esc(s.last_checked||'—')}</p>${typeof interiorOf==='function'&&interiorOf(s)?`<button class="btn in" id="enter">${interiorOf(s).mode==='booklet'?(interiorOf(s).out?'Sit outside &amp; read the menu':'Sit inside &amp; read the menu'):'Step up to the counter'}</button> `:''}<button class="btn" id="walk">Walk to this shop</button> <button class="btn" id="out">Back</button>`;$('out').onclick=home;if($('enter'))$('enter').onclick=()=>enterShopBySpec(s);$('out0').onclick=home;$('walk').onclick=()=>{window.walkTo&&walkTo(window.SHX.find(o=>o.s===s));home()}}
function home(){const r=window.SEARCH&&SEARCH.get();$('panel').innerHTML=`<h2>Gali Grid Bazaar</h2>
<form class="srch" id="sf" role="search"><label for="q" class="sr" style="position:absolute;left:-9999px">Search a product</label><input id="q" placeholder="Search: pillow, shalwar, mango…" value="${r?esc(r.q):''}" autocomplete="off"><button>Find</button></form>
<div class="chips">${['pillow','shalwar','mango','chai','medicine','cake'].map(c=>`<button data-q="${c}">${c}</button>`).join('')}</div><div id="res"></div>
<p class="empty" style="margin-top:14px">24 shops on three bazaar lanes joined by three galis. Search finds every shop that sells it and plans the shortest walk from where you stand through all of them.</p>
<div class="list">${SHOPS.map(s=>`<div><i style="background:${s.color}"></i><b>${esc(s.name)}</b><span style="opacity:.7">${esc(s.kind)} · ${esc(s.range||'')}</span></div>`).join('')}</div>`;
 const run=async q=>{if(!window.SEARCH)return;await SEARCH.run(q);$('q').value=q;renderRoute()};
 $('sf').onsubmit=e=>{e.preventDefault();run($('q').value)};document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>run(b.dataset.q));renderRoute()}
function renderRoute(){const el=$('res');if(!el)return;const r=window.SEARCH&&SEARCH.get();if(!r){el.innerHTML='';return}
 if(!r.seq||!r.seq.length){el.innerHTML=`<p class="empty">No shop here lists “${esc(r.q)}”.</p>`;return}
 el.innerHTML=`<p style="margin:10px 0 0;font-weight:800" aria-live="polite">${r.seq.length} shop${r.seq.length>1?'s':''} · ${r.metres} m walk · about ${Math.max(1,Math.round(r.metres/70))} min</p>
 <div class="rt">${r.seq.map((h,k)=>`<button data-k="${k}"><b class="n">${k+1}</b><span><b>${esc(h.o.s.name)}</b><small>${h.items.map(([n,p])=>`${esc(n)} ${esc(p)}`).join(' · ')||esc(h.o.s.kind)}</small></span></button>`).join('')}</div>
 <button class="btn" id="clr">Clear route</button>`;
 el.querySelectorAll('.rt button').forEach(b=>b.onclick=()=>{SEARCH.go(+b.dataset.k)});$('clr').onclick=()=>{SEARCH.clear();renderRoute()}}
home();
