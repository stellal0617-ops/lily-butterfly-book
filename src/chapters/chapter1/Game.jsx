import React,{useState} from 'react';
import './train-pip.css';
const ROOT='/game-assets/train_pip_assets_flat_upload/';
const insects=[
{id:'orange',name:'Orange butterfly',file:'orange_butterfly.png',truth:'butterfly',f:[.82,.35,.82]},
{id:'blue',name:'Blue butterfly',file:'blue_butterfly.png',truth:'butterfly',f:[.15,.45,.84]},
{id:'white',name:'White butterfly',file:'white_butterfly.png',truth:'butterfly',f:[.12,.16,.79]},
{id:'brown',name:'Brown moth',file:'brown_moth.png',truth:'not',f:[.55,.52,.18]},
{id:'yellowMoth',name:'Yellow moth',file:'yellow_moth.png',truth:'not',f:[.92,.8,.25]},
{id:'yellowButterfly',name:'Yellow butterfly',file:'yellow_butterfly.png',truth:'butterfly',f:[.92,.8,.83]}
];
const find=id=>insects.find(x=>x.id===id);
const classify=(examples,x)=>examples.map(e=>({label:e.label,dist:e.f.reduce((s,n,i)=>s+(n-x.f[i])**2,0)})).sort((a,b)=>a.dist-b.dist)[0]?.label||'butterfly';
const known=['orange','blue','white'],more=['brown','yellowMoth'],tests=['yellowMoth','yellowButterfly'];
const initialExamples=known.map(id=>({f:find(id).f,label:'butterfly'}));
function Image({file,className='',alt=''}){return <img src={ROOT+file} className={className} alt={alt} draggable="false"/>}
function Character({name,fallback}){return <img className={'tp-'+name} src={'/game-assets/'+name+'_game_transparent.png'} alt={name==='lily'?'Lily, the young explorer':'Pip, the friendly AI robot'} draggable="false" loading="eager" onError={e=>{if(!e.currentTarget.dataset.fallback){e.currentTarget.dataset.fallback='1';e.currentTarget.src=ROOT+fallback}}}/>}
function Bug({item}){return <div className="tp-bug"><Image file={item.file} alt={item.name}/></div>}
export default function Game({onComplete,onNextPage}){
const [stage,setStage]=useState('explore'),[pos,setPos]=useState(0),[examples,setExamples]=useState(initialExamples),[results,setResults]=useState([]),[feedback,setFeedback]=useState(''),[stars,setStars]=useState(0);
const learning=stage==='add',first=stage==='test'||stage==='results',last=stage==='retest'||stage==='done',resultsPage=stage==='results'||stage==='done';
const items=more,bug=learning?find(items[pos]):null;
const label=value=>{if(value!==bug.truth){setFeedback('Not quite! Look at the insect and try again.');return;}const next=[...examples,{f:bug.f,label:value}];setExamples(next);setFeedback('Great! Pip learned from your example.');if(pos+1===items.length){setPos(0);setStage('retest');setFeedback('')}else setPos(pos+1)};
const test=()=>{const next=tests.map(id=>{const x=find(id);return {...x,prediction:classify(examples,x)}});setResults(next);if(stage==='test'){setStage('results');setStars(1)}else{setStage('done');setStars(3);if(next.every(x=>x.prediction===x.truth))onComplete?.('chapter1')}};
const reset=()=>{setStage('explore');setPos(0);setExamples(initialExamples);setResults([]);setFeedback('');setStars(0)};
const prompt=stage==='explore'?'Pip already knows butterflies! Let’s see what happens with new insects.':stage==='test'?'Let’s see what Pip learned!':stage==='results'?'Oops! Pip needs pictures of moths too.':stage==='add'?'Let’s add moth pictures to help Pip!':stage==='retest'?'Let’s test Pip again!':'Hooray! Pip can tell them apart!';
return <section className="tp-game" aria-label="Train Pip butterfly recognition game">
<div className="tp-scene">
<Image file="garden_background_reference.jpg" className="tp-bg"/>
<div className="tp-title">Train Pip! <span>🦋</span></div>
<div className="tp-speech">{prompt}</div>
<div className="tp-cast" aria-label="Lily and Pip"><Character name="lily" fallback="lily_kneeling.png"/><Character name="pip" fallback="pip_pointing.png"/></div>
<div className="tp-learning">AI learns from examples. Different pictures help Pip make better predictions!</div>
</div>
<div className="tp-work">
<div className="tp-steps" aria-label="Game progress"><span className={stage==='explore'?'active':''}>1. Meet Pip</span><span className={first?'active':''}>2. Try New Bugs</span><span className={stage==='add'?'active':''}>3. Teach Moths</span><span className={last?'active':''}>4. Try Again</span></div>
<h3>{stage==='explore'?'Pip already knows these butterflies!':learning?'Butterfly or moth?':resultsPage?'What did Pip predict?':'Can Pip tell them apart?'}</h3>
<div className="tp-board">{stage==='explore'?<div className="tp-tests">{known.map(id=><div className="tp-test" key={id}><Bug item={find(id)}/><span>✓ Pip knows: Butterfly</span></div>)}</div>:learning?<><div className="tp-feature"><Bug item={bug}/></div><div className="tp-buttons"><button type="button" className="tp-yes" onClick={()=>label('butterfly')}>🦋 Butterfly</button><button type="button" className="tp-no" onClick={()=>label('not')}>✕ Moth</button></div></>:<div className="tp-tests">{tests.map(id=>{const x=find(id),r=results.find(v=>v.id===id);return <div className="tp-test" key={id}><Bug item={x}/><span className={r?(r.prediction===r.truth?'correct':'incorrect'):''}>{r?(r.prediction===r.truth?'✓ ':'✕ ')+'Pip: '+(r.prediction==='butterfly'?'Butterfly':'Moth'):'New picture'}</span></div>})}</div>}</div>
<div className="tp-bottom">{stage==='explore'?<button onClick={()=>{setStage('test');setFeedback('')}}>▶ Try new insects</button>:learning?<span>Picture {pos+1} of {items.length} · {examples.length} examples collected</span>:stage==='test'||stage==='retest'?<button onClick={test}>▶ Test Pip!</button>:stage==='results'?<button onClick={()=>{setStage('add');setResults([]);setFeedback('')}}>＋ Add moth pictures</button>:<button onClick={()=>onNextPage?.()}>Next page →</button>}</div>
<div className="tp-feedback" role="status" aria-live="polite">{resultsPage?(stage==='results'?'Pip made a mistake. More varied examples can help!':'Great work! Pip learned to recognize moths and butterflies.'):feedback||(stage==='explore'?'Pip learned from butterfly pictures before the game. Now let’s test its predictions!':learning?'Choose Butterfly or Moth to add new training examples.':'Test Pip on two new insects!')}</div>
<div className="tp-stars" aria-label={stars+' of 3 stars earned'}>{[0,1,2].map(i=><span key={i} className={i<stars?'earned':''}>★</span>)}</div>
</div></section>
}