/* CVM — 3-step question flow driven by one Lottie (CVM_full_sequence.json) and its frame ranges. */
(()=>{
const CVM={
  file:'l/dz/cvm-full.json',
  seg:{q1:[0,60],q2:[60,150],q3:[150,240],finish:[240,600],retry:[270,600]},
  steps:[
    {key:'q1',q:'What are you investing for?',options:['Long-term wealth','Retirement','My child’s future','Financial independence']},
    {key:'q2',q:'Where is most of your money today?',options:['Savings & FDs','Mutual funds','Stocks','Real estate']},
    {key:'q3',q:'How much do you plan to invest this year?',options:['Under ₹25L','₹25L – ₹1Cr','₹1Cr – ₹5Cr','Above ₹5Cr']}
  ],
  cta:'Continue',
  result:{title:'Your portfolio is ready',body:'Built around your goal, your money today and what you plan to invest.',cta:'Start again'},
  error:{title:'Something went wrong',body:'We couldn’t build your portfolio. Please try again.',cta:'Retry'},
  /* stand-in for the real API: resolves after a short wait. Swap for fetch(...) later. */
  api:answers=>new Promise((res,rej)=>setTimeout(()=>window.CVM_FAIL?rej(new Error('fail')):res({ok:true,answers}),2500+Math.random()*4000))
};
const box=document.getElementById('cvm');if(!box||!window.lottie)return;
const answers={q1:null,q2:null,q3:null};window.CVM_ANSWERS=answers;
box.innerHTML=`<div class="cv-stage"><div class="cv-stack"></div></div><div class="cv-q"><div class="cv-top"><button class="cv-back" aria-label="Back">←</button><span class="cv-step"></span></div>
  <div class="cv-body"></div><button class="cv-cta"></button><p class="cv-note">Questions and options are illustrative, for demo only.</p></div>`;
const stack=box.querySelector('.cv-stack'),qa=box.querySelector('.cv-q'),body=box.querySelector('.cv-body'),cta=box.querySelector('.cv-cta'),back=box.querySelector('.cv-back'),stepEl=box.querySelector('.cv-step');
const pre=fetch(CVM.file).then(r=>r.json());
let a=null,step=0,busy=false,phase='q',animDone=false,apiRes=null,run=0;
const paint=()=>{if(phase==='q'){cta.disabled=busy||!answers[CVM.steps[step].key];back.hidden=step===0}else{cta.disabled=false;back.hidden=true}};
const play=s=>{busy=true;paint();a.playSegments(s,true)};
const hold=f=>{a.resetSegments(true);a.goToAndStop(f,true)};
const swap=fn=>{qa.classList.add('out');setTimeout(()=>{fn();qa.classList.remove('out');paint()},200)};
const q=()=>{phase='q';const s=CVM.steps[step];stepEl.textContent=`${step+1} of ${CVM.steps.length}`;cta.textContent=CVM.cta;
  body.innerHTML=`<p class="cv-qt">${s.q}</p><div class="cv-ops">${s.options.map(o=>`<button class="cv-op${answers[s.key]===o?' sel':''}">${o}</button>`).join('')}</div>`;
  body.querySelectorAll('.cv-op').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();answers[s.key]=b.textContent;body.querySelectorAll('.cv-op').forEach(x=>x.classList.toggle('sel',x===b));paint()}))};
const msg=(m,kind)=>{phase=kind;stepEl.textContent='';cta.textContent=m.cta;body.innerHTML=`<p class="cv-qt">${m.title}</p><p class="cv-sub">${m.body}</p>`;qa.classList.remove('hide')};
const settle=()=>{if(!animDone||!apiRes)return;if(apiRes.ok)swap(()=>msg(CVM.result,'result'));else swap(()=>msg(CVM.error,'error'))};
const submit=()=>{const r=++run;phase='loading';animDone=false;apiRes=null;qa.classList.add('out');setTimeout(()=>qa.classList.add('hide'),200);
  CVM.api({...answers}).then(x=>{if(r===run){apiRes={ok:true,data:x};settle()}},()=>{if(r===run){apiRes={ok:false};settle()}})};
cta.addEventListener('click',e=>{e.stopPropagation();if(cta.disabled)return;
  if(phase==='result'){step=0;answers.q1=answers.q2=answers.q3=null;hold(0);swap(q);play(CVM.seg.q1);return}
  if(phase==='error'){submit();play(CVM.seg.retry);return}
  if(step<2){step++;play(CVM.seg[CVM.steps[step].key]);swap(q)}
  else{submit();play(CVM.seg.finish)}});
back.addEventListener('click',e=>{e.stopPropagation();if(phase!=='q'||step===0)return;step--;busy=false;hold(CVM.seg[CVM.steps[step].key][1]-1);swap(q)});
const start=d=>{a=lottie.loadAnimation({container:stack,renderer:'svg',loop:false,autoplay:false,animationData:d,rendererSettings:{preserveAspectRatio:'xMidYMid meet'}});
  a.addEventListener('complete',()=>{busy=false;if(phase==='loading'){animDone=true;hold(599);settle()}paint()});
  a.addEventListener('DOMLoaded',()=>{q();play(CVM.seg.q1)})};
let started=false;new IntersectionObserver(es=>{if(es[0].isIntersecting&&!started){started=true;pre.then(start)}},{threshold:.35}).observe(box);
})();
