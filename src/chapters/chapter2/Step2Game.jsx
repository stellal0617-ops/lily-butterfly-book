import React, {useEffect, useRef} from 'react';
import html from './butterfly-detective-step2-step3-v3.html?raw';

// Preserve the standalone game verbatim. Only bridge its final state to the book.
// Stage 1 is the Step 2 answer, stage 3 is the Step 3 writing activity,
// stage 4 is the classroom-sharing prompt, and stage 2 is the FINAL screen.
import portrait from './lily-discovery-portrait.webp?inline';
import nectarPhoto from './clue-nectar.webp?inline';
import hostPhoto from './clue-host-plants.webp?inline';
import habitatPhoto from './clue-habitat.webp?inline';
import milkweedPhoto from './clue-milkweed.webp?inline';
import parsleyPhoto from './clue-parsley.webp?inline';
const detailPhotos = [nectarPhoto, hostPhoto, habitatPhoto];
const bridge = `<script>
window.addEventListener('message', e=>{if(e.source!==parent || e.data!=='spread9-show-intro')return;const existing=document.getElementById('spread9-intro');if(existing){if(!existing.open)existing.showModal();return;}const d=document.createElement('dialog');d.id='spread9-intro';d.setAttribute('aria-labelledby','spread9-intro-title');d.innerHTML='<h2 id="spread9-intro-title">The Mystery Continues!</h2><p>Lily realized that even after <strong>fixing the mistakes</strong> in Pip’s picture, she still <strong>couldn’t be sure</strong> that the garden had everything <strong>butterflies need to survive</strong>.</p><button type="button">Let’s Investigate!</button>';document.body.append(d);d.querySelector('button').onclick=()=>d.close();d.addEventListener('close',()=>parent.postMessage('spread9-intro-dismissed','*'));d.showModal();});
(() => {
 const photos = {milkweed:${JSON.stringify(milkweedPhoto)}, parsley:${JSON.stringify(parsleyPhoto)}};
 let tip, active;
 function hide(){if(tip)tip.remove();tip=null;active=null;}
 function show(el){hide();active=el;tip=document.createElement('div');tip.className='plant-photo-tip';tip.setAttribute('role','tooltip');const img=document.createElement('img');img.src=photos[el.dataset.plant];img.alt=el.dataset.plant;tip.append(img);(el.closest('dialog') || document.body).append(tip);const r=el.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;tip.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';tip.style.top=Math.max(8,r.top-h-10)+'px';}
 function enhance(){document.querySelectorAll('b,strong').forEach(el=>{const word=el.textContent.trim().toLowerCase();if(!photos[word]||el.dataset.plant)return;el.dataset.plant=word;el.tabIndex=0;el.addEventListener('mouseenter',()=>show(el));el.addEventListener('mouseleave',hide);el.addEventListener('focus',()=>show(el));el.addEventListener('blur',hide);el.addEventListener('click',()=>show(el));});if(active&&!active.isConnected)hide();}
 new MutationObserver(enhance).observe(document.body,{childList:true,subtree:true});enhance();document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});document.addEventListener('click',e=>{if(!e.target.closest('[data-plant]'))hide()});window.addEventListener('resize',hide);
})();
(() => {
 const page = document.querySelector('main');
 if (!page) return;
 let notified = false;
 const finished = () => {
  if (${JSON.stringify(portrait || '')} && ['3','4'].includes(page.dataset.stage)) {
   const img = document.querySelector('#garden img');
   if (img && img.getAttribute('src') !== ${JSON.stringify(portrait || '')}) img.src = ${JSON.stringify(portrait || '')};
  }
  if (!notified && page.dataset.stage === '2') {
   notified = true;
   parent.postMessage('butterfly-step2-step3-complete', '*');
  }
 };
 new MutationObserver(finished).observe(page, {attributes:true,attributeFilter:['data-stage']});
 finished();
})();
</script>`;

