/* isometric map camera + walkTo */
/* ===== isometric map (home) ===== */
const OC=new T.OrthographicCamera(-1,1,1,-1,.1,200);let SEL=null,fx0=0,fz0=0,warm=90,MAP=true,az=Math.PI*.82,zoom=1,azT=az;
const me=new T.Mesh(new T.ConeGeometry(.9,2.2,4),new T.MeshBasicMaterial({color:'#ffd27a'}));me.rotation.x=-Math.PI/2;const meG=new T.Group();meG.add(me);me.position.y=.6;scene.add(meG);
function setOC(){const w=cv.clientWidth||1,h=cv.clientHeight||1,a=w/h,el=.62,f=Math.min(1,Math.max(0,(zoom-1)/.8)),cx=fx0*f,cz=fz0*f;OC.position.set(cx+Math.sin(az)*Math.cos(el)*80,Math.sin(el)*80,cz+Math.cos(az)*Math.cos(el)*80);OC.lookAt(cx,0,cz);
 const hh=Math.max(25,31/a)/zoom;OC.top=hh;OC.bottom=-hh;OC.left=-hh*a;OC.right=hh*a;OC.updateProjectionMatrix()}
function setMode(m){MAP=m;$('fig').classList.toggle('map',m);$('mode').textContent=m?'Walk':'Map';scene.fog.far=m?999:TP.ff;scene.fog.near=m?998:TP.fn;if(window.CORE)CORE.scale.y=m?.12:1;CORE&&(CORE.position.y=m?.4:3.25);meG.visible=m;dirty=true;updStatus();if(m){for(const o of SH){o.g.visible=true;o.pool.visible=TP.pool>0;o.pin.visible=false;o.ml.visible=o.s===SEL}meG.position.set(C.x,0,C.z);meG.rotation.y=C.yaw;setOC();R.render(scene,OC)}}
$('mode').onclick=()=>setMode(!MAP);$('zi').onclick=()=>{zoom=Math.min(3,zoom*1.35);dirty=true};$('zo').onclick=()=>{zoom=Math.max(.7,zoom/1.35);if(zoom<1.2)SEL=null;dirty=true};
cv.addEventListener('wheel',e=>{if(!MAP)return;e.preventDefault();zoom=Math.max(.7,Math.min(3,zoom*(e.deltaY<0?1.12:1/1.12)));dirty=true},{passive:false});
let drag=null;cv.addEventListener('pointermove',e=>{if(!MAP||drag===null)return;az-=(e.clientX-drag)*.008;drag=e.clientX;dirty=true});cv.addEventListener('pointerdown',e=>{drag=e.clientX});addEventListener('pointerup',()=>{drag=null});
const stopOf=o=>{let k=0,bd=1e9;for(let i=0;i<NODES.length;i++){const d=Math.hypot(NODES[i][0]-o.front.x,NODES[i][1]-(o.s.z0));if(Math.abs(NODES[i][1]-o.s.z0)<.1&&d<bd){bd=d;k=i}}return k};
const faceShop=(k,o,h)=>{const vx=o.front.x-NODES[k][0],vz=o.front.z-NODES[k][1],cr=h[0]*vz-h[1]*vx;return cr<0?1:-1};
window.walkTo=o=>{const k=stopOf(o),h=[1,0];node=k;hd=h;view=faceShop(k,o,h);tw=null;Q=[];C.x=NODES[k][0];C.z=NODES[k][1];C.yaw=yawOf(h)+lookAng(k,h,view);setMode(false)};
