import React,{useCallback,useEffect,useRef,useState} from 'react';
import './HingedCover.css';
import spreadOneImage from '../chapters/chapter1/6e1b0e52-d352-4e33-bfd2-279f5e3fcf36.png';

const TURN_MS=780;
function isInteractive(el){return !!el?.closest?.('button,a,input,textarea,select,[role="button"],.mini-game,.interactive-scene,.narrate-control');}
function StoryContent({item,onComplete}){
 const Content=item.Content;
 return <>
   {item.isChapterOpening&&<span className="chapter-kicker">CHAPTER {item.chapterNumber} · {item.chapterShort}</span>}
   <h2>{item.title}</h2>
   {item.subtitle&&<p className="story-subtitle">{item.subtitle}</p>}
   {item.kind==='bridge'?<p>{item.bridge}</p>:Content?<Content onComplete={onComplete}/>:null}
 </>;
}
function PageArt({item,position}){
 return <div className={`artwork artwork-${item.theme||'garden'}`} aria-hidden="true">
   <div className="art-sun"/><div className="art-hill art-hill-back"/><div className="art-hill art-hill-front"/>
   <span className="leaf leaf-one"/><span className="leaf leaf-two"/><span className="leaf leaf-three"/>
   <span className="art-bloom bloom-one">✿</span><span className="art-bloom bloom-two">✿</span><span className="art-bloom bloom-three">✿</span>
   <div className="art-characters"><span className="art-lily">👧🏽</span><span className="art-pip">🤖</span></div>
   <span className="art-butterfly">{item.illustration||'🦋'}</span>
   {position==='left'&&<span className="floating-sparkle">✦</span>}
 </div>;
}
function OnePage({item,side,onComplete,isMobile,activeSide}){
 const isCover=item.kind==='cover',isEnding=item.kind==='ending',isGame=item.kind==='game';
 const artOnRight=item.id==='ch2-concept'||item.id==='ch3-concept';
 return <section className={`book-page book-page-${side} theme-${item.theme||'garden'} ${isMobile&&activeSide!==side?'mobile-page-off':''}`} aria-label={`${item.title} — ${side} page`}>
   <div className="page-inner">
    <div className="page-cap">{isCover?'ONCE UPON A GARDEN':isEnding?'THE LITTLE GARDEN LIBRARY':item.chapterLabel||'LILY & PIP'} <span>✳</span></div>
    {isCover? (side==='left'?<PageArt item={item} position={side}/>:<div className="cover-title story-copy"><div className="cover-ornament">❋  ✦  ❋</div><h1>{item.title}</h1><p>{item.subtitle}</p><p className="cover-blurb">A quiet garden. A curious robot. One big question: <em>Where did the butterflies go?</em></p></div>) : isEnding ? (side==='left'?<PageArt item={item} position={side}/>:<div className="ending-copy story-copy"><div className="award-mark">🏅</div><h2>You Did It!</h2><p>Lily and Pip found a better way to help their garden: learn from examples, listen to feedback, and check what might be missing.</p><p>Look! The butterflies are visiting again!</p><div className="celebrate-symbols">🦋 ✨ 🌸 ✨ 🦋</div></div>) :isGame ? <div className={`game-ambient ambient-${side}`}><PageArt item={item} position={side}/>{side==='left'&&<p className="game-ambient-copy">Explore the garden with Pip!<br/>Touch a clue to see what happens.</p>}</div> : (side==='left') !== artOnRight ? <PageArt item={item} position={side}/> : <div className="story-copy"><StoryContent item={item} onComplete={onComplete}/></div>}
    <div className="page-bottom"><span>THE BUTTERFLY MYSTERY</span><span>✿</span></div>
   </div>
 </section>;
}
function Spread({item,onComplete,onTurnNext,isMobile,activeSide,isActive}){
 const isGame=item.kind==='game'; const Content=item.Content;
 if(item.id==='cover'){
   return <div className="spread theme-cover" data-spread-id={item.id} style={{position:'absolute',inset:0,width:isMobile?'200%':'100%',height:'100%',transform:isMobile&&activeSide==='right'?'translateX(-50%)':'none',overflow:'hidden'}}>
     <img src={spreadOneImage} alt="Lily and the Mystery of the Missing Butterflies — opening story illustration" draggable="false" style={{display:'block',width:'100%',height:'100%',objectFit:'fill',position:'absolute',inset:0}}/>
     <div className="center-gutter" aria-hidden="true"/>
   </div>;
 }
 if(item.id==='ch3-intro'||item.id==='ch3-reflection'){
   const isIntro=item.id==='ch3-intro';
   const spreadClass=isIntro?'ch3-intro-spread':'ch3-ending-spread';
   const mobileClass=isIntro?'ch3-intro-show-right':'ch3-ending-show-right';
   return <div className={`spread ${spreadClass} ${isMobile&&activeSide==='right'?mobileClass:''}`} data-spread-id={item.id}>
     <Content onTurnNext={onTurnNext} onNextPage={onTurnNext}/>
     <div className="center-gutter" aria-hidden="true"/>
   </div>;
 }
 return <div className={`spread theme-${item.theme||'garden'} ${isGame?'spread-is-game':''}`} data-spread-id={item.id}>
   <OnePage item={item} side="left" onComplete={onComplete} isMobile={isMobile} activeSide={activeSide}/>
   <OnePage item={item} side="right" onComplete={onComplete} isMobile={isMobile} activeSide={activeSide}/>
   {isGame&&<div className="spread-game-overlay">
     <div className="game-story-heading"><span>LET'S EXPLORE WITH PIP</span><h2>{item.title}</h2><p>{item.subtitle}</p></div>
     <div className="game-area"><Content onComplete={onComplete} onTurnNext={onTurnNext} {...(item.id==='ch2-step2-game'?{isActive}: {})}/></div>
     <div className="pip-reaction" aria-label="Pip is here to help">🤖 <span>Pip says: “Try it! Each clue teaches us something.”</span></div>
   </div>}
   <div className="center-gutter" aria-hidden="true"/>
 </div>;
}
export default function Book({spreads,onComplete}){
 const [index,setIndex]=useState(0),[side,setSide]=useState('left'),[isMobile,setIsMobile]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(max-width: 680px)').matches);
 const [turn,setTurn]=useState(null),[speaking,setSpeaking]=useState(false);
 const [coverState,setCoverState]=useState('closed');
 const coverRef=useRef('closed'),coverTimer=useRef(null),coverButton=useRef(null);
 const changeCover=useCallback((open)=>{
  if(coverRef.current!==(open?'closed':'open'))return;
  const finish=()=>{coverRef.current=open?'open':'closed';setCoverState(coverRef.current);};
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return;}
  coverRef.current=open?'opening':'closing';setCoverState(coverRef.current);
  clearTimeout(coverTimer.current);coverTimer.current=setTimeout(finish,1200);
 },[]);
 useEffect(()=>()=>clearTimeout(coverTimer.current),[]);
 const [jumpValue,setJumpValue]=useState('');
 const jumpInput=useRef(null);
 const busy=useRef(false),pointer=useRef(null),timer=useRef(null),indexRef=useRef(index),sideRef=useRef(side),mobileRef=useRef(isMobile);
 indexRef.current=index;sideRef.current=side;mobileRef.current=isMobile;
 useEffect(()=>{
  const media=window.matchMedia('(max-width: 680px)');const update=()=>setIsMobile(media.matches);update();media.addEventListener?.('change',update);
  return ()=>media.removeEventListener?.('change',update);
 },[]);
 const stopSpeech=useCallback(()=>{if('speechSynthesis' in window){window.speechSynthesis.cancel()}setSpeaking(false);},[]);
 useEffect(()=>()=>{clearTimeout(timer.current);if('speechSynthesis' in window)window.speechSynthesis.cancel();},[]);
 const go=useCallback((delta,skipMobileSide=false)=>{
   if(coverRef.current!=='open'){if(delta>0&&coverRef.current==='closed')changeCover(true);return;}
   if(busy.current)return;
   const oldIndex=indexRef.current,oldSide=sideRef.current,mobile=mobileRef.current;
   let nextIndex=oldIndex,nextSide=oldSide;
   if(mobile){if(skipMobileSide&&delta>0){nextSide='left';nextIndex++;}else if(delta>0){if(oldSide==='left')nextSide='right';else {nextSide='left';nextIndex++;}}else{if(oldSide==='right')nextSide='left';else{nextSide='right';nextIndex--;}}}
   else nextIndex+=delta;
   if(nextIndex<0){stopSpeech();changeCover(false);return;}
   if(nextIndex>=spreads.length)return;
   stopSpeech();busy.current=true;
   const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
   setTurn({delta,from:oldIndex,to:nextIndex});
   timer.current=window.setTimeout(()=>{indexRef.current=nextIndex;sideRef.current=nextSide;setIndex(nextIndex);setSide(nextSide);setTurn(null);busy.current=false;},reduced?90:TURN_MS);
 },[spreads.length,stopSpeech,changeCover]);
 const jumpToSpread=e=>{
  e.preventDefault();
  const target=Number(jumpValue);
  if(!Number.isInteger(target)||target<1||target>spreads.length)return;
  clearTimeout(timer.current);busy.current=false;stopSpeech();setTurn(null);
  indexRef.current=target-1;sideRef.current='left';setIndex(target-1);setSide('left');setJumpValue('');jumpInput.current?.blur();
 };
 useEffect(()=>{
  const onKey=e=>{if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||isInteractive(e.target)||['INPUT','TEXTAREA','SELECT'].includes(e.target?.tagName))return;if(e.key.toLowerCase()==='g'&&!e.shiftKey&&!e.target?.isContentEditable){e.preventDefault();jumpInput.current?.focus();jumpInput.current?.select();return;}if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(-1)}};
  document.addEventListener('keydown',onKey);return()=>document.removeEventListener('keydown',onKey);
 },[go]);
 const narration=()=>{
  if(!('speechSynthesis'in window))return;
  if(speaking){stopSpeech();return;}
  const spreadSelector=`.spread-holder[data-position="${index}"]`;
  const pageSelector=mobileRef.current
    ? (sideRef.current==='left'?' .ch3-opening-left':' .ch3-opening-right')
    : ' .ch3-opening';
  const endingSelector=mobileRef.current
    ? (sideRef.current==='left'?' .ch3-ending-readable-left':' .ch3-ending-readable-right')
    : ' .ch3-ending-readable';
  const visible=document.querySelector(spreadSelector+' .story-copy')
    ||document.querySelector(spreadSelector+pageSelector)
    ||document.querySelector(spreadSelector+endingSelector);
  const text=visible?.innerText?.trim()||spreads[index].title;
  stopSpeech();const utterance=new SpeechSynthesisUtterance(text);utterance.lang='en-US';utterance.rate=.88;utterance.onend=()=>setSpeaking(false);utterance.onerror=()=>setSpeaking(false);window.speechSynthesis.speak(utterance);setSpeaking(true);
 };
 const pointerDown=e=>{pointer.current=isInteractive(e.target)?null:{x:e.clientX,y:e.clientY,time:Date.now()}};
 const pointerUp=e=>{const p=pointer.current;pointer.current=null;if(!p||isInteractive(e.target))return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.4&&Date.now()-p.time<1100)go(dx<0?1:-1)};
 const active=spreads[index]; const maxPosition=isMobile?spreads.length*2:spreads.length;const position=isMobile?index*2+(side==='right'?1:0):index;
 return <section className={`storybook-reader hinged-reader cover-${coverState}`} aria-label="Lily and Pip interactive storybook">
  <div className="hinged-stage"><div className="hinged-assembly"><div className="book-object"><div className="book-viewport" inert={coverState!=='open'?'':undefined} onPointerDown={pointerDown} onPointerUp={pointerUp}>
   {spreads.map((item,i)=><div key={item.id} className={`spread-holder ${i===index?'visible-spread':''}`} data-position={i} aria-hidden={i!==index} style={{display:i===index?'block':'none'}}>
      <Spread item={item} onComplete={onComplete} onTurnNext={()=>go(1,true)} isMobile={isMobile} activeSide={side} isActive={i===index}/>
    </div>)}
   {turn&&<div className={`paper-turn ${turn.delta>0?'turn-next':'turn-previous'}`} aria-hidden="true"><div className="paper-turn-front"/><div className="paper-turn-back"/></div>}
   <button type="button" className="book-corner book-corner-prev" aria-label="Turn to previous page" onClick={()=>go(-1)} disabled={coverState!=='open'||!!turn}><span>↶</span></button>
   <button type="button" className="book-corner book-corner-next" aria-label="Turn to next page" onClick={()=>go(1)} disabled={position>=maxPosition-1||!!turn}><span>↷</span></button>
   </div></div>
   <button ref={coverButton} type="button" className="hinged-cover" aria-label="Open Lily and the Mystery of the Missing Butterflies" tabIndex={coverState==='closed'?0:-1} onClick={()=>changeCover(true)}><span className="hinged-front"><img src="/book-cover.webp" alt="Lily and the Mystery of the Missing Butterflies"/></span><span className="hinged-back" aria-hidden="true"/></button>
  </div></div>
  <div className="reader-bottom"><span>{active.kind==='cover'?'THE STORY BEGINS':active.kind==='ending'?'THE END':active.chapterLabel}</span><span>{isMobile?'PAGE':'SPREAD'} {position+1} / {maxPosition}</span></div>
  <form className="spread-jump" onSubmit={jumpToSpread}>
   <label htmlFor="spread-jump-number">Jump to Spread</label>
   <input id="spread-jump-number" ref={jumpInput} type="number" min={1} max={spreads.length} step={1} required value={jumpValue} placeholder={String(index+1)} onChange={e=>setJumpValue(e.target.value)} aria-keyshortcuts="G" />
   <button type="submit">Go</button><span className="spread-jump-range">1–{spreads.length} · Press G</span>
  </form>
 </section>;
}