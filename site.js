{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const multi=document.documentElement.dataset.site==='multi',to=id=>multi?(id==='home'?'index':id)+'.html':'#'+id;
const play=v=>{const p=v.play();p&&p.catch(()=>{})};
/* things that start when they come into view */
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target,s=[...t.parentElement.children].filter(x=>x.matches('[data-r]:not(.in)'));t.style.setProperty('--d',Math.min(s.indexOf(t),4)*.08+'s');requestAnimationFrame(()=>t.classList.add('in'));setTimeout(()=>t.style.removeProperty('--d'),1300);seen.unobserve(t)}}),{rootMargin:'0px 0px -6% 0px'});
$$('[data-r]').forEach(e=>seen.observe(e));
const vids=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&!v.dataset.held)calm||play(v);else v.pause()}),{threshold:.25});
$$('video[data-auto]').forEach(v=>vids.observe(v));
/* mega menus */
const tops=$$('[data-m]');let tm;const hover=matchMedia('(hover:hover)').matches;
const mega=id=>{tops.forEach(b=>{const on=b.dataset.m===id,m=$('#'+b.dataset.m);b.setAttribute('aria-expanded',on);m.classList.toggle('open',on);m.inert=!on})};
tops.forEach(b=>{const m=$('#'+b.dataset.m);let by=0;
 if(hover){b.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;clearTimeout(tm);by=Date.now();mega(b.dataset.m)});b.addEventListener('pointerleave',()=>{tm=setTimeout(mega,220)});m.addEventListener('pointerenter',()=>clearTimeout(tm));m.addEventListener('pointerleave',()=>{tm=setTimeout(mega,220)})}
 b.addEventListener('click',()=>{if(Date.now()-by<500)return;mega(b.getAttribute('aria-expanded')==='true'?0:b.dataset.m)})});
const mob=$('#mob'),bg=$('.burger'),setMob=o=>{bg.setAttribute('aria-expanded',o);mob.classList.toggle('open',o);mob.inert=!o;document.documentElement.style.overflow=o?'hidden':''};
bg.onclick=()=>setMob(bg.getAttribute('aria-expanded')!=='true');
addEventListener('keydown',e=>{if(e.key==='Escape'){const b=$('[data-m][aria-expanded=true]');mega(0);b&&b.focus();if(mob.classList.contains('open')){setMob(false);bg.focus()}}});
document.addEventListener('click',e=>{if(!e.target.closest('.top'))mega(0)});
matchMedia('(min-width:1001px)').addEventListener('change',()=>setMob(false));
/* pages */
const wipe=$('.wipe');let now=$('main:not([hidden])'),busy=0;
const marks=p=>{const id=p.id.slice(2);$$('.links>*').forEach(a=>a.classList.remove('cur'));const c=id==='studio'?`.links a[href="${to('studio')}"]`:id==='work'?'[data-m=m-work]':/home|contact/.test(id)?0:'[data-m=m-services]';c&&$(c).classList.add('cur');
 $$('a[aria-current]').forEach(a=>a.removeAttribute('aria-current'));$$(`a[href="${to(id)}"]`).forEach(a=>a.setAttribute('aria-current','page'));arrange()};
