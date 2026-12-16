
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
const EZ='cubic-bezier(.7,0,.2,1)';
const tileImg=el=>el&&(el.tagName==='IMG'?el:el.querySelector('img'));
const ghost=(from,to,img,pos0,pos1,ms,done)=>{const g=document.createElement('img');g.src=img.currentSrc||img.src;g.alt='';
  g.style.cssText=`position:fixed;z-index:71;left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;object-fit:cover;object-position:${pos0};pointer-events:none;will-change:left,top,width,height;margin:0;max-width:none`;
  document.body.appendChild(g);void g.offsetWidth;g.style.transition=['left','top','width','height','object-position'].map(p=>`${p} ${ms}ms ${EZ}`).join(',');
  Object.assign(g.style,{left:to.left+'px',top:to.top+'px',width:to.width+'px',height:to.height+'px',objectPosition:pos1});setTimeout(()=>{done&&done(g)},ms+20);return g};
const grow=el=>{clearTimeout(lbT);lbIn.style.opacity='';lbIn.style.transition='';lb.classList.add('open');const box=lbIn.firstElementChild,ti=tileImg(el);
  if(box&&ti&&!RM&&ti.complete&&ti.naturalWidth){const T=ti.getBoundingClientRect(),B=box.getBoundingClientRect();const ci=box.querySelector('.cov img');if(ci){ci.src=ti.currentSrc||ti.src;ci.onerror=null}
    box.style.opacity='0';void lb.offsetWidth;lb.classList.add('vis');
    ghost(T,B,ti,getComputedStyle(ti).objectPosition,'50% 50%',720,g=>{box.style.opacity='';requestAnimationFrame(()=>requestAnimationFrame(()=>g.remove()))})}
  else{lbIn.style.transition='none';lbIn.style.opacity='0';void lbIn.offsetWidth;lb.classList.add('vis');lbIn.style.transition='opacity .4s linear';lbIn.style.opacity='1'}
  $('#lbX').focus({preventScroll:true})};
