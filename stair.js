
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mob=()=>innerWidth<=760;
const works=[
 {id:'runable',name:'RUNABLE',thumb:'a/rn-cover.jpg',dark:1,line:'Launch films',items:[['a/rn1.jpg','Launch campaign','https://youtu.be/laEaTYBk7XI'],['a/rn2.jpg','Product Showcase','https://youtu.be/75vT-OvesjQ'],['a/rn3.jpg','Feature Showcase','https://youtu.be/rSkGXQFSjZI'],['a/rn4.jpg','AD Film','https://youtu.be/YmbhHJ4LnO4']]},
 {id:'dezerv',name:'DEZERV',thumb:'a/dz-cover.jpg',pos:'50% 45%',line:'Product in motion',items:[['a/dz1.jpg','2025 Wealth Recap','v/dezerv-wealth-recap.mp4'],['a/rock.jpg','Cards'],['a/age.jpg','Interactive — Lottie goes here'],['a/triptych.jpg','9:16 × 3']]},
 {id:'olvy',name:'OLVY',thumb:'a/ol-cover.jpg',dark:1,pos:'50% 35%',line:'Product Films',items:[['','Product launch'],['','Launch film'],['','Event announcement'],['','Feature launch']]},
 {id:'play',name:'PLAYGROUND',thumb:'gl',dark:1,line:'AI experiments · concept films · loops',play:true,items:[['','Loop'],['','Loop'],['','Concept film'],['','Type test'],['','Loop'],['','AI experiment']]}];
const feats=[];
const PLAY=`<span class="tpl" aria-hidden="true"><span class="prl"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg></span></span>`;
const TH=src=>src?`<img class="im" src="${src}" alt="">`:`<div class="ph"><span class="mono">Thumbnail</span></div>`;
const w=works.find(x=>x.id==='runable'),nx=works[(works.indexOf(w)+1)%works.length];
const cap=t=>t.charAt(0)+t.slice(1).toLowerCase();
document.title='Runable — mishr';
const sp=(x,y,W,H)=>`style="--x:${x};--y:${y};--w:${W};--h:${H}"`;
const it=w.items;
// layout in design units (1 unit = viewport height / 810); stills are crops of each film
// pieces inside the frame: left vw, width vw, top and still offset in percent
const L=[[2,30,10,0],[38,22,34,-30],[70,24,14,40],[104,28,40,-24],[142,26,18,30]];
const items=[[w.thumb,'Runable','Cover',null],...it.map(m=>[m[0],m[1],'Play film →',m[2]])];
let h='<div class="hxg" id="hxg"></div><div id="runable" hidden></div>';
items.forEach((m,i)=>{const f=L[i];const film=m[3]?`<a class="sf" href="${m[3]}" data-film="${m[3]}" data-row="runable" data-idx="${i-1}" aria-label="Play ${m[1]}"><img src="${m[0]}" alt="">${PLAY}</a>`:`<div class="shero"><img src="${m[0]}" alt=""></div>`;
  h+=`<div class="rf" data-t="${m[1]}" style="--i:${i};--x:${f[0]}vw;--fw:${f[1]}vw;--fy:${f[2]}%;--sy:${f[3]}%;--dl:${i*55}ms">${film}${m[3]?`<div class="ss" aria-hidden="true"><div class="pic" style="background-image:url(${m[0]});background-position:${['30% 50%','70% 50%','62% 40%','20% 40%'][i-1]}"></div></div>`:''}
  <div class="scap fade"><span>${m[1]}</span>${m[3]?`<a class="sgo s" data-i="${i-1}">Play film →</a>`:'<span class="s">Cover</span>'}</div></div>`});