const show=p=>{$$('main').forEach(m=>m.hidden=m!==p);now=p;document.title=p.dataset.title==='Naranj'?'Naranj':p.dataset.title+' | Naranj';scrollTo({top:0,behavior:'instant'});marks(p)};
const focusPage=()=>{const h=$('h1',now);h.tabIndex=-1;h.style.outline='none';h.focus({preventScroll:true})};
const route=first=>{const id=location.hash.slice(1)||'home',p=document.getElementById('p-'+id);if(!p)return;mega(0);setMob(false);if(p===now&&!first){scrollTo({top:0,behavior:calm?'instant':'smooth'});return}
 if(first||calm||!wipe.animate){show(p);first||focusPage();return}
 const n=++busy;wipe.style.visibility='visible';wipe.animate([{clipPath:'circle(0% at 50% 100%)'},{clipPath:'circle(150% at 50% 100%)'}],{duration:420,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'});
 setTimeout(()=>{if(n!==busy)return;show(p);focusPage();wipe.animate([{clipPath:'circle(150% at 50% 0%)'},{clipPath:'circle(0% at 50% 0%)'}],{duration:560,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'});setTimeout(()=>{if(n===busy)wipe.style.visibility='hidden'},570)},430)};
multi||addEventListener('hashchange',()=>route());
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;if(a.dataset.skip!==undefined){e.preventDefault();focusPage();return}if(multi)return;if(a.getAttribute('href')===(location.hash||'#home')){e.preventDefault();route()}});
/* hero wheel */
const wheel=$('.wheel');if(wheel){const wv=$('.wv'),hot=$$('.hero [data-k]');let k=-1,spin;
const nw=$('.now'),lst=nw.dataset.l.split(';').map(x=>x.split('|'));const light=i=>{k=i;hot.forEach((a,n)=>{const on=n===i%hot.length;a.classList.toggle('hot',on);a.setAttribute('href',to(lst[on?i:n][0]))});nw.href=to(lst[i][0]);$('span',nw).textContent=lst[i][1]};
const cycle=()=>{clearInterval(spin);if(!calm)spin=setInterval(()=>{if(!now.matches('#p-home')||document.hidden)return;light((k+1)%lst.length)},2200)};
const done=()=>{if(wheel.classList.contains('done'))return;wheel.classList.add('done');setTimeout(()=>{light(0);cycle()},500)};
if(calm)done();else{wheel.classList.add('film');wv.addEventListener('ended',done);wv.addEventListener('error',done);play(wv);setTimeout(()=>{if(wv.paused&&!wv.currentTime)done()},2500);setTimeout(done,9000)}
hot.forEach(a=>{a.addEventListener('pointerenter',()=>{clearInterval(spin);light(+a.dataset.k)});a.addEventListener('focus',()=>{clearInterval(spin);light(+a.dataset.k)});a.addEventListener('pointerleave',cycle);a.addEventListener('blur',cycle)})}
/* process mark fills as the steps pass */
const big=$('.big');if(big){const ps=$$('path',big),ord=[0,10,9,8,7,6,5,4,3,2,1],st=$$('.step');const f=()=>{if(now.id!=='p-home')return;const y=innerHeight*.62;let n=0;st.forEach(s=>{if(s.getBoundingClientRect().top<y)n++});ord.forEach((o,i)=>ps[o].setAttribute('class',i<Math.round(n*11/6)?'on':'off'))};addEventListener('scroll',f,{passive:true});f()}
/* film player */
$$('.player').forEach(p=>{const v=$('video',p),pp=$('.pp',p),l=$('span',pp);pp.onclick=()=>{if(v.paused){delete v.dataset.held;play(v)}else{v.dataset.held=1;v.pause()}};v.addEventListener('play',()=>l.textContent='Pause');v.addEventListener('pause',()=>l.textContent='Play');
 const sn=$('.snd',p);sn.onclick=()=>{v.muted=!v.muted;sn.setAttribute('aria-pressed',!v.muted);$('span',sn).textContent=v.muted?'Sound on':'Sound off';if(!v.muted&&v.paused){delete v.dataset.held;play(v)}};
 $$('.picks button',p).forEach(b=>b.onclick=()=>{p.classList.toggle('tall',b.dataset.tall==='1');$$('.picks button',p).forEach(x=>x.setAttribute('aria-pressed',x===b));v.poster=b.dataset.f+'.jpg';v.src=b.dataset.f+'.mp4';delete v.dataset.held;play(v);$('.pt',p).textContent=$('b',b).textContent;$('.pd',p).textContent=b.dataset.d})});
/* one reel with sound at a time */
$$('[data-rs]').forEach(b=>b.onclick=()=>{const v=$('video',b.closest('.rf')),on=v.muted;$$('[data-rs]').forEach(x=>{$('video',x.closest('.rf')).muted=true;x.setAttribute('aria-pressed','false');$('span',x).textContent='Sound on'});if(on){v.muted=false;v.currentTime=0;play(v);b.setAttribute('aria-pressed','true');$('span',b).textContent='Sound off'}});
/* booking app, AI sort */
document.addEventListener('click',e=>{const c=e.target.closest('[data-cab]');if(c){$$('button',c.parentElement).forEach(b=>b.setAttribute('aria-pressed',b===c));$('.cabp',c.closest('.phone')).textContent=c.dataset.cab}
 const t=e.target.closest('.task');if(t){const o=t.getAttribute('aria-expanded')!=='true';t.setAttribute('aria-expanded',o);$('.a',t).hidden=!o}});
/* work filter */
let fil='All';function arrange(){const c=$$('.works .card');c.forEach(x=>x.hidden=fil!=='All'&&x.dataset.t!==fil);const v=c.filter(x=>!x.hidden&&!/Branding|Shopify/.test(x.dataset.t));let row=0;v.forEach((x,i)=>{let w=x.classList.contains('w7')?7:x.classList.contains('w5')?5:12;if(w<12&&!row&&(i===v.length-1||v[i+1].classList.contains('w12')))w=12;row=w===12?0:(row+w)%12;x.classList.remove('s7','s5','s12');x.classList.add('s'+w)})}
$$('[data-w]').forEach(b=>b.onclick=()=>{fil=b.dataset.w;$$('[data-w]').forEach(x=>x.setAttribute('aria-pressed',x===b));arrange();calm||$$('.works .card:not([hidden])').forEach((c,i)=>c.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:500,delay:i*50,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}))});
/* full-size board */
const lb=$('.lb');document.addEventListener('click',e=>{const z=e.target.closest('.zoom');if(z){const i=$('img',lb);i.src=z.dataset.img;i.alt=$('img',z).alt;lb.showModal()}else if(e.target===lb||e.target.closest('.lb .btn'))lb.close()});
/* name kit */
$$('.kin').forEach(i=>i.addEventListener('input',()=>{const n=i.value.trim()||'Your Name',k=i.closest('.kit');$$('.kw',k).forEach(e=>e.textContent=n);$('.km',k).textContent=n.split(/\s+/).map(w=>[...w][0]).slice(0,2).join('').toUpperCase()}));
/* service groups: the picture follows the highlighted line */
$$('.gr').forEach(g=>{const im=$$('.gp img',g),as=$$('.gt a',g);let c=0,t;const set=i=>{c=i;im.forEach((x,n)=>x.classList.toggle('on',n===i));as.forEach((x,n)=>x.classList.toggle('on',n===i))};const go=()=>{clearInterval(t);if(!calm)t=setInterval(()=>set((c+1)%as.length),3200)},stop=()=>clearInterval(t);as.forEach((a,i)=>{a.addEventListener('pointerenter',()=>{stop();set(i)});a.addEventListener('focus',()=>{stop();set(i)});a.addEventListener('blur',go)});g.addEventListener('pointerleave',go);new IntersectionObserver(e=>e[0].isIntersecting?go():stop(),{threshold:.3}).observe(g)});
const apply=o=>{const f=$('.brief');f.reset();const n=$$('[name=need]',f).find(x=>x.nextElementSibling.textContent===o.need);if(n)n.checked=true;f.elements.budget.value=o.budget||'';f.elements.about.value=o.about||'';f.dispatchEvent(new Event('input'))};
const ask=o=>{if($('.brief'))apply(o);else try{sessionStorage.setItem('ask',JSON.stringify(o))}catch{}};
/* budget offer fills the contact message */
$$('.ofr').forEach(o=>o.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(o),pf=d.get('f'),pr=(d.get('p')||'').trim();ask({need:pf==='Shopify'?'Shopify stores':'Websites',budget:(d.get('b')||'').trim(),about:[pr&&'The problem: '+pr,pf==='You choose'?'Please suggest the best platform.':'I would like to use '+(pf==='Custom code'?'custom code':pf)+'.'].filter(Boolean).join('\n')});location.href=to('contact')}));
/* cart drawer demo */
$$('.cartd').forEach(d=>{const rows=$$('.drow',d),dr=$('.dcart',d);const set=o=>{d.classList.toggle('open',o);dr.inert=!o};const sum=()=>{let t=0,n=0;rows.forEach(r=>{const q=+r.dataset.q;r.hidden=!q;$('.dq span',r).textContent=q;t+=q*r.dataset.p;n+=q});$('.dsub b',d).textContent='$'+t;$('.cn',d).textContent=n;$('.dempty',d).hidden=n>0};const ch=(r,k)=>{r.dataset.q=Math.max(0,Math.min(9,+r.dataset.q+k));sum()};
rows.forEach(r=>{$('.dm1',r).onclick=()=>ch(r,-1);$('.dp1',r).onclick=()=>ch(r,1)});$$('.cadd',d).forEach(b=>b.onclick=()=>{ch(rows[b.dataset.i],1);set(true)});$('.copen',d).onclick=()=>set(true);$('.cclose',d).onclick=()=>{set(false);$('.copen',d).focus()};$('.dshade',d).onclick=()=>set(false);set(true);sum()});
/* filter demo */
$$('.fild').forEach(d=>{let c='All';const g=$('input',d),sl=$$('select',d),go=()=>{let n=0;$$('.dp',d).forEach(p=>{const ok=(c==='All'||p.dataset.c===c)&&+p.dataset.p<=+g.value&&sl.every(s=>!s.value||p.dataset[s.name]===s.value);p.hidden=!ok;n+=ok});$('.fr b',d).textContent='$'+g.value;$('.fc1',d).textContent=n+(n===1?' product':' products');$('.dempty',d).hidden=n>0};$$('.fch button',d).forEach(b=>b.onclick=()=>{c=b.dataset.c;$$('.fch button',d).forEach(x=>x.setAttribute('aria-pressed',x===b));go()});g.oninput=go;sl.forEach(s=>s.onchange=go);go()});
/* packages */
document.addEventListener('click',e=>{const t=e.target.closest('[data-to]');if(t)document.getElementById(t.dataset.to).scrollIntoView({behavior:calm?'instant':'smooth'});const d=e.target.closest('[data-need]');if(d)ask({need:d.dataset.need,about:d.dataset.say});const y=e.target.closest('[data-layer]');if(y){const E=y.closest('.edit');$$('[data-layer]',E).forEach(b=>{const o=b===y;b.setAttribute('aria-expanded',o);$('em',b).hidden=!o});$$('[data-trk]',E).forEach(t=>t.classList.toggle('on',t.dataset.trk===y.dataset.layer))}const p=e.target.closest('[data-plan]');if(p)ask({need:'Social posts',about:`I would like the ${p.dataset.plan} posts a month package for $${p.dataset.cost}.`})});
/* brief */
const form=$('.brief');if(form){const msg=$('.msg'),wa=$('.wa'),cp=$('.cp');const write=()=>{const d=new FormData(form),n=d.getAll('need'),nm=(d.get('name')||'').trim(),ab=(d.get('about')||'').trim(),bu=(d.get('budget')||'').trim();const list=n.length>1?n.slice(0,-1).join(', ')+' and '+n.at(-1):n[0];
 const t=`Hello Naranj${nm?', I am '+nm:''}.\n${list?'I need help with '+list+'.':'I would like to talk about a project.'}${d.get('stage')?' '+d.get('stage'):''}${bu?' My budget is '+bu+'.':''}${ab?'\n\n'+ab:''}`;msg.textContent=t;wa.href='https://wa.me/923096849049?text='+encodeURIComponent(t)};
form.addEventListener('input',write);form.addEventListener('submit',e=>e.preventDefault());write();
cp.onclick=()=>navigator.clipboard.writeText(msg.textContent).then(()=>'Copied',()=>'Select the text to copy').then(t=>{const s=$('span',cp);s.textContent=t;setTimeout(()=>s.textContent='Copy message',2000)});
if(multi)try{const o=JSON.parse(sessionStorage.getItem('ask'));if(o){sessionStorage.removeItem('ask');apply(o)}}catch{}}
/* footer name runs margin to margin */
const g=$('.giant'),fitName=()=>{const b=$('text',g).getBBox();if(b.width)g.setAttribute('viewBox',`${b.x+27} ${b.y+b.height*.2} ${b.width-12} ${b.height*.8}`)};fitName();document.fonts&&document.fonts.ready.then(fitName);
multi?marks(now):route(true)}
