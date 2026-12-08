/* product search (API) + route (BFS + Held-Karp) + auto-walk */
/* ===== product search + route ===== */
const SYN={pillow:['pillow','takiya','tikya','cushion','gao takiya'],takiya:['pillow','takiya','cushion'],shalwar:['shalwar','kameez','kurta','suit'],suit:['suit','shalwar','kameez','lawn'],mango:['mango','aam','chaunsa','sindhri'],aam:['mango','aam'],chai:['chai','tea','patti'],tea:['chai','tea','patti'],medicine:['panadol','paracetamol','syrup','tablet','medicine'],dawai:['panadol','paracetamol','syrup','medicine'],cake:['cake'],phone:['phone','mobile','charger','cover'],mobile:['phone','mobile','charger','cover','handsfree'],bedsheet:['bedsheet','chadar','razai'],chadar:['bedsheet','chadar']};
const terms=q=>{const w=q.toLowerCase().trim().replace(/s$/,'');if(!w)return[];return SYN[w]||[w]};
function bfs(src){const D=new Array(NODES.length).fill(1e9),P=new Array(NODES.length).fill(-1);D[src]=0;const q=[src];while(q.length){const a=q.shift();for(const b of ADJ[a])if(D[b]>D[a]+1){D[b]=D[a]+1;P[b]=a;q.push(b)}}return{D,P}}
const pathTo=(P,t)=>{const p=[];for(let v=t;v>=0;v=P[v])p.unshift(v);return p};
function order(start,stops){// exact Held-Karp for <=11 stops (open path from start)
 const n=stops.length,pts=[start,...stops],B=pts.map(p=>bfs(p)),d=(a,b)=>B[a].D[pts[b]];
 if(n>11){const left=stops.map((_,i)=>i+1),o=[];let cur=0;while(left.length){left.sort((a,b)=>d(cur,a)-d(cur,b));cur=left.shift();o.push(cur)}return{o:o.map(i=>i-1),B,pts}}
 const N=1<<n,dp=new Float64Array(N*n).fill(1e9),pr=new Int16Array(N*n).fill(-1);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=d(0,i+1);
 for(let m=1;m<N;m++)for(let i=0;i<n;i++){const v=dp[m*n+i];if(!(m>>i&1)||v>=1e9)continue;for(let j=0;j<n;j++){if(m>>j&1)continue;const mm=m|1<<j,w=v+d(i+1,j+1);if(w<dp[mm*n+j]){dp[mm*n+j]=w;pr[mm*n+j]=i}}}
 let bi=0;for(let i=1;i<n;i++)if(dp[(N-1)*n+i]<dp[(N-1)*n+bi])bi=i;const o=[];let m=N-1,i=bi;while(i>=0){o.unshift(i);const p=pr[m*n+i];m^=1<<i;i=p}return{o,B,pts}}
let ROUTE=null,Q=[];const routeG=new T.Group();scene.add(routeG);
const numSprite=(k,c)=>{const cc=document.createElement('canvas');cc.width=cc.height=128;const g=cc.getContext('2d');g.fillStyle=c;g.beginPath();g.arc(64,64,58,0,7);g.fill();g.lineWidth=8;g.strokeStyle='#fff';g.stroke();g.fillStyle='#fff';g.font='800 70px "Baloo 2",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(k,64,70);const t=new T.CanvasTexture(cc);t.colorSpace=T.SRGBColorSpace;return new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,transparent:true,toneMapped:false}))};
function clearRoute(){ROUTE=null;Q=[];while(routeG.children.length){const c=routeG.children.pop();c.geometry&&c.geometry.dispose()}for(const o of SH){o.lit.color.set('#ffffff');o.hit=null}dirty=true;updStatus()}
async function search(q){clearRoute();if(!q.trim())return null;
 const res=await fetch(`${API}/markets/${MARKET_ID}/search?q=${encodeURIComponent(q)}`).then(r=>r.json());
 const hits=res.map(h=>({o:SH.find(o=>o.s.id===h.shop_id),items:h.items.map(it=>[it.name,fmtP(it)])})).filter(h=>h.o);
 if(!hits.length)return{q,hits:[]};
 const start=node,stops=hits.map(h=>stopOf(h.o)),{o,B,pts}=order(start,stops);
 const seq=o.map(i=>hits[i]);let path=[start],total=0,prev=0;for(const i of o){const p=pathTo(B[prev].P,pts[i+1]);total+=B[prev].D[pts[i+1]];path=path.concat(p.slice(1));prev=i+1}
 // ribbon along the path
 const W=.45,pos=[];for(let k=0;k<path.length-1;k++){const [ax,az]=NODES[path[k]],[bx,bz]=NODES[path[k+1]],dx=bx-ax,dz=bz-az,l=Math.hypot(dx,dz)||1,nx=-dz/l*W,nz=dx/l*W;pos.push(ax+nx,.04,az+nz,ax-nx,.04,az-nz,bx+nx,.04,bz+nz,ax-nx,.04,az-nz,bx-nx,.04,bz-nz,bx+nx,.04,bz+nz)}
 const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(pos,3));const rib=new T.Mesh(rg,new T.MeshBasicMaterial({color:'#ff7a1a',transparent:true,opacity:.85,depthWrite:false,side:T.DoubleSide,toneMapped:false}));rib.renderOrder=3;routeG.add(rib);
 const hitSet=new Set(seq.map(h=>h.o));for(const o of SH)o.lit.color.set(hitSet.has(o)?'#ffffff':'#4a4a4a');
 seq.forEach((h,k)=>{h.o.hit=k+1;const sp=numSprite(k+1,'#e8590c');sp.scale.set(2.2,2.2,1);sp.position.set(h.o.front.x,6.4,h.o.front.z);sp.renderOrder=12;routeG.add(sp)});
 ROUTE={q,seq,path,metres:total*2,leg:-1};dirty=true;updStatus();return ROUTE}
const o_kind=o=>o.s.kind.toLowerCase();
function goStop(k){if(!ROUTE)return;const h=ROUTE.seq[k];if(!h)return;ROUTE.leg=k;const tgt=stopOf(h.o),{P}=bfs(node),p=pathTo(P,tgt).slice(1);if(MAP)setMode(false);view=0;
 Q=p.map(n=>({n}));Q.push({face:h.o});dirty=true;updStatus()}
window.SEARCH={run:search,clear:clearRoute,go:goStop,get:()=>ROUTE,next:()=>{if(ROUTE&&!Q.length&&ROUTE.leg<ROUTE.seq.length-1)goStop(ROUTE.leg+1)}};