const trk=$('#hxt');trk.innerHTML=h;
$('#hfoot').innerHTML=`<a class="sbk" href="index.html" data-back="work">← All work</a><a href="${nx.id}.html"><span class="s">Next</span>${cap(nx.name)} →</a>`;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.01});
$$('.sf,.ss,.shero,.scap').forEach(el=>io.observe(el));
$$('.sgo').forEach(a=>{const f=$$('.sf')[+a.dataset.i];a.addEventListener('click',e=>{e.preventDefault();f.click()});a.addEventListener('pointerenter',()=>f.classList.add('hov'));a.addEventListener('pointerleave',()=>f.classList.remove('hov'))});
/* ---- gear engine: the sheet clicks along in half-column steps, each piece a beat after the one before ---- */
const HX=window.HX={on:false,max:0,x:-1,step:100};
{const hx=$('#hx'),win=$('#win'),hxg=$('#hxg'),rows=()=>$$('.rf');
 const paint=x=>{if(x===HX.x)return;const back=x<HX.x;HX.x=x;const n=rows().length;
   hxg.style.transform=`translate3d(${-x*.5}px,0,0)`;
   rows().forEach((r,i)=>{r.style.setProperty('--dl',(back?(n-1-i):i)*55+'ms');r.style.transform=`translate3d(${-x}px,0,0)`});
   // the piece nearest the middle of the frame names itself in the side panel
   const W=win.clientWidth;let best=null,bd=1e9;rows().forEach(r=>{const c=r.offsetLeft+r.offsetWidth/2-x-W/2;if(Math.abs(c)<bd){bd=Math.abs(c);best=r}});
   };
 const target=()=>{const y=Math.min(HX.max,Math.max(0,scrollY));return Math.min(HX.max,Math.round(y/HX.step)*HX.step)};
 const measure=()=>{HX.on=!mob();if(!HX.on){hx.style.height='';rows().forEach(r=>r.style.transform='');hxg.style.transform='';return}
   const W=win.clientWidth,cw=W/6;HX.step=cw/2;
   rows().forEach(r=>r.style.transform='none');const last=rows()[rows().length-1];const ss=last.querySelector('.ss');
   const right=Math.max(last.offsetLeft+last.offsetWidth,ss?last.offsetLeft+ss.offsetLeft+ss.offsetWidth:0)+cw*.5;
   HX.max=Math.max(0,Math.ceil((right-W)/HX.step)*HX.step);hx.style.height=(HX.max+innerHeight)+'px';
   const GW=W+HX.max*.5+cw*5;hxg.innerHTML=Array.from({length:Math.ceil(GW/cw)+1},(_,i)=>`<i style="left:${(i*cw).toFixed(1)}px"></i>`).join('');
   HX.x=-1;paint(target())};
 addEventListener('scroll',()=>{if(HX.on)paint(target())},{passive:true});
 addEventListener('wheel',e=>{if(!HX.on||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();scrollBy(0,e.deltaX)},{passive:false});
 addEventListener('keydown',e=>{if(!HX.on||$('#lb').classList.contains('open'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();scrollTo({top:Math.max(0,scrollY+(e.key==='ArrowRight'?1:-1)*HX.step*2)})}});
 addEventListener('resize',measure);document.fonts&&document.fonts.ready.then(measure);addEventListener('load',measure);measure();
 // way in: the name from the Work row slides out to the left, the columns slide after it and the pieces tick in from the right
 if(HX.on&&!RM&&scrollY<4){let g={};try{g=JSON.parse(sessionStorage.getItem('mishr-in')||'{}');sessionStorage.removeItem('mishr-in')}catch(_){}
   const t=document.createElement('p');t.className='hin';t.textContent='RUNABLE';document.body.appendChild(t);
   const m=parseFloat(getComputedStyle(win).left)||32;t.style.left=(g.l??m+16)+'px';t.style.top=(g.t??innerHeight*.42)+'px';if(g.f)t.style.fontSize=g.f;
   document.body.classList.add('intro','entering');const cw=win.clientWidth/6;hxg.style.transform='translate3d(0,0,0)';
   requestAnimationFrame(()=>requestAnimationFrame(()=>{document.body.classList.remove('intro');const r=t.getBoundingClientRect();t.style.transform=`translate3d(${-(r.right+40)}px,0,0)`;
     hxg.style.transform=`translate3d(${-cw*3}px,0,0)`;setTimeout(()=>{t.remove();hxg.style.transition='none';document.body.classList.remove('entering');HX.x=-1;paint(target());requestAnimationFrame(()=>requestAnimationFrame(()=>hxg.style.transition=''))},1500)}))}}
requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>document.body.classList.add('in'),RM?0:120)));
addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.add('in')});
const mark=v=>{try{sessionStorage.setItem('mishr-back',JSON.stringify({id:v}))}catch(_){}};
$$('[data-back]').forEach(a=>a.addEventListener('click',()=>mark(a.dataset.back==='top'?'reel':a.dataset.back)));
$$('.sbk').forEach(a=>a.addEventListener('click',()=>mark('runable')));
$('#menuBtn').onclick=()=>$('#ov').classList.add('open');$('#ovX').onclick=()=>$('#ov').classList.remove('open');
const tick=()=>{$('#clock').textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'}).format(new Date())};tick();setInterval(tick,10000);
$$('.nav .row>*').forEach((e,i)=>e.style.setProperty('--i',i));$('#nav').className='nav lt';

const lb=$('#lb'),lbIn=$('#lbIn');
const ytId=u=>(u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/)||[])[1];
let curYT='';
let LB={from:null,list:null,i:0},lbT=0;
const rc=el=>{const r=el.getBoundingClientRect();return `inset(${Math.max(0,r.top)}px ${Math.max(0,innerWidth-r.right)}px ${Math.max(0,innerHeight-r.bottom)}px ${Math.max(0,r.left)}px)`};
const grow=el=>{clearTimeout(lbT);lb.style.transition='none';lb.style.clipPath=el&&!RM?rc(el):'inset(0)';lb.classList.add('open');void lb.offsetWidth;lb.style.transition=`clip-path ${RM?0:.72}s cubic-bezier(.7,0,.2,1)`;lb.style.clipPath='inset(0)';$('#lbX').focus({preventScroll:true})};
const load=u=>{curYT='';if(/\.mp4$/i.test(u)){lbIn.innerHTML=`<video src="${u}" controls playsinline preload="auto"></video>`;const v=lbIn.querySelector('video');setTimeout(()=>{v.play().catch(()=>{})},RM?0:700);return}
  const id=ytId(u);if(!id)return;curYT=u;lbIn.innerHTML='';setTimeout(()=>{if(curYT===u)lbIn.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen title="Film"></iframe>`},RM?0:700)};
const meta=()=>{const L=LB.list;lb.classList.toggle('list',!!L);if(!L)return;const it=L.items[LB.i];$('#lbC').textContent=L.name;$('#lbT').textContent=it.t;$('#lbN').textContent=`${LB.i+1} / ${L.items.length}`};
const open=(src,vid,el)=>{LB={from:el||null,list:null,i:0};meta();if(vid)load(vid);else{curYT='';lbIn.innerHTML=`<img src="${src}" alt="">`}grow(el)};
const playFilm=(u,el)=>{const rid=el&&el.dataset.row;let list=null,i=0;
  if(el&&el.dataset.feat!==undefined){const its=feats.map((f,k)=>({t:f.t,u:f.u,k,sel:`.ft[data-feat="${k}"]`})).filter(x=>x.u);list={name:'Featured',items:its};i=its.findIndex(x=>x.k===+el.dataset.feat)}
  if(rid){const w=works.find(x=>x.id===rid);const its=w.items.map((it,k)=>({t:it[1],u:it[2],k})).filter(x=>x.u);list={name:w.name.charAt(0)+w.name.slice(1).toLowerCase(),items:its,row:rid};i=its.findIndex(x=>x.k===+el.dataset.idx)}
  LB={from:el||null,list,i:Math.max(0,i)};meta();load(u);grow(el)};
const step=d=>{const L=LB.list;if(!L)return;LB.i=(LB.i+d+L.items.length)%L.items.length;const it=L.items[LB.i];LB.from=$(it.sel||`#${L.row} [data-idx="${it.k}"]`);meta();load(it.u)};
$('#lbP').onclick=()=>step(-1);$('#lbNx').onclick=()=>step(1);
const ytFallback=()=>{if(curYT&&lb.classList.contains('open'))lbIn.innerHTML=`<div class="lbf mono"><span>This preview can’t embed YouTube — it will play here on mishr.space.</span><a href="${curYT}" target="_blank" rel="noopener">Watch on YouTube ↗</a></div>`};
document.addEventListener('securitypolicyviolation',e=>{if(/youtube/.test(e.blockedURI||''))ytFallback()});
document.addEventListener('click',e=>{let a=e.target.closest('[data-film]');if(!a)return;e.preventDefault();if(a.classList.contains('fgo'))a=a.closest('.frow').querySelector('.ft');playFilm(a.dataset.film,a)});
const close=()=>{if(!lb.classList.contains('open'))return;curYT='';const v=lbIn.querySelector('video');if(v)v.pause();const el=LB.from,r=el&&el.getBoundingClientRect();const vis=r&&r.bottom>0&&r.top<innerHeight&&!RM;lb.style.transition=`clip-path ${vis?.6:.3}s cubic-bezier(.7,0,.2,1)${vis?'':', opacity .3s'}`;if(vis)lb.style.clipPath=rc(el);else lb.style.opacity='0';lbT=setTimeout(()=>{lb.classList.remove('open','list');lbIn.innerHTML='';lb.style.opacity=''},vis?620:320)};
$('#lbX').onclick=close;lb.onclick=e=>{if(e.target===lb)close()};
let sx=0,sy=0;lb.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY},{passive:true});lb.addEventListener('touchend',e=>{if(!lb.classList.contains('list'))return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1);else if(dy>90&&Math.abs(dy)>Math.abs(dx)*1.5&&!e.target.closest('video'))close()},{passive:true});
addEventListener('keydown',e=>{if(e.key==='Escape'){close();($('#ov')&&$('#ov').classList.remove('open'))}if(lb.classList.contains('list')&&lb.classList.contains('open')){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}});


