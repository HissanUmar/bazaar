/* renderer, scene, lights, canvas textures */
const T=THREE;
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,rr=(a,b)=>a+rnd()*(b-a),pick=a=>a[(rnd()*a.length)|0];
const cv=$('cv'),hint=$('hint');
const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'low-power'});R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;const GLS=[],POOLS=[],LAMPS=[],SHADE=[];
const scene=new T.Scene();scene.background=new T.Color('#141b2e');scene.fog=new T.Fog('#141b2e',11,30);
const hemi=new T.HemisphereLight('#5a6a92','#2a1d12',1.1);scene.add(hemi);const moon=new T.DirectionalLight('#8fa5cc',.55);moon.position.set(-6,9,7);scene.add(moon);
// only two real point lights exist; they follow the two nearest shops
const PL=[new T.PointLight('#fff',0,9,1.8),new T.PointLight('#fff',0,9,1.8)];PL.forEach(l=>scene.add(l));
const cam=new T.PerspectiveCamera(66,1,.05,60);
const cnv=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep)}return t};
const fit=(g,t,max,size,wt,fam='"Baloo 2",sans-serif')=>{do{g.font=`${wt} ${size}px ${fam}`;size-=2}while(g.measureText(t).width>max&&size>10)};
const glowT=cnv(128,128,g=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)});
const brickT=cnv(256,256,g=>{g.fillStyle='#2e2019';g.fillRect(0,0,256,256);for(let y=0;y<16;y++)for(let x=-1;x<6;x++){const t=Math.abs(Math.sin(x*3.1+y*7.7));g.fillStyle=`hsl(14,${30+t*14}%,${25+t*11}%)`;g.fillRect(x*48+(y%2)*24+2,y*16+2,44,12)}},[4,3]);
const pavT=cnv(256,256,g=>{for(let r=0;r<4;r++)for(let c=0;c<4;c++){const t=Math.abs(Math.sin(r*9.1+c*3.3));g.fillStyle=`hsl(32,10%,${40+t*12}%)`;g.fillRect(c*64,r*64,64,64);g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=3;g.strokeRect(c*64,r*64,64,64)}},[2,14]);
const corrT=cnv(128,128,g=>{for(let x=0;x<128;x+=16){const gr=g.createLinearGradient(x,0,x+16,0);gr.addColorStop(0,'#5d6468');gr.addColorStop(.5,'#9aa1a6');gr.addColorStop(1,'#565d61');g.fillStyle=gr;g.fillRect(x,0,16,128)}for(let i=0;i<260;i++){g.fillStyle=`rgba(120,70,30,${.05+rnd()*.16})`;g.fillRect(rnd()*128,rnd()*128,3,2)}},[6,2]);
const shutT=cnv(128,256,g=>{g.fillStyle='#6d7276';g.fillRect(0,0,128,256);for(let y=0;y<256;y+=12){g.fillStyle='#8d949a';g.fillRect(0,y,128,6);g.fillStyle='#4e5459';g.fillRect(0,y+10,128,2)}},[2,1]);