let PL=null;
const posterOf=()=>{const el=LB.from;if(!el)return '';const i=el.tagName==='IMG'?el:el.querySelector('img');return i&&(i.currentSrc||i.src)||(el.dataset&&el.dataset.img)||''};
const fmtT=t=>{t=Math.max(0,Math.floor(t||0));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
let ytReady=null;const ytApi=()=>ytReady||(ytReady=new Promise(r=>{if(window.YT&&YT.Player)return r();const p=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{p&&p();r()};const sc=document.createElement('script');sc.src='https://www.youtube.com/iframe_api';sc.onerror=()=>ytFallback();document.head.appendChild(sc)}));
const PIC={"PLAY": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 5.5v13l10.5-6.5z\" fill=\"currentColor\" stroke=\"none\"/></svg>", "PAUSE": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 5.5v13M16 5.5v13\" stroke-width=\"2.4\"/></svg>", "SON": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 9.5h3.5L12 5.5v13l-4.5-4H4z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11\"/></svg>", "SOFF": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 9.5h3.5L12 5.5v13l-4.5-4H4z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M16 9.5l5 5M21 9.5l-5 5\"/></svg>", "EXP": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5\"/></svg>", "COL": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5\"/></svg>", "X": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 6l12 12M18 6L6 18\" stroke-width=\"1.7\"/></svg>"};
const mkPlayer=(poster,host)=>{host=host||lbIn;host.innerHTML=`<div class="pl pld"><div class="pf"></div><div class="cov">${poster?`<img src="${poster[0]}" alt=""${poster[1]?` onerror="this.onerror=null;this.src='${poster[1]}'"`:''}>`:''}</div><div class="scr"></div><div class="hit"></div><span class="big"></span><span class="spin"></span><div class="pbar mono"><button class="rot ic" aria-label="Full screen">${PIC.EXP}</button><button class="pp ic" aria-label="Play">${PIC.PLAY}</button><button class="snd ic" aria-label="Sound">${PIC.SON}</button><div class="tr"><i></i><b></b></div><span class="tm">0:00 / 0:00</span></div><button class="pcx ic" aria-label="Close">${PIC.X}</button></div>`;
  const el=host.firstChild,q=c=>el.querySelector(c),pp=q('.pp'),tr=q('.tr'),fill=q('.tr i'),dot=q('.tr b'),tm=q('.tm');
  const P={el,a:null,tick:0,idle:0,drag:false,dead:false};
  const ui=()=>{if(!P.a||P.dead)return;const d=P.a.dur()||0,t=P.a.time()||0,pc=d?Math.min(100,t/d*100):0;fill.style.width=pc+'%';dot.style.left=pc+'%';tm.textContent=`${fmtT(t)} / ${fmtT(d)}`;if(P.sndUI)P.sndUI()};
  const state=on=>{el.classList.toggle('on',on);pp.innerHTML=on?PIC.PAUSE:PIC.PLAY;pp.setAttribute('aria-label',on?'Pause':'Play');wake()};
  const sndUI=()=>{const m=P.a&&P.a.muted&&P.a.muted();q('.snd').innerHTML=m?PIC.SOFF:PIC.SON};P.sndUI=sndUI;
  const wake=()=>{el.classList.remove('idle');clearTimeout(P.idle);if(el.classList.contains('on'))P.idle=setTimeout(()=>el.classList.add('idle'),2200)};
  const toggle=()=>{if(!P.a)return;P.a.playing()?P.a.pause():P.a.play()};
  q('.hit').onclick=e=>{e.stopPropagation();toggle()};q('.snd').onclick=e=>{e.stopPropagation();e.preventDefault();if(!P.a)return;if(P.a.muted&&P.a.muted()){P.a.unmute();el.classList.remove('muted')}else if(P.a.mute){P.a.mute()}sndUI()};pp.onclick=e=>{e.stopPropagation();toggle()};
  el.addEventListener('mousemove',wake);el.addEventListener('touchstart',wake,{passive:true});
  const seekAt=(x,y)=>{const r=tr.getBoundingClientRect(),rot=r.height>r.width,f=Math.min(1,Math.max(0,rot?((y-r.top)/r.height):((x-r.left)/r.width)));const d=P.a&&P.a.dur();if(d){P.a.seek(f*d);fill.style.width=dot.style.left=f*100+'%'}};
  tr.addEventListener('pointerdown',e=>{e.stopPropagation();P.drag=true;tr.classList.add('dr');tr.setPointerCapture(e.pointerId);seekAt(e.clientX,e.clientY)});
  tr.addEventListener('pointermove',e=>{if(P.drag)seekAt(e.clientX,e.clientY)});
  const up=e=>{if(!P.drag)return;P.drag=false;tr.classList.remove('dr')};tr.addEventListener('pointerup',up);tr.addEventListener('pointercancel',up);
  tr.onclick=e=>e.stopPropagation();
  const fit=()=>{const pf=q('.pf');if(!el.classList.contains('yt')||!pf)return;const W=el.clientWidth,H=el.clientHeight;if(!W)return;const w=Math.min(W,H*16/9),h=w*9/16;Object.assign(pf.style,{left:(W-w)/2+'px',width:w+'px',top:((H-h)/2-160)+'px',height:(h+320)+'px',right:'auto',bottom:'auto'})};P.fit=fit;
  P.ro=new ResizeObserver(fit);P.ro.observe(el);
  P.tick=setInterval(ui,200);P.state=state;P.ui=ui;P.toggle=toggle;
  P.kill=()=>{P.dead=true;try{P.ro.disconnect()}catch(e){}clearInterval(P.tick);clearTimeout(P.idle);try{P.a&&P.a.destroy&&P.a.destroy()}catch(e){}};
  return P};
const load=(u,host)=>{curYT='';if(TILE&&TILE.host!==host){const t=TILE;TILE=null;if(PL===t.P){PL=null;t.P.kill()}t.host.remove();t.el.classList.remove('playing')}if(PL){const old=PL;PL=null;old.kill();if(old.inl)old.inl()}
  if(/\.mp4$/i.test(u)){const P=PL=mkPlayer(posterOf()?[posterOf()]:'',host);P.el.classList.add('mp');P.el.querySelector('.pf').outerHTML=`<video src="${u}" playsinline preload="auto"></video>`;const v=P.el.querySelector('video');
    P.a={unmute:()=>{v.muted=false},mute:()=>{v.muted=true},muted:()=>v.muted,play:()=>v.play().catch(()=>{v.muted=true;P.el.classList.add('muted');v.play().catch(()=>{})}),pause:()=>v.pause(),seek:t=>{v.currentTime=t},time:()=>v.currentTime,dur:()=>v.duration,playing:()=>!v.paused&&!v.ended};
    v.onplaying=()=>{P.el.classList.remove('pld');P.el.classList.add('live');P.state(true)};v.onpause=()=>P.state(false);v.onwaiting=()=>P.el.classList.add('pld');v.oncanplay=()=>P.el.classList.remove('pld');v.onended=()=>{P.state(false);v.currentTime=0};
    P.a.play();return}
  const id=ytId(u);if(!id)return;curYT=u;const P=PL=mkPlayer([posterOf()||`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,`https://i.ytimg.com/vi/${id}/hqdefault.jpg`],host);P.el.classList.add('yt');P.fit();
  const goLive=()=>{if(PL!==P||P.el.classList.contains('live'))return;const chk=()=>{if(PL!==P)return;let t=0;try{t=P.a.time()}catch(e){}if(t>0.35){P.el.classList.remove('pld');P.el.classList.add('live')}else setTimeout(chk,80)};chk()};
  ytApi().then(()=>{if(PL!==P)return;const host=document.createElement('div');P.el.querySelector('.pf').appendChild(host);
    const y=new YT.Player(host,{host:'https://www.youtube-nocookie.com',videoId:id,width:'100%',height:'100%',playerVars:{autoplay:1,controls:0,disablekb:1,fs:0,iv_load_policy:3,modestbranding:1,playsinline:1,rel:0,cc_load_policy:0,showinfo:0,origin:location.origin},
      events:{onReady:e=>{if(PL!==P)return;P.a={play:()=>y.playVideo(),pause:()=>y.pauseVideo(),seek:t=>y.seekTo(t,true),time:()=>y.getCurrentTime(),dur:()=>y.getDuration(),playing:()=>y.getPlayerState()===1,destroy:()=>y.destroy(),unmute:()=>{y.unMute();y.setVolume(100)},mute:()=>{y.mute()},muted:()=>y.isMuted()};P.ui();e.target.unMute();e.target.playVideo();setTimeout(()=>{if(PL===P&&y.getPlayerState()!==1){y.mute();P.el.classList.add('muted');y.playVideo()}},1400);setTimeout(()=>{if(PL===P&&y.getPlayerState()!==1&&!P.el.classList.contains('live')){P.el.classList.remove('pld');P.state(false)}},4500)},
        onStateChange:e=>{if(PL!==P)return;const st=e.data;if(st===1){P.state(true);goLive()}else if(st===3){if(!P.el.classList.contains('live'))P.el.classList.add('pld')}else if(st===2){P.state(false)}else if(st===0){P.state(false);P.el.classList.remove('live');y.seekTo(0,true);y.pauseVideo()}}}})})};
const meta=()=>{const L=LB.list;lb.classList.toggle('list',!!L);if(!L)return;const it=L.items[LB.i];$('#lbC').textContent=L.name;$('#lbT').textContent=it.t;$('#lbN').textContent=`${LB.i+1} / ${L.items.length}`};
const open=(src,vid,el)=>{LB={from:el||null,list:null,i:0};meta();if(vid)load(vid);else{curYT='';lbIn.innerHTML=`<img src="${src}" alt="">`}grow(el)};
const MOB=matchMedia('(max-width:760px)');const RM_FORCE_LB=false;
const fsOn=on=>{if(!PL||!PL.isInl)return;PL.host.classList.toggle('fs',on);PL.el.classList.toggle('fs',on);document.documentElement.classList.toggle('plfs',on);if(!on)PL.place();setTimeout(()=>{PL&&PL.fit&&PL.fit()},60)};
const ORI=matchMedia('(orientation:landscape)');ORI.addEventListener&&ORI.addEventListener('change',()=>{if(PL&&PL.isInl)fsOn(ORI.matches&&matchMedia('(pointer:coarse)').matches)});
const playInline=(u,el)=>{const host=document.createElement('div');host.className='mpl';document.body.appendChild(host);
  const place=()=>{if(host.classList.contains('fs'))return;const r=el.getBoundingClientRect();Object.assign(host.style,{left:r.left+scrollX+'px',top:r.top+scrollY+'px',width:r.width+'px',height:r.height+'px'})};place();
  host.addEventListener('click',e=>{e.preventDefault();e.stopPropagation()});
  LB={from:el,list:null,i:0};load(u,host);const P=PL;if(!P)return;P.isInl=true;P.host=host;P.place=place;P.el.classList.add('inl');
  const pt=setInterval(place,400);addEventListener('resize',place);
  P.inl=()=>{fsOn(false);clearInterval(pt);removeEventListener('resize',place);host.remove()};
  P.el.querySelector('.pcx').onclick=e=>{e.stopPropagation();e.preventDefault();if(PL===P){PL=null;P.kill();P.inl()}};
  P.el.querySelector('.rot').onclick=e=>{e.stopPropagation();e.preventDefault();const on=!host.classList.contains('fs');fsOn(on);if(on){try{const r=host.requestFullscreen||host.webkitRequestFullscreen;if(r){const pr=r.call(host);pr&&pr.then&&pr.then(()=>{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}).catch(()=>{})}}catch(err){}}else{try{document.fullscreenElement&&document.exitFullscreen()}catch(err){}}};
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&PL===P&&host.classList.contains('fs')&&!ORI.matches)fsOn(false)});
  const io=new IntersectionObserver(es=>{es.forEach(x=>{if(!x.isIntersecting&&PL===P&&!host.classList.contains('fs')){try{P.a&&P.a.pause()}catch(e){}}})},{threshold:0.15});io.observe(el);
  const k=P.kill;P.kill=()=>{io.disconnect();k()};
  if(ORI.matches&&matchMedia('(pointer:coarse)').matches)fsOn(true)};