const embedded = html
 .replace('function openCard(i){let c=clues[i];', `function openCard(i){let c=clues[i];const photo=(${JSON.stringify(detailPhotos)})[i];`)
 .replace('<img class="detail-art" src="${c[0]}" alt="${c[1]} illustration">','<img class="detail-art" src="${photo}" alt="${c[1]}">')
 .replace('</style>', `
  #spread9-intro{width:min(580px,85vw);box-sizing:border-box;max-height:90vh;overflow:auto;background:#fffdf2;color:#315d42;border:3px solid #b9a8df;border-radius:24px;padding:clamp(18px,4vh,32px);text-align:center;box-shadow:0 12px 40px #294d3940}
  #spread9-intro::backdrop{background:#244b4260}
  #spread9-intro h2{margin:0 0 16px;font-size:clamp(22px,4vh,32px);font-family:"Comic Sans MS","Chalkboard SE","Comic Neue",cursive;font-weight:700}
  #spread9-intro p{font-size:clamp(16px,2.8vh,22px);line-height:1.55;margin:14px 0;font-weight:400}
  #spread9-intro p strong{font-weight:700}
  #spread9-intro button{background:#8062b3;color:white;border:0;border-radius:24px;padding:10px 24px;font-weight:700;cursor:pointer}
  [data-plant]{cursor:help;text-decoration:underline dashed #568663;text-underline-offset:4px}
  .plant-photo-tip{position:fixed;z-index:2147483647;width:min(220px,40vw);padding:7px;background:#fffdf2;border:2px solid #7fa486;border-radius:12px;box-shadow:0 5px 18px #294d3940;pointer-events:none;box-sizing:border-box;animation:plant-tip-in .18s ease-out}
  .plant-photo-tip img{display:block;width:100%;height:140px;object-fit:cover;border-radius:7px}
  @keyframes plant-tip-in{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:scale(1)}}
  @media(prefers-reduced-motion:reduce){.plant-photo-tip{animation:none}}
  .turn-prompt{right:1%;bottom:1%;pointer-events:none}
  @media(max-width:600px){
   main[data-stage="1"],main[data-stage="2"],main[data-stage="3"],main[data-stage="4"]{grid-template-rows:auto auto minmax(0,1fr) auto auto}
   main[data-stage="1"] #garden,main[data-stage="2"] #garden,main[data-stage="3"] #garden,main[data-stage="4"] #garden{grid-column:1/-1;grid-row:3}
   main[data-stage="1"] #game,main[data-stage="2"] #game,main[data-stage="3"] #game,main[data-stage="4"] #game{grid-column:1/-1;grid-row:4}
   main[data-stage="1"] footer,main[data-stage="2"] footer,main[data-stage="3"] footer,main[data-stage="4"] footer{grid-row:5}
   .turn-prompt{max-width:90%}
  }

html,body{height:100%;width:100%;overflow:hidden}
main{height:100%;max-height:100%;width:100%;border:0;border-radius:0;padding:10px 2%;gap:8px;grid-template-rows:auto auto minmax(0,1fr) auto;isolation:isolate}
main header{background:#fffdf2ed;border-radius:16px;padding:5px 14px;z-index:2}
main header h1,main header small,main footer{display:none}
main header p{margin:0;font-weight:bold}
main .toolbar{z-index:2;background:#fffdf2ed;border-radius:14px;padding:6px 12px;max-width:none;gap:8px}
main[data-stage="0"],main[data-stage="1"]{grid-template-rows:auto auto minmax(0,1fr) auto}
main[data-stage="0"] #garden,main[data-stage="1"] #garden{position:absolute;inset:0;width:100%;height:100%;max-width:none;z-index:-1;display:block}
main[data-stage="0"] #garden img,main[data-stage="1"] #garden img{width:100%;height:100%;max-width:none;max-height:none;object-fit:cover;border-radius:0}
main[data-stage="0"] #garden small,main[data-stage="1"] #garden small{position:absolute;left:12px;top:27%;background:#fffdf2e8;padding:4px 8px;border-radius:8px}
main[data-stage="0"]>p{grid-row:3;align-self:end;background:#fffdf2ed;border-radius:12px;padding:6px 10px;width:fit-content}
main[data-stage="0"] #game{grid-row:4;align-self:end;background:#fffdf2ed;padding:10px;border-radius:18px}
main[data-stage="1"] #game{grid-column:2;grid-row:3/5;align-self:center;max-height:100%;overflow:auto;background:#fffdf5f5;padding:14px;border-radius:18px}
main[data-stage="0"] .investigate{margin-top:4px}
main[data-stage="2"],main[data-stage="3"],main[data-stage="4"]{grid-template-rows:auto auto minmax(0,1fr);padding:10px 2%}
main[data-stage="2"] #garden,main[data-stage="3"] #garden,main[data-stage="4"] #garden{grid-column:1;grid-row:3;max-width:none}
main[data-stage="2"] #garden img,main[data-stage="3"] #garden img,main[data-stage="4"] #garden img{object-fit:contain}
main[data-stage="2"] #game,main[data-stage="3"] #game,main[data-stage="4"] #game{grid-column:2;grid-row:3;max-height:100%;overflow:auto}
@media(max-width:600px){main[data-stage="1"] #game{grid-column:1/-1;align-self:end;max-height:100%}main[data-stage="2"],main[data-stage="3"],main[data-stage="4"]{grid-template-rows:auto auto minmax(0,1fr) minmax(0,1.4fr)}main[data-stage="2"] #garden,main[data-stage="3"] #garden,main[data-stage="4"] #garden{grid-column:1/-1;grid-row:3}main[data-stage="2"] #game,main[data-stage="3"] #game,main[data-stage="4"] #game{grid-column:1/-1;grid-row:4;align-self:stretch}}

/* Anchor artwork to the actual main box, not its padded grid area. */
main[data-stage="0"] #garden,main[data-stage="1"] #garden{grid-area:auto;position:absolute;inset:0;width:100%;height:100%;margin:0;overflow:hidden}
main[data-stage="0"] #garden img,main[data-stage="1"] #garden img{position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;object-fit:cover;transform:scale(1.045)}
main[data-stage="0"] #garden small,main[data-stage="1"] #garden small{z-index:1}
main header,main .toolbar,main[data-stage="0"]>p{background:rgba(255,253,242,.82)}
main[data-stage="0"] #game{background:rgba(255,253,242,.24);padding:6px;gap:5px}
main[data-stage="0"] .clue{background:rgba(255,253,242,.82)}
main[data-stage="0"] .clue:hover{background:rgba(255,253,242,.96)}
main .actions button,main[data-stage="0"] .investigate{background:rgba(65,103,78,.88)}
main[data-stage="0"] .investigate:disabled{opacity:1;background:rgba(65,103,78,.72)}
main[data-stage="0"] .investigate{min-height:36px;margin-top:4px}
main[data-stage="0"] .clue-art{height:clamp(28px,6vh,65px)}
main[data-stage="1"] #game{background:rgba(255,253,245,.88)}

/* Full-page discovery layout; keep the speech bubble intact. */
main[data-stage="3"],main[data-stage="4"]{padding:0;gap:0;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:minmax(0,1fr)}
main[data-stage="3"] header,main[data-stage="4"] header{position:absolute;top:8px;left:50%;transform:translateX(-50%);width:max-content;max-width:96%;z-index:5}
main[data-stage="3"] .toolbar,main[data-stage="4"] .toolbar{position:absolute;top:clamp(40px,7vh,65px);left:2%;width:96%;z-index:5}
main[data-stage="3"] #garden,main[data-stage="4"] #garden{grid-area:1/1/2/2;position:relative;width:100%;height:100%;margin:0;overflow:hidden;background:#b9e6e5}
main[data-stage="3"] #garden img,main[data-stage="4"] #garden img{position:absolute;inset:0;width:100%;height:100%;max-height:none;object-fit:contain;border-radius:0;z-index:1}
main[data-stage="3"] #garden::before,main[data-stage="4"] #garden::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#9edfeb,#c9e9a9)}
main[data-stage="3"] #garden small,main[data-stage="4"] #garden small{position:absolute;bottom:12px;left:50%;transform:translateX(-50%);z-index:2;background:#fffdf2d9;padding:4px 12px;border-radius:10px}
main[data-stage="3"] #game,main[data-stage="4"] #game{grid-area:1/2/2/3;align-self:stretch;width:100%;height:100%;max-height:none;margin:0;border-radius:0;border:0;box-shadow:none;padding:clamp(100px,18vh,150px) 5% 5%;justify-content:center;background:linear-gradient(160deg,#e0f7ff,#f5fcdf 55%,#e5f4c8);overflow:auto}
main[data-stage="3"] .discovery-art{top:clamp(100px,18vh,150px);right:5%;height:18%;width:20%}
main[data-stage="3"] #discovery{height:clamp(80px,23vh,230px)}
@media(max-width:600px){main[data-stage="3"],main[data-stage="4"]{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) minmax(0,1fr)}main[data-stage="3"] #garden,main[data-stage="4"] #garden{grid-area:1/1/2/2;padding-top:80px}main[data-stage="3"] #garden img,main[data-stage="4"] #garden img{top:80px;height:calc(100% - 80px)}main[data-stage="3"] #game,main[data-stage="4"] #game{grid-area:2/1/3/2;padding:12px;justify-content:flex-start}main[data-stage="3"] .discovery-art{top:8px}main[data-stage="3"] #discovery{height:70px}}

main[data-stage="3"] #garden img,main[data-stage="4"] #garden img{object-fit:cover;object-position:center;top:0;height:100%;width:100%}
main[data-stage="3"] #garden,main[data-stage="4"] #garden{padding:0}

/* Classroom sharing: separate the detective tip from the learner's explanation. */
main[data-stage="4"] #game .science-note{background:#fff5d9;border:0;border-left:5px solid #d7ad59;border-radius:12px;padding:14px 16px;margin:clamp(14px,2.5vh,24px) 0;line-height:1.5;color:#68532e;flex-shrink:0}
main[data-stage="4"] #game .science-note::before{content:"Detective Tip";display:block;font-size:.85em;font-weight:800;letter-spacing:.03em;margin-bottom:6px;color:#89652b}
main[data-stage="4"] #game .science-note p{margin:6px 0 0}
main[data-stage="4"] #game .science-note + p{font-size:1.18em;font-weight:800!important;line-height:1.4;margin:8px 0 18px;color:#7951a3;text-align:center;flex-shrink:0}

main[data-stage="4"] #game .science-note{margin:clamp(20px,3vh,32px) 0;padding:12px 16px;background:#fff5d9;box-shadow:none}
main[data-stage="4"] #game .science-note + p{margin:18px 0 22px;transform-origin:center}
@media(prefers-reduced-motion:reduce){main[data-stage="4"] #game .science-note + p{animation:none}}

main[data-stage="4"] #game .feedback{background:#fffef5;border:2px solid #9bbd91;border-radius:18px;padding:clamp(14px,2.5vh,24px);margin:12px 0 0;box-shadow:0 4px 0 #c9dfb8;min-height:clamp(100px,19vh,170px);flex-shrink:0;text-align:left;overflow-wrap:anywhere}
main[data-stage="4"] #game .feedback>b{display:block;font-size:1.18em;color:#315d42;margin-bottom:10px;padding-bottom:8px;border-bottom:1px dashed #a8c69b}
main[data-stage="4"] #student-answer{font-size:1.12em;line-height:1.55;margin:0;color:#294d39;white-space:pre-wrap}
main[data-stage="4"] #game .science-note + p{color:#287345!important;animation:shareDiscoveryBreath 1.6s ease-in-out 1; text-shadow:none}
@keyframes shareDiscoveryBreath{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
@media(prefers-reduced-motion:reduce){main[data-stage="4"] #game .science-note + p{animation:none}}

#mission-popup{width:min(680px,88vw);max-height:85vh;overflow:auto;border:4px solid #b9a8df;border-radius:26px;background:#fffdf2;color:#315d42;padding:28px;text-align:center;box-shadow:0 12px 40px #294d3940}#mission-popup::backdrop{background:#244b4260}#mission-popup h2{background:#e8ddf5;border-radius:20px;padding:14px;margin:0 0 18px}#mission-popup .mission-summary{font-size:1.15em;line-height:1.55;margin:18px 0}#mission-popup button{margin:8px;padding:10px 24px}#mission-popup .mission-turn{font-weight:800;color:#287345;margin-top:16px}

main[data-stage="4"] #mission-turn-guide{position:absolute;right:1%;bottom:1%;z-index:8;pointer-events:none}main[data-stage="4"] #game:has(#mission-turn-guide){padding-bottom:clamp(65px,12vh,110px)}

/* Step 2: title, instruction, progress, then full-bleed garden. */
main[data-stage="0"]{grid-template-rows:auto auto auto minmax(0,1fr) auto;row-gap:clamp(5px,0.8vh,9px)}
main[data-stage="0"] header{grid-row:1;grid-column:1/-1;justify-self:center}
main[data-stage="0"] header p{font-size:clamp(24px,3.8vh,36px)!important;font-weight:800!important}
main[data-stage="0"]>p{grid-row:2;grid-column:1/-1;align-self:center;justify-self:center;margin:0;max-width:96%;box-sizing:border-box;font-size:clamp(14px,2vh,19px)!important;font-weight:400!important;line-height:1.25;text-align:center;padding:3px 12px;z-index:2}
main[data-stage="0"]>p *{font-weight:400!important;font-size:inherit!important}
main[data-stage="0"] .toolbar{grid-row:3;grid-column:1/-1;margin:0}
main[data-stage="0"] #game{grid-row:5}
main[data-stage="0"] #garden small,main[data-stage="1"] #garden small{display:none}
 </style>`)
 .replace('onclick="stage=2;render()">Finish Mission','onclick="showMissionPopup()">Finish Mission')
 .replace('</script>', `</script>${bridge}`+"<script>\nfunction showMissionPopup(){\n let popup=document.getElementById('mission-popup');\n if(!popup){popup=document.createElement('dialog');popup.id='mission-popup';popup.innerHTML='<h2>Great work, Butterfly Detective!</h2><p class=\"mission-summary\">AI can leave out important information. We can use science knowledge to check what is missing!</p><button type=\"button\" id=\"mission-replay\">Play again</button><button type=\"button\" id=\"mission-continue\">Continue →</button>';document.body.append(popup);popup.querySelector('#mission-replay').onclick=()=>{popup.close();resetGame()};popup.querySelector('#mission-continue').onclick=()=>{popup.close();const game=document.getElementById('game');if(!document.getElementById('mission-turn-guide')){const guide=document.createElement('div');guide.id='mission-turn-guide';guide.className='turn-prompt';guide.setAttribute('role','status');guide.innerHTML='Turn the page to start the next task! <span aria-hidden=\"true\">↘</span>';game.append(guide)}parent.postMessage('butterfly-step2-step3-complete','*');};}\n if(popup.open)return;\n popup.showModal();\n\n}\n</script>");

export default function Step2Game({onComplete,isActive}) {
 const frame=useRef(null);
 useEffect(()=>{if(isActive)frame.current?.contentWindow?.postMessage('spread9-show-intro','*');},[isActive]);
 useEffect(()=>{
  const receive=e=>{

   if(e.source===frame.current?.contentWindow && e.data==='butterfly-step2-step3-complete') onComplete?.('chapter2');
  };
  window.addEventListener('message',receive);
  return ()=>window.removeEventListener('message',receive);
 },[onComplete]);
 return <iframe onLoad={()=>{if(isActive)frame.current?.contentWindow?.postMessage('spread9-show-intro','*')}} ref={frame} className="chapter2-detective-frame" title="Butterfly Detective — Find the Missing Clues and Explain Your Discovery" sandbox="allow-scripts" srcDoc={embedded}/>;
}
