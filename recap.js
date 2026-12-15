/* 2025 Wealth Recap — story player inside the Dezerv main tile.
   Home: static app skeleton + looping entry card. Tap → stories (Instagram/Spotify style). */
(()=>{
const CFG={
  base:'l/dz/',
  entry:'recapentry.json',
  stories:[['wr01.json','Intro'],['wr02.json','Growth'],['wr03.json','Consistency'],['wr06.json','Standout performer'],
           ['wr05.json','Milestone'],['wr04.json','Market chaos'],['wr07.json','Investor personality'],['wr08.json','Summary']],
  /* per-file image swaps so pictures match the values (summary portrait + fund logo) */
  images:{'wr08.json':{image_0:'a/dz/wr-warren.png',image_2:'a/dz/wr-hdfc.png'}},
  values:{
    userName:'Vinayak',
    startedYearWithPortfolioValue:'₹13Cr',
    endedYearWithPorfolioValue:'₹16Cr',
    growthPercentage:'24.7%',
    amountInvestedInYear:'₹1.4Cr',
    investedMonths:'09',
    investorPercentile:'5%',
    bestPerformingAssetName:'HDFC Flexi Cap Fund',
    bestPerformingAssetReturns:'₹34L',
    milestoneCrossed:'₹16Cr',
    investorPersonaName:'Long term investor',
    investorPersonaContext:'You stayed invested.\rAnd even added more.',
    investorPersonalityName:'Warren\rBuffett',
    'investorPersona\rName':'Long term\rinvestor',
    'investor\rPersonalityName':'Warren\rBuffett',
    'bestPerformingAsset\rName':'HDFC Flexi\rCap Fund',
    'bestPerforming\rAssetName':'HDFC Flexi Cap Fund',
    'investorPersona\rContext':'You stayed invested.\rAnd even added more.'
  }
};
const box=document.getElementById('vrc');if(!box||!window.lottie)return;
const W={thin:100,extralight:200,light:300,regular:400,normal:400,medium:500,semibold:600,bold:700,extrabold:800,black:900,heavy:900};
const prep=(d,f)=>{d=JSON.parse(JSON.stringify(d));const im=CFG.images[f]||{};(d.assets||[]).forEach(a=>{if(im[a.id]){a.u='';a.p=im[a.id];a.e=0}});
  ((d.fonts&&d.fonts.list)||[]).forEach(f=>{if(!f.fWeight){const k=String(f.fStyle||'').toLowerCase().replace(/[\s-]/g,'');if(W[k])f.fWeight=String(W[k])}});
  const walk=L=>(L||[]).forEach(l=>{if(l.ty===5&&l.t&&l.t.d&&l.t.d.k)l.t.d.k.forEach(k=>{const t=k.s&&k.s.t;if(t!=null&&Object.prototype.hasOwnProperty.call(CFG.values,t))k.s.t=CFG.values[t]})});
  walk(d.layers);(d.assets||[]).forEach(a=>walk(a.layers));return d};
const cache={};const get=f=>cache[f]||(cache[f]=fetch(CFG.base+f).then(r=>r.json()).then(d=>prep(d,f)));
const N=CFG.stories.length;
box.innerHTML=`<div class="rc-ph">
  <div class="rc-home"><button class="rc-card" aria-label="Open your 2025 Wealth Recap"><span class="rc-lot"></span></button><span class="rc-tap">Tap to open</span>
    <div class="rc-sk prof"><i class="a"></i><i class="t"></i><i class="t s"></i></div>
    <div class="rc-sk rows"><i></i><i></i><i></i><i></i></div></div>
  <div class="rc-st" aria-hidden="true"><div class="rc-bars">${'<i><b></b></i>'.repeat(N)}</div>
    <div class="rc-ctl"><button class="rc-pp" aria-label="Pause"><svg viewBox="0 0 24 24"><path class="pa" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/><path class="pl" d="M8 5.5v13l10.5-6.5z"/></svg></button>
      <button class="rc-x" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <div class="rc-lot2"></div></div></div>`;
const ph=box.querySelector('.rc-ph'),st=box.querySelector('.rc-st'),stage=box.querySelector('.rc-lot2'),bars=[...box.querySelectorAll('.rc-bars b')],pp=box.querySelector('.rc-pp');
let entryA=null,a=null,i=0,open=false,paused=false,holdT=0,held=false,gen=0;
const io=new IntersectionObserver(es=>{const v=es[0].isIntersecting;
  if(v&&!entryA){get(CFG.entry).then(d=>{entryA=lottie.loadAnimation({container:box.querySelector('.rc-lot'),renderer:'svg',loop:true,autoplay:true,animationData:d,rendererSettings:{preserveAspectRatio:'xMidYMid meet'}})});
    CFG.stories.forEach(s=>get(s[0]))}
  if(entryA)v?entryA.play():entryA.pause();if(a&&open&&!paused)v?a.play():a.pause()},{rootMargin:'200px 0px'});io.observe(box);
const paint=()=>bars.forEach((b,j)=>{if(j!==i)b.style.transform=`scaleX(${j<i?1:0})`});
const setPause=p=>{paused=p;ph.classList.toggle('paused',p);pp.setAttribute('aria-label',p?'Play':'Pause');if(a)p?a.pause():a.play()};
const go=k=>{if(k<0)k=0;if(k>=N)return;i=k;const g=++gen;paint();bars[i].style.transform='scaleX(0)';
  if(a){a.destroy();a=null}
  get(CFG.stories[i][0]).then(d=>{if(g!==gen||!open)return;
    a=lottie.loadAnimation({container:stage,renderer:'svg',loop:false,autoplay:!paused,animationData:d,rendererSettings:{preserveAspectRatio:'xMidYMid slice'}});
    a.addEventListener('enterFrame',()=>{bars[i].style.transform=`scaleX(${Math.min(1,a.currentFrame/(a.totalFrames-1))})`});
    a.addEventListener('complete',()=>{if(i<N-1)go(i+1);else bars[i].style.transform='scaleX(1)'})})};
const next=()=>{if(i<N-1)go(i+1)};
const prev=()=>{if(a&&a.currentFrame>30)go(i);else go(i-1)};
const show=()=>{if(open)return;open=true;paused=false;ph.classList.remove('paused');ph.classList.add('open');st.setAttribute('aria-hidden','false');entryA&&entryA.pause();go(0)};
const hide=()=>{if(!open)return;open=false;gen++;ph.classList.remove('open');st.setAttribute('aria-hidden','true');setTimeout(()=>{if(!open&&a){a.destroy();a=null}},350);entryA&&entryA.play()};
box.closest('.vtile').addEventListener('click',e=>{if(!open&&!e.target.closest('.rc-st'))show()});
const cap=document.querySelector(`.vcap[data-i="${box.closest('.vtile').dataset.i}"] a`);if(cap)cap.onclick=e=>{e.preventDefault();e.stopPropagation();show()};
box.querySelector('.rc-x').addEventListener('click',e=>{e.stopPropagation();hide()});
pp.addEventListener('click',e=>{e.stopPropagation();setPause(!paused)});
/* gestures on the stage */
let sx=0,sy=0,down=false;
st.addEventListener('pointerdown',e=>{if(e.target.closest('.rc-ctl'))return;down=true;sx=e.clientX;sy=e.clientY;held=false;clearTimeout(holdT);
  holdT=setTimeout(()=>{held=true;if(a&&!paused)a.pause()},220)});
const up=e=>{if(!down)return;down=false;clearTimeout(holdT);const dx=e.clientX-sx,dy=e.clientY-sy;
  if(held){held=false;if(a&&!paused)a.play();return}
  if(dy>90&&Math.abs(dy)>Math.abs(dx)){hide();return}
  if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)){dx<0?next():prev();return}
  const r=st.getBoundingClientRect();(e.clientX-r.left)<r.width*.3?prev():next()};
st.addEventListener('pointerup',up);st.addEventListener('pointercancel',()=>{down=false;clearTimeout(holdT);if(held&&a&&!paused)a.play();held=false});
st.addEventListener('click',e=>e.stopPropagation());
addEventListener('keydown',e=>{if(!open||document.querySelector('#lb.open'))return;
  if(e.key==='ArrowRight'){e.preventDefault();next()}else if(e.key==='ArrowLeft'){e.preventDefault();prev()}
  else if(e.key===' '){e.preventDefault();setPause(!paused)}else if(e.key==='Escape')hide()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){a&&a.pause();entryA&&entryA.pause()}else{if(a&&open&&!paused)a.play();entryA&&!open&&entryA.play()}});
})();