let TILE=null;
const stopTile=()=>{if(!TILE)return;const {el,host,P}=TILE;try{P.exitFs&&P.exitFs()}catch(e){}TILE=null;try{if(document.fullscreenElement===host)document.exitFullscreen()}catch(e){}if(PL===P){PL=null;P.kill()}host.remove();el.classList.remove('playing')};
const FS_OK=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled);
const playTile=(u,el)=>{if(TILE&&TILE.el===el)return;stopTile();if(PL&&!PL.isInl){}
  if(getComputedStyle(el).position==='static')el.style.position='relative';
  const ti0=tileImg(el),cs0=ti0?(({transform,filter,objectPosition})=>({transform,filter,objectPosition}))(getComputedStyle(ti0)):null;
  const host=document.createElement('div');host.className='mpl int';el.appendChild(host);el.classList.add('playing');
  host.addEventListener('click',e=>e.preventDefault(),true);host.addEventListener('click',e=>{e.preventDefault();e.stopPropagation()});
  LB={from:el,list:null,i:0};load(u,host);const P=PL;if(!P)return;P.el.classList.add('inl');TILE={el,host,P};const noScr=n=>{n.addEventListener('scroll',()=>{if(n.scrollTop||n.scrollLeft){n.scrollTop=0;n.scrollLeft=0}})};[el,host,P.el].forEach(noScr);
  (()=>{const ti=ti0,ci=P.el.querySelector('.cov img');if(!ti||!ci||!cs0)return;const cs=cs0;ci.src=ti.currentSrc||ti.src;ci.onerror=null;
    const W=host.clientWidth,H=host.clientHeight,nw=ti.naturalWidth||W,nh=ti.naturalHeight||H;const k=Math.max(W/nw,H/nh)/Math.min(W/nw,H/nh);
    const tm=cs.transform&&cs.transform!=='none'?cs.transform+' ':'';
    Object.assign(ci.style,{objectFit:'contain',objectPosition:'50% 50%',transformOrigin:cs.objectPosition||'50% 50%',transition:'none',transform:`${tm}scale(${k})`,filter:cs.filter&&cs.filter!=='none'?cs.filter:'none'});
    P.el.classList.add('ho');void ci.offsetWidth;
    requestAnimationFrame(()=>{ci.style.transition='transform .65s cubic-bezier(.65,0,.35,1),filter .45s linear';ci.style.transform='scale(1)';ci.style.filter='none';setTimeout(()=>P.el.classList.remove('ho'),650)})})();
  const fb=P.el.querySelector('.rot');
  const anc=[];const pseudo=on=>{host.classList.toggle('fsx',on);document.documentElement.classList.toggle('plfs',on);
    if(on){let n=host.parentElement;while(n&&n!==document.documentElement){anc.push([n,n.style.cssText]);n.style.setProperty('transform','none','important');n.style.setProperty('filter','none','important');n.style.setProperty('clip-path','none','important');n.style.setProperty('will-change','auto','important');n.style.setProperty('perspective','none','important');n.style.setProperty('contain','none','important');n.style.setProperty('backdrop-filter','none','important');n.style.setProperty('translate','none','important');n.style.setProperty('scale','none','important');n.style.setProperty('rotate','none','important');n.style.setProperty('z-index','2147483000','important');n.style.setProperty('overflow','visible','important');if(getComputedStyle(n).position==='static')n.style.setProperty('position','relative','important');n=n.parentElement}}
    else{anc.splice(0).forEach(([n,css])=>n.style.cssText=css)}
    fsIcon();setTimeout(()=>P.fit&&P.fit(),60)};
  const isFs=()=>!!(document.fullscreenElement===host||document.webkitFullscreenElement===host||host.classList.contains('fsx'));
  const fsIcon=()=>{const f=isFs();fb.innerHTML=f?PIC.COL:PIC.EXP;fb.setAttribute('aria-label',f?'Exit full screen':'Full screen')};P.fsIcon=fsIcon;
  const onFs=()=>{if(!(document.fullscreenElement||document.webkitFullscreenElement)){try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(e){}}if(TILE&&TILE.P===P){fsIcon();setTimeout(()=>P.fit&&P.fit(),80)}};document.addEventListener('fullscreenchange',onFs);document.addEventListener('webkitfullscreenchange',onFs);
  fb.onclick=e=>{e.stopPropagation();e.preventDefault();const d=document;
    if(host.classList.contains('fsx')){pseudo(false);return}
    if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d);return}
    const r=FS_OK&&(host.requestFullscreen||host.webkitRequestFullscreen);
    if(r){try{const pr=r.call(host);if(pr&&pr.then)pr.then(()=>{if(matchMedia('(pointer:coarse)').matches&&screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{})}).catch(()=>pseudo(true))}catch(err){pseudo(true)}}else pseudo(true)};
  P.exitFs=()=>{if(host.classList.contains('fsx'))pseudo(false)};
  P.el.querySelector('.pcx').onclick=e=>{e.stopPropagation();e.preventDefault();if(isFs()){if(host.classList.contains('fsx'))pseudo(false);else{const d=document;(d.exitFullscreen||d.webkitExitFullscreen).call(d)}return}stopTile()};
  const io=new IntersectionObserver(es=>{es.forEach(x=>{if(!x.isIntersecting&&TILE&&TILE.P===P&&!document.fullscreenElement){try{P.a&&P.a.pause()}catch(e){}}})},{threshold:0.2});io.observe(el);
  const k=P.kill;P.kill=()=>{io.disconnect();k()}};
