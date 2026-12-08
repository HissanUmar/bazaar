/* helpers + API + shop doc -> record */
const $=id=>document.getElementById(id);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* ===== the four shops: same kit, different props + light ===== */
/* ===== data comes from the local API (SQLite) — each shop is one JSON document ===== */
const API='/api',MARKET_ID='gali-grid';let SHOPS=[],MARKET=null;
const fmtP=it=>'Rs '+it.price.toLocaleString('en-US')+(it.unit?'/'+it.unit:'');
const toRec=d=>({id:d.id,type:d.archetype,name:d.brand.name,ur:d.brand.ur,color:d.brand.color,trim:d.brand.trim,kind:d.kind,tag:d.tagline||'',sub:d.sign_sub,light:d.light,v:d.look||{},
 menu:d.menu,items:d.menu.flatMap(sec=>sec.items.map(it=>[it.name,fmtP(it)])),last_checked:d.last_checked});
