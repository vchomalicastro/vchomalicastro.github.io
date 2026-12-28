
'use strict';
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];const nav=q('#navItems'),menu=q('#menuToggle'),explore=q('#explore'),drop=q('#exploreMenu');function closeMenus(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');drop.classList.remove('open');explore.setAttribute('aria-expanded','false')}menu.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});explore.addEventListener('click',e=>{e.stopPropagation();let open=drop.classList.toggle('open');explore.setAttribute('aria-expanded',String(open))});document.addEventListener('click',e=>{if(!e.target.closest('.dropdown')){drop.classList.remove('open');explore.setAttribute('aria-expanded','false')}});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()});

const reduced=matchMedia('(prefers-reduced-motion: reduce)');let paused=reduced.matches;try{const motion=sessionStorage.getItem('site-motion');if(motion==='paused')paused=true;else if(motion==='playing')paused=false;}catch(e){}function syncMotion(){qa('[data-motion]').forEach(b=>{b.textContent=(b.closest('footer')||b.classList.contains('puzzle-motion'))?(paused?'▶ Play motion':'Ⅱ Pause motion'):(paused?'▶':'Ⅱ');b.setAttribute('aria-label',paused?'Play all animations':'Pause all animations')})}document.addEventListener('click',e=>{if(!e.target.closest('[data-motion]'))return;paused=!paused;try{sessionStorage.setItem('site-motion',paused?'paused':'playing');}catch(e){}syncMotion();if(!paused)tick()});reduced.addEventListener('change',e=>{paused=e.matches;syncMotion();if(!paused)tick()});
const lorenz=[];let x=.1,y=0,z=0;for(let i=0;i<24000;i++){let dx=10*(y-x),dy=x*(28-z)-y,dz=x*y-8*z/3;x+=dx*.004;y+=dy*.004;z+=dz*.004;if(i>1500)lorenz.push([x,y,z-24])}
const arts=qa('canvas.art').map(canvas=>({canvas,ctx:canvas.getContext('2d'),type:canvas.dataset.art,w:0,h:0,visible:false}));function size(a){let r=a.canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);if(!r.width||!r.height)return;if(a.w===r.width&&a.h===r.height)return;a.w=r.width;a.h=r.height;a.canvas.width=Math.round(r.width*dpr);a.canvas.height=Math.round(r.height*dpr);a.ctx.setTransform(dpr,0,0,dpr,0,0)}
const obs=new IntersectionObserver(es=>{es.forEach(e=>{let a=arts.find(v=>v.canvas===e.target);a.visible=e.isIntersecting;if(a.visible){size(a);paint(a,frame)}})},{rootMargin:'60px'});arts.forEach(a=>obs.observe(a.canvas));new ResizeObserver(()=>arts.forEach(a=>{if(a.canvas.offsetWidth){size(a);paint(a,frame)}})).observe(document.documentElement);
function paint(a,t){const {ctx:c,w,h}=a;if(!w||!h)return;c.clearRect(0,0,w,h);c.lineCap='round';const narrow=w<650;
if(a.type==='lorenz'){let ang=.45+Math.sin(t*.002)*.4,s=Math.min(w/(narrow?48:65),h/55)*(narrow?.83:1.03),co=Math.cos(ang),si=Math.sin(ang),cx=w*(narrow?.60:.75),cy=h*(narrow?.71:.49);const project=p=>[cx+(p[0]*co+p[1]*si)*s,cy-p[2]*s+(p[0]*si-p[1]*co)*s*.13];for(let j=0;j<5;j++){c.beginPath();c.strokeStyle=['rgba(206,176,123,.32)','rgba(149,174,201,.27)','rgba(219,194,150,.22)','rgba(174,189,216,.20)','rgba(206,176,123,.25)'][j];c.lineWidth=.72;let start=j*4500;for(let i=start;i<Math.min(start+4500,lorenz.length);i++){let [xx,yy]=project(lorenz[i]);i===start?c.moveTo(xx,yy):c.lineTo(xx,yy)}c.stroke()}let p=project(lorenz[(t*12)%lorenz.length|0]);c.fillStyle='#c5a779';c.shadowColor='#c5a779';c.shadowBlur=10;c.beginPath();c.arc(...p,2.5,0,Math.PI*2);c.fill();c.shadowBlur=0}
else if(a.type==='fluid'){let ox=w*(narrow?.35:.43),rw=w-ox+110,scale=h*.82;for(let j=0;j<33;j++){let start=(j-16)/16,phase=t*.009;c.beginPath();c.lineWidth=.75;c.strokeStyle=j%5===0?'rgba(197,167,121,.48)':'rgba(142,163,185,.21)';for(let i=0;i<=190;i++){let u=i/190,xx=ox+u*rw-45,yy=h*.50+start*scale*.53+Math.sin(u*8+start*2+phase)*Math.exp(-Math.pow((u-.49)*3.1,2))*scale*.17+Math.sin(u*16-start*3+phase*.6)*scale*.055; i?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke();if(j%3===0){let u=((t*.002+j*.039)%1),xx=ox+u*rw-45,yy=h*.50+start*scale*.53+Math.sin(u*8+start*2+phase)*Math.exp(-Math.pow((u-.49)*3.1,2))*scale*.17+Math.sin(u*16-start*3+phase*.6)*scale*.055;c.fillStyle='#c5a77999';c.beginPath();c.arc(xx,yy,1.6,0,7);c.fill()}}/* Fade the start of the drawn curves, not the text or other artwork. */c.save();c.globalCompositeOperation='destination-in';let fade=c.createLinearGradient(0,0,w,0),left=Math.max(0,(ox-45)/w),full=Math.min(.88,left+(narrow?.22:.16));fade.addColorStop(0,'rgba(0,0,0,0)');fade.addColorStop(left,'rgba(0,0,0,0)');fade.addColorStop(full,'rgba(0,0,0,1)');fade.addColorStop(.92,'rgba(0,0,0,1)');fade.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=fade;c.fillRect(0,0,w,h);c.restore()}
else if(a.type==='geometry'){let reversed=a.canvas.closest('.field-reversed')&&w>900,cx=w*(reversed?.23:(narrow?.74:.77)),cy=h*.5,r=Math.min(h*.36,w*.26),rot=t*.0016;c.save();c.translate(cx,cy);c.rotate(rot);c.lineWidth=.8;for(let k=0;k<12;k++){let a1=k*Math.PI/6;c.strokeStyle=k%3===0?'#c5a77970':'#9aacc53d';c.beginPath();c.arc(Math.cos(a1)*r*.55,Math.sin(a1)*r*.55,r*.62,0,Math.PI*2);c.stroke()}for(let k=0;k<3;k++){c.strokeStyle='#c5a77949';c.beginPath();c.arc(0,0,r*(.42+k*.37),0,7);c.stroke()}for(let k=0;k<12;k++){let a1=k*Math.PI/6,a2=((k+5)%12)*Math.PI/6;c.strokeStyle='#c5a77938';c.beginPath();c.moveTo(r*Math.cos(a1),r*Math.sin(a1));c.lineTo(r*Math.cos(a2),r*Math.sin(a2));c.stroke();c.fillStyle='#c5a779b0';c.beginPath();c.arc(r*Math.cos(a1),r*Math.sin(a1),1.8,0,7);c.fill()}c.restore();c.strokeStyle='#c5a77924';c.setLineDash([3,7]);c.beginPath();c.moveTo(cx-r*1.45,cy);c.lineTo(cx+r*1.45,cy);c.moveTo(cx,cy-r*1.45);c.lineTo(cx,cy+r*1.45);c.stroke();c.setLineDash([])}
else if(a.type==='automata'){let cell=Math.max(4,Math.min(7,h/57)),cols=127,rows=63,cx=w*(narrow?.76:.77),top=(h-rows*cell)/2;let live=Math.floor(t/10)%64;for(let r=0;r<rows;r++){for(let k=0;k<=r;k++){if((k&r)===k){let x=cx+(2*k-r)*cell*.64,y=top+r*cell;c.fillStyle=r===live?'#c5a779c0':(r%8===0?'#c5a77957':'#9aacc540');c.fillRect(x,y,Math.max(2,cell*.59),Math.max(2,cell*.59))}}}}
}
let frame=0,raf=0,infectionDemo=null;function tick(){if(raf||paused)return;raf=requestAnimationFrame(()=>{raf=0;if(paused)return;frame++;arts.forEach(a=>{if(a.visible){size(a);paint(a,frame)}});infectionDemo?.update(frame);tick()})}syncMotion();tick();
// Load standalone puzzle cards in the order listed in mathematics/problems/index.json.
async function loadMathProblems(){
  const grid=q('#puzzleGrid');if(!grid)return;
  try{
    const indexResponse=await fetch('/mathematics/problems/index.json',{cache:'no-cache'});
    if(!indexResponse.ok)throw new Error('Could not load puzzle index');
    const index=await indexResponse.json();
    if(!Array.isArray(index.order)||!index.order.length||new Set(index.order).size!==index.order.length||!index.order.every(name=>/^[a-z0-9][a-z0-9-]*\.html$/.test(name)))throw new Error('Invalid puzzle index');
    const cards=await Promise.all(index.order.map(async name=>{
      const response=await fetch('/mathematics/problems/'+name,{cache:'no-cache'});
      if(!response.ok)throw new Error('Could not load '+name);
      const doc=new DOMParser().parseFromString(await response.text(),'text/html');
      const card=doc.body.firstElementChild;
      if(doc.body.children.length!==1||!card?.matches('article.puzzle'))throw new Error('Invalid puzzle: '+name);
      return document.importNode(card,true);
    }));
    grid.replaceChildren(...cards);
    initBulbs();initInfection();syncMotion();
  }catch(error){grid.textContent='The problems could not be loaded. Please refresh the page.';console.error(error)}
}
function initBulbs(){
  const bulbs=q('#bulbs'),solution=q('#bulbSolution');if(!bulbs||!solution)return;
  for(let i=1;i<=100;i++){const b=document.createElement('span');b.className='bulb';b.dataset.n=i;bulbs.appendChild(b)}
  solution.addEventListener('toggle',e=>{qa('.bulb',bulbs).forEach(b=>b.classList.toggle('on',e.target.open&&Number.isInteger(Math.sqrt(+b.dataset.n))));bulbs.setAttribute('aria-label',e.target.open?'100 bulbs with the ten perfect-square bulbs illuminated':'Illustration of 100 light bulbs, initially unlit')});
}
function initInfection(){
  const grid=q('[data-infection-grid]');if(!grid)return;
  // A reproducible scattered sample of seven seeds. Synchronous generations follow the stated rule.
  const seeds=[58,10,15,25,47,20,22];
  const age=Array(64).fill(Infinity),infected=new Set(seeds);seeds.forEach(i=>age[i]=0);
  for(let step=1;step<=64;step++){
    const next=[];
    for(let i=0;i<64;i++){if(infected.has(i))continue;
      const row=Math.floor(i/8),col=i%8;
      const neighbors=[row>0?i-8:-1,row<7?i+8:-1,col>0?i-1:-1,col<7?i+1:-1];
      if(neighbors.filter(n=>infected.has(n)).length>=2)next.push(i);
    }
    if(!next.length)break;
    next.forEach(i=>{infected.add(i);age[i]=step});
  }
  const cells=age.map((a,i)=>{const cell=document.createElement('span');cell.className='infection-cell'+((Math.floor(i/8)+i%8)%2?' dark':'')+(a===0?' seed':'');cell.setAttribute('aria-hidden','true');grid.appendChild(cell);return cell});
  const lastStage=Math.max(...age.filter(Number.isFinite)),stepFrames=17.5,holdFrames=100,cycle=(lastStage+1)*stepFrames+holdFrames,start=frame;
  let shown=-1;
  infectionDemo={update(current){const stage=Math.min(lastStage,Math.floor(((current-start)%cycle)/stepFrames));if(stage===shown)return;shown=stage;cells.forEach((cell,i)=>cell.classList.toggle('on',age[i]<=stage))}};
  infectionDemo.update(frame);
}
loadMathProblems();

const portraitSizer = new ResizeObserver(entries => { for(const entry of entries){const copy=entry.target,grid=copy.parentElement,photo=grid.querySelector('.portrait-aligned');if(!photo)continue;if(matchMedia('(max-width:900px)').matches){photo.style.width='';continue;}const h=copy.getBoundingClientRect().height;if(h>0){photo.style.width=`min(100%, ${h*0.8}px)`;}} }); document.querySelectorAll('.portrait-copy').forEach(el=>portraitSizer.observe(el));

// Accessible, reusable in-page image viewer.
const viewer=q('#imageViewer'), viewerImage=q('#viewerImage');
let returnFocus=null;
function showImage(trigger){const img=trigger.matches('img')?trigger:trigger.querySelector('img');const src=trigger.matches('a')?trigger.getAttribute('href'):img?.currentSrc||img?.src;if(!src||!img)return;returnFocus=trigger;viewerImage.src=src;viewerImage.alt=img.alt||'Enlarged image';viewer.showModal();viewer.querySelector('.image-close').focus();}
document.addEventListener('click',e=>{const t=e.target.closest('[data-lightbox]');if(!t)return;if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();showImage(t);});
document.addEventListener('keydown',e=>{const t=e.target.closest('img[data-lightbox]');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();showImage(t);}});
viewer.querySelector('.image-close').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close();}});
viewer.addEventListener('close',()=>{viewerImage.removeAttribute('src');if(returnFocus?.isConnected)returnFocus.focus();returnFocus=null;});
window.addEventListener('hashchange',()=>{if(viewer.open)viewer.close();});
