import React, {useMemo, useState} from 'react';
import Book from './components/Book.jsx';
import Step2Game from './chapters/chapter2/Step2Game.jsx';
import {chapter1Pages} from './chapters/chapter1/pages.jsx';
import {chapter2Pages,chapter2ClosingPage} from './chapters/chapter2/pages.jsx';
import {chapter3Pages} from './chapters/chapter3/pages.jsx';

const cover={id:'cover',theme:'cover',kind:'cover',chapterLabel:'THE LITTLE GARDEN LIBRARY',title:'Lily and the Mystery of the Missing Butterflies',subtitle:'An interactive adventure about curiosity, gardens & AI',illustration:'🦋'};
const chapters=[
 {id:'chapter1',number:'01',name:'The Butterfly Detective',short:'Learning from examples',pages:chapter1Pages,bridge:'Lily and Pip wrote down what they noticed. One picture was never enough to tell the whole story. They would need more clues from the real garden.',next:'Then Lily noticed something else: fewer flowers were blooming this year.',emoji:'🦋'},
 {id:'chapter2',number:'02',name:'Teaching Pip to Learn',short:'Learning from feedback',pages:chapter2Pages,bridge:'Pip tried again, using Lily’s feedback to choose ways to help the flowers. Slowly, the garden began to change. But Pip kept recommending the same plant.',next:'“What about all the other flowers?” Lily wondered.',emoji:'🌱'},
 {id:'chapter3',number:'03',name:'A Garden for Everyone',short:'Checking for bias and fairness',pages:chapter3Pages,bridge:'Lily and Pip looked again at the whole garden. They checked their examples, tested helpful actions, and made room for different flowers. The garden was ready for butterflies to visit!',next:'Together, they shared their discoveries at the school science fair.',emoji:'🌼'}
];
function makeSpreads(){
 const result=[cover];
 chapters.forEach(ch=>{
  // Four spreads per chapter for this demo. Existing chapter components are unchanged.
  ch.pages.forEach((page,index)=>result.push({...page,kind:page.id.endsWith('-game')?'game':'story',chapterId:ch.id,chapterNumber:ch.number,chapterName:ch.name,chapterShort:ch.short,isChapterOpening:index===0,spreadKey:page.id}));
  if(ch.id==='chapter2') { result.push({id:'ch2-step2-game',kind:'game',theme:'mint chapter-two',chapterId:ch.id,chapterLabel:ch.pages[0].chapterLabel,chapterNumber:ch.number,chapterName:ch.name,title:'Butterfly Detective',subtitle:'Find the Missing Clues!',Content:Step2Game});
   result.push({...chapter2ClosingPage,kind:'story',chapterId:ch.id,chapterNumber:ch.number,chapterName:ch.name,chapterShort:ch.short,spreadKey:chapter2ClosingPage.id});
  }
  else if(ch.id!=='chapter3') result.push({id:`${ch.id}-bridge`,kind:'bridge',theme:'garden',chapterId:ch.id,chapterLabel:ch.pages[0].chapterLabel,chapterNumber:ch.number,chapterName:ch.name,title:'One clue leads to another',subtitle:ch.next,illustration:ch.emoji,bridge:ch.bridge});
 });
 return result;
}
export default function App(){
 const spreads=useMemo(makeSpreads,[]);
 const [completedGames,setCompletedGames]=useState([]);
 const onComplete=id=>setCompletedGames(prev=>prev.includes(id)?prev:[...prev,id]);
 const [opened,setOpened]=useState(false),[opening,setOpening]=useState(false),[coverMissing,setCoverMissing]=useState(false);
 const openBook=()=>{
  if(opening||opened)return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setOpened(true);return;}
  setOpening(true);
 };
 return <div className="site">
   <style>{".front-cover-stage{min-height:calc(100svh - 50px);display:grid;place-items:center;perspective:1500px;overflow:hidden;padding:12px 18px 22px}.front-cover-button{display:block;position:relative;width:min(82vw,calc((100svh - 86px)*.6667),490px);aspect-ratio:2/3;padding:0;border:0;border-radius:5px 13px 13px 5px;background:#cfeadf;box-shadow:7px 5px 0 #fff8e6,12px 8px 0 #bd9875,0 18px 38px #384e3d40;transform-origin:left center;transition:transform .25s ease;isolation:isolate;cursor:pointer}.front-cover-button:not(:disabled):hover{transform:translateY(-3px)}.front-cover-button img{display:block;width:100%;height:100%;object-fit:contain;border-radius:inherit}.front-cover-button:after{content:'';position:absolute;inset:0 auto 0 0;width:4%;background:linear-gradient(90deg,#304c4426,transparent);border-radius:5px 0 0 5px;pointer-events:none}.front-cover-fallback{display:flex;height:100%;flex-direction:column;align-items:center;justify-content:space-around;padding:7%;color:#245c53;background:linear-gradient(#d4f0fa,#d9efb7);border-radius:inherit}.front-cover-fallback strong{font-size:clamp(19px,4vw,38px);line-height:1.15}.front-cover-fallback .front-cover-cast{display:flex;width:100%;height:42%;align-items:end;justify-content:center}.front-cover-fallback .front-cover-cast img{width:48%;height:100%;object-fit:contain}.front-cover-opening{animation:open-front-cover .72s ease-in-out forwards;pointer-events:none}@keyframes open-front-cover{0%{transform:rotateY(0)}75%{opacity:1}100%{transform:rotateY(-105deg) translateX(-8%);opacity:0}}"}</style>
   <main className="reader-stage">
     {!opened ? <div className="front-cover-stage"><button type="button" className={'front-cover-button'+(opening?' front-cover-opening':'')} aria-label="Open Lily and the Mystery of the Missing Butterflies" disabled={opening} onClick={openBook} onAnimationEnd={()=>{if(opening)setOpened(true)}}>{coverMissing?<div className="front-cover-fallback"><strong>{cover.title}</strong><div className="front-cover-cast"><img src="/game-assets/lily_game_transparent.png" alt="Lily"/><img src="/game-assets/pip_game_transparent.png" alt="Pip"/></div><span>An Interactive Storybook About AI</span></div>:<img src="/book-cover.webp" alt="Lily and the Mystery of the Missing Butterflies — An Interactive Storybook About AI" onError={()=>setCoverMissing(true)}/>}</button></div>:<Book spreads={spreads} completedGames={completedGames} onComplete={onComplete}/>}
   </main>
 </div>;
}