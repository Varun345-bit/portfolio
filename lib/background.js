import * as THREE from 'three';

export function startBackground() {
const cv=document.getElementById('scene');let r;
try{r=new THREE.WebGLRenderer({canvas:cv,alpha:true})}catch(e){return}
r.setPixelRatio(Math.min(devicePixelRatio,1.75));
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,100);cam.position.z=12;
const N=innerWidth<800?2500:6000,rnd=Math.random;
const ball=R=>{const y=rnd()*2-1,a=rnd()*6.283,q=Math.sqrt(1-y*y);return[Math.cos(a)*q*R,y*R,Math.sin(a)*q*R]};
const planet=i=>{if(i<N*.62)return ball(2.2);const a=rnd()*6.283,d=3+rnd()*1.3,x=Math.cos(a)*d,z=Math.sin(a)*d;return[x,z*.3+x*.25,z]};
// "VS" points, sampled from text drawn on a hidden canvas
const c=document.createElement('canvas');c.width=200;c.height=100;const x2=c.getContext('2d');
x2.font='bold 90px sans-serif';x2.textAlign='center';x2.textBaseline='middle';x2.fillText('VS',100,52);
const d=x2.getImageData(0,0,200,100).data,dots=[];
for(let y=0;y<100;y++)for(let x=0;x<200;x++)if(d[(y*200+x)*4+3]>128)dots.push([(x-100)/28,(50-y)/28,0]);
const make=f=>{const a=new Float32Array(N*3);for(let i=0;i<N;i++)a.set(f(i),i*3);return a};
const shapes=[make(planet),make(()=>ball(4)),make(i=>{const p=dots[(rnd()*dots.length)|0]||[0,0,0];return[p[0]+rnd()*.05,p[1]+rnd()*.05,rnd()*.3]})];
// shape 3: the planet splits in two (ringed one, then a smaller plain one)
const M=Math.floor(N*.72);
shapes.push(make(i=>{if(i>=M)return ball(1.1);if(i<M*.62)return ball(1.5);const a=rnd()*6.283,d=2+rnd(),x=Math.cos(a)*d,z=Math.sin(a)*d;return[x,z*.3+x*.25,z]}));
const pos=shapes[0].slice(),col=new Float32Array(N*3),A=new THREE.Color(0x3fd6c6),B=new THREE.Color(0xa855f7);
for(let i=0;i<N;i++){const k=A.clone().lerp(B,i/N);col.set([k.r,k.g,k.b],i*3)}
const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));
const mat=new THREE.PointsMaterial({size:.05,vertexColors:true,transparent:true,depthWrite:false});
const cloud=new THREE.Points(geo,mat);s.add(cloud);
const sp=new Float32Array(1500).map(()=>(rnd()-.5)*34),sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
const stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xb7bde8,size:.06}));s.add(stars);
// section id: [shape, x, y, scale, opacity]
const LOOK={top:[0,.5,0,1,.6],work:[3,0,0,1,.35],skills:[1,0,0,1,.7],about:[0,-4.8,0,.7,.2],contact:[2,0,-2.4,1,.95]};
let mx=9,my=9,cur=LOOK.top.slice(1);
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=1-e.clientY/innerHeight*2});
function frame(t){
let key='top';for(const id of ['work','skills','about','contact']){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<innerHeight*.5)key=id}
if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)key='contact';
const [n,x,y,sc,op]=LOOK[key],w=cv.clientWidth,h=cv.clientHeight,wide=w>800,T=still?0:t*.001,ease=still?1:.06;
[wide?x:0,y,sc*(wide?1:.6),op].forEach((v,i)=>cur[i]+=(v-cur[i])*ease);
cloud.position.set(cur[0],cur[1],0);cloud.scale.setScalar(cur[2]);mat.opacity=cur[3];
cloud.rotation.y=n===2?Math.sin(T*.5)*.25:cloud.rotation.y+(still?0:.002);
if(n===2)cloud.rotation.y=Math.sin(T*.5)*.25;else if(n===3)cloud.rotation.y*=.9;else cloud.rotation.y%=6.283;
// pointer position in the cloud's own space, to push particles away
const half=Math.tan(Math.PI/9)*12,p=cloud.worldToLocal(new THREE.Vector3(mx*half*cam.aspect,my*half,0)),goal=shapes[n];
// split planets sit at the screen edges (top and bottom on phones)
const k=cloud.scale.x,ox=wide?half*cam.aspect*.82/k:half*cam.aspect*.5/k,oy=wide?1.2/k:half*.65/k,cs=Math.cos(T*.3),sn=Math.sin(T*.3);
for(let i=0;i<N*3;i+=3){let gx=goal[i],gy=goal[i+1],gz=goal[i+2];
if(n===3){const side=i<M*3?-1:1;gx=goal[i]*cs+goal[i+2]*sn;gz=goal[i+2]*cs-goal[i]*sn;gx+=side*ox;gy-=side*oy}const dx=gx-p.x,dy=gy-p.y,q=dx*dx+dy*dy;
if(q<1&&!still){const f=(1-q)*.6;gx+=dx*f;gy+=dy*f}
pos[i]+=(gx-pos[i])*ease;pos[i+1]+=(gy-pos[i+1])*ease;pos[i+2]+=(gz-pos[i+2])*ease}
geo.attributes.position.needsUpdate=true;stars.rotation.y=T*.02;r.render(s,cam)}
function size(){r.setSize(cv.clientWidth,cv.clientHeight,false);cam.aspect=cv.clientWidth/cv.clientHeight;cam.updateProjectionMatrix();if(still)frame(0)}
addEventListener('resize',size);size();
if(still)addEventListener('scroll',()=>frame(0),{passive:true});else(function loop(t){frame(t||0);requestAnimationFrame(loop)})();
}
