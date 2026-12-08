/* day / dusk / night presets */
/* ===== time of day: one preset drives all lighting (cheap: no shadow maps) ===== */
const skyT=(a,b,c)=>{const t=cnv(4,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,a);gr.addColorStop(.6,b);gr.addColorStop(1,c);g.fillStyle=gr;g.fillRect(0,0,w,h)});return t};
const TIMES={
 day:{label:'Day',sky:skyT('#6fa8dc','#bcd8ee','#e9e2d0'),fog:'#d9dfe3',fn:30,ff:75,hs:'#dbe9ff',hg:'#8a7458',hi:1.35,sun:'#fff1d6',si:2.1,sp:[-8,14,10],glow:.18,pool:0,lamp:0,pl:6,glass:.34,spec:'#e8f2ff',shade:.32,exp:1.0,road:'#6f6a60',steam:.18},
 dusk:{label:'Dusk',sky:skyT('#2b3a67','#c9785a','#f0b77a'),fog:'#8c6f70',fn:16,ff:45,hs:'#9a8fb8',hg:'#4a3220',hi:1.0,sun:'#ffb070',si:1.1,sp:[-14,5,6],glow:.75,pool:.35,lamp:.6,pl:25,glass:.26,spec:'#ffd0a0',shade:.15,exp:1.1,road:'#3f3a34',steam:.26},
 night:{label:'Night',sky:null,bg:'#141b2e',fog:'#141b2e',fn:11,ff:30,hs:'#5a6a92',hg:'#2a1d12',hi:1.1,sun:'#8fa5cc',si:.55,sp:[-6,9,7],glow:1,pool:.55,lamp:1,pl:40,glass:.24,spec:'#ffffff',shade:0,exp:1.35,road:'#26241f',steam:.32}};
const ORDER=['day','dusk','night'];let TN='day',TP=TIMES.day;
function setTime(n){TN=n;TP=TIMES[n];scene.background=TP.sky||new T.Color(TP.bg);scene.fog.color.set(TP.fog);if(!MAP){scene.fog.near=TP.fn;scene.fog.far=TP.ff}
 hemi.color.set(TP.hs);hemi.groundColor.set(TP.hg);hemi.intensity=TP.hi;moon.color.set(TP.sun);moon.intensity=TP.si;moon.position.set(...TP.sp);R.toneMappingExposure=TP.exp;ROAD.material.color.set(TP.road);
 for(const o of SH){o.lit.emissiveIntensity=o.s.light.k*TP.glow;if(o.steam)o.steam.material.opacity=TP.steam}
 for(const p of POOLS)p.material.opacity=TP.pool;for(const p of POOLS)p.visible=TP.pool>0;for(const l of LAMPS){l.gl.visible=TP.lamp>0;l.head.material.color.set(TP.lamp>0?'#ffd9a0':'#d8d4c8')}
 for(const g of GLS){g.opacity=TP.glass;g.specular.set(TP.spec)}for(const d of SHADE){d.material.opacity=TP.shade;d.visible=TP.shade>0}
 $('tod').textContent=TP.label;dirty=true}
$('tod').onclick=()=>setTime(ORDER[(ORDER.indexOf(TN)+1)%3]);