const playFilm=(u,el)=>{if(el){playTile(u,el);return}const rid=el&&el.dataset.row;let list=null,i=0;
  if(el&&el.dataset.feat!==undefined){const its=feats.map((f,k)=>({t:f.t,u:f.u,k,sel:`.ft[data-feat="${k}"]`})).filter(x=>x.u);list={name:'Featured',items:its};i=its.findIndex(x=>x.k===+el.dataset.feat)}
  if(rid){const w=works.find(x=>x.id===rid);const its=w.items.map((it,k)=>({t:it[1],u:it[2],k})).filter(x=>x.u);list={name:w.name.charAt(0)+w.name.slice(1).toLowerCase(),items:its,row:rid};i=its.findIndex(x=>x.k===+el.dataset.idx)}
  LB={from:el||null,list,i:Math.max(0,i)};meta();load(u);grow(el)};
const step=d=>{const L=LB.list;if(!L)return;LB.i=(LB.i+d+L.items.length)%L.items.length;const it=L.items[LB.i];LB.from=$(it.sel||`#${L.row} [data-idx="${it.k}"]`);meta();load(it.u)};
$('#lbP').onclick=()=>step(-1);$('#lbNx').onclick=()=>step(1);
const ytFallback=()=>{if(curYT&&lb.classList.contains('open'))lbIn.innerHTML=`<div class="lbf mono"><span>This preview can’t embed YouTube — it will play here on mishr.space.</span><a href="${curYT}" target="_blank" rel="noopener">Watch on YouTube ↗</a></div>`};
document.addEventListener('securitypolicyviolation',e=>{if(/youtube/.test(e.blockedURI||''))ytFallback()});
document.addEventListener('click',e=>{let a=e.target.closest('[data-film]');if(!a)return;e.preventDefault();if(a.classList.contains('fgo'))a=a.closest('.frow').querySelector('.ft');playFilm(a.dataset.film,a)});
const close=()=>{if(!lb.classList.contains('open'))return;clearTimeout(lbT);curYT='';if(PL){try{PL.a&&PL.a.pause()}catch(e){}}const v=lbIn.querySelector('video');if(v)v.pause();
  const el=LB.from,ti=tileImg(el),box=lbIn.firstElementChild,r=ti&&ti.getBoundingClientRect();const vis=r&&r.bottom>0&&r.top<innerHeight&&!RM&&box&&ti.naturalWidth;
  lb.classList.remove('vis');let ms=320;
  const fin=()=>{lb.classList.remove('open','list');if(PL){PL.kill();PL=null}lbIn.innerHTML='';lbIn.style.opacity='';lbIn.style.transition=''};
  if(vis){const B=box.getBoundingClientRect();lbIn.style.transition='none';lbIn.style.opacity='0';ms=640;ghost(B,r,ti,'50% 50%',getComputedStyle(ti).objectPosition,620,g=>{g.remove()})}
  else{lbIn.style.transition='opacity .3s linear';lbIn.style.opacity='0'}
  lbT=setTimeout(fin,ms)};
$('#lbX').onclick=close;lb.onclick=e=>{if(e.target===lb||e.target===lbIn)close()};
let sx=0,sy=0;lb.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY},{passive:true});lb.addEventListener('touchend',e=>{if(!lb.classList.contains('list'))return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1);else if(dy>90&&Math.abs(dy)>Math.abs(dx)*1.5&&!e.target.closest('video'))close()},{passive:true});
addEventListener('keydown',e=>{if(e.key==='Escape'&&TILE&&TILE.P.exitFs)TILE.P.exitFs();if(e.key===' '&&PL&&lb.classList.contains('open')){e.preventDefault();PL.toggle()}if(e.key==='Escape'){close();($('#ov')&&$('#ov').classList.remove('open'))}if(lb.classList.contains('list')&&lb.classList.contains('open')){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}});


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
      .forEach((el,i)=>setTimeout(()=>{on(el,true);setTimeout(()=>on(el,false),1500)},i*160))},6000)})();
