// Animated star/particle network background
const canvas=document.getElementById('starfield'),ctx=canvas.getContext('2d');let dots=[],mouse={x:-999,y:-999};
function resize(){const dpr=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';ctx.setTransform(dpr,0,0,dpr,0,0);dots=Array.from({length:Math.min(85,Math.floor(innerWidth/15))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.24,vy:(Math.random()-.5)*.24,r:Math.random()*1.3+.35}));}
function paint(){ctx.clearRect(0,0,innerWidth,innerHeight);dots.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>innerWidth)p.vx*=-1;if(p.y<0||p.y>innerHeight)p.vy*=-1;let md=Math.hypot(mouse.x-p.x,mouse.y-p.y);if(md<100){p.x-=(mouse.x-p.x)*.001;p.y-=(mouse.y-p.y)*.001;}ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(116,199,255,.6)';ctx.fill();for(let j=i+1;j<dots.length;j++){let q=dots[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<95){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(76,159,235,${.12*(1-d/95)})`;ctx.lineWidth=.6;ctx.stroke();}}});requestAnimationFrame(paint);}
addEventListener('resize',resize);addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;});resize();paint();

// Rotating role text
const roleEl=document.getElementById('typedRole'),roles=['SOFTWARE ENGINEER','CYBERSECURITY ENTHUSIAST','B.TECH IT STUDENT'];let ri=0,ci=roles[0].length,deleting=true;
function typeRole(){const word=roles[ri];if(deleting){ci--;roleEl.textContent=word.slice(0,Math.max(ci,0));if(ci<=0){deleting=false;ri=(ri+1)%roles.length;setTimeout(typeRole,350);return;}}else{const next=roles[ri];ci++;roleEl.textContent=next.slice(0,ci);if(ci>=next.length){deleting=true;setTimeout(typeRole,1450);return;}}setTimeout(typeRole,deleting?35:65);}
setTimeout(typeRole,1800);

// Mouse tilt for the 3D hero orb
const scene=document.getElementById('scene'),core=document.getElementById('core');
if(matchMedia('(pointer:fine)').matches){scene.addEventListener('pointermove',e=>{const r=scene.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;core.style.transform=`rotateY(${x*25}deg) rotateX(${-y*20}deg)`;});scene.addEventListener('pointerleave',()=>core.style.transform='rotateY(0) rotateX(0)');}

// Reveal animation
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

// Project filters
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const filter=btn.dataset.filter;document.querySelectorAll('.project').forEach(card=>{const show=filter==='all'||card.dataset.category===filter;card.classList.toggle('hidden',!show);});}));

// Project detail modal
const modal=document.getElementById('projectModal');
function openProject(card){document.getElementById('modalTitle').textContent=card.dataset.title;document.getElementById('modalDesc').textContent=card.dataset.desc;document.getElementById('modalStack').textContent='TECH / TOPICS: '+card.dataset.stack;document.getElementById('modalLink').href=card.dataset.url;modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function closeProject(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.querySelectorAll('.project').forEach(card=>{card.addEventListener('click',e=>{if(e.target.closest('a'))return;openProject(card);});card.addEventListener('pointermove',e=>{if(!matchMedia('(pointer:fine)').matches)return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateY(${x*3}deg) rotateX(${-y*3}deg) translateY(-3px)`;});card.addEventListener('pointerleave',()=>card.style.transform='');});
modal.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',closeProject));addEventListener('keydown',e=>{if(e.key==='Escape')closeProject();});

// Copy email action
document.getElementById('copyEmail').addEventListener('click',async()=>{const email=document.getElementById('copyEmail').dataset.email,status=document.getElementById('copyStatus');try{await navigator.clipboard.writeText(email);status.textContent='EMAIL COPIED';}catch{status.textContent=email;}setTimeout(()=>status.textContent='',2500);});

// Mobile menu and footer year
const menu=document.getElementById('menu'),nav=document.getElementById('nav');menu.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));document.getElementById('year').textContent=new Date().getFullYear();
