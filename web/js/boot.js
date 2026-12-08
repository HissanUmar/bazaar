/* boot: load data + fonts, then the engine scripts in order (classic scripts share one global scope) */
const SCRIPTS=['js/engine.js', 'js/kit.js', 'js/builders/dhaba.js', 'js/builders/kiryana.js', 'js/builders/mobile.js', 'js/builders/pharmacy.js', 'js/builders/mithai.js', 'js/builders/cloth.js', 'js/builders/bakery.js', 'js/builders/fruit.js', 'js/builders/index.js', 'js/world.js', 'js/time.js', 'js/map.js', 'js/search.js', 'js/interior.js', 'js/loop.js', 'js/ui.js'];
(async()=>{
 if(!window.THREE){$('load').textContent='Could not load the 3D library. Check your connection and reload.';return}
 try{const r=await fetch(`${API}/markets/${MARKET_ID}`);if(!r.ok)throw 0;MARKET=await r.json();SHOPS=MARKET.shops.map(toRec)}
 catch(e){$('load').textContent='Could not reach the local API. Run: python seed.py, then uvicorn app:app --reload';return}
 try{await Promise.race([Promise.all([document.fonts.load('800 40px "Baloo 2"'),document.fonts.load('600 40px "Noto Nastaliq Urdu"')]),new Promise(r=>setTimeout(r,1500))])}catch(e){}
 for(const src of SCRIPTS)await new Promise((ok,bad)=>{const s=document.createElement('script');s.src='/web/'+src+'?v=1';s.onload=ok;s.onerror=()=>bad(src);document.body.appendChild(s)});
})().catch(src=>{$('load').textContent='Failed to load '+src});