/* ---- touch: auto hover ---- */
(()=>{if(!matchMedia('(hover:none)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  // mirror every :hover style as .hv so touch screens can show it
  const dup=list=>{for(let i=list.cssRules.length-1;i>=0;i--){const r=list.cssRules[i];
    if(r.cssRules&&!r.selectorText){try{dup(r)}catch(_){};continue}
    if(r.selectorText&&r.selectorText.includes(':hover')){const sel=r.selectorText.split(',').filter(x=>x.includes(':hover')).map(x=>x.replace(/:hover/g,'.hv')).join(',');try{list.insertRule(`${sel}{${r.style.cssText}}`,list.cssRules.length)}catch(_){}}}};
  [...document.styleSheets].forEach(sh=>{try{dup(sh)}catch(_){}});
  const SEL='.frow,.fti,.wk .wh,.open .mline,.stc,.abl,.stamp2,.mlt,.mdk,.awr,.tl2,.sf,.film,.tl.v';
  const vis=new Set(),io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target)),{threshold:.6});
  const watch=()=>document.querySelectorAll(SEL).forEach(el=>{if(!el.dataset.ah){el.dataset.ah=1;io.observe(el)}});watch();setTimeout(watch,2500);
  const on=(el,v)=>{el.classList.toggle('hv',v);if(el.classList.contains('frow'))el.classList.toggle('hov',v);el.dispatchEvent(new PointerEvent(v?'pointerenter':'pointerleave',{pointerType:'touch'}))};
  setInterval(()=>{if(document.hidden||document.querySelector('.lb.open,.ov.open'))return;
    [...vis].sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top||a.getBoundingClientRect().left-b.getBoundingClientRect().left)
      .forEach((el,i)=>setTimeout(()=>{on(el,true);setTimeout(()=>on(el,false),1500)},i*160))},3000)})();
