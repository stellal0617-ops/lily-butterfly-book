import React, {useMemo, useState} from 'react';

// Real, supervised k-nearest-neighbors (k=1) on hand-authored visual features.
// Features are simplified color/wing-shape measurements, not raw photo pixels.
// Children choose labels; those labeled examples ARE the model's training data.
const PICTURES = [
 {id:'orange1',name:'Orange butterfly',emoji:'🦋',shade:'#ffad35',truth:'butterfly',features:[0.65,1.00,0.92]},
 {id:'orange2',name:'Golden butterfly',emoji:'🦋',shade:'#f8bb51',truth:'butterfly',features:[0.72,0.92,0.88]},
 {id:'brown1',name:'Brown moth',emoji:'🦋',shade:'#b58b72',truth:'not',features:[0.45,0.10,0.22]},
 {id:'brown2',name:'Small moth',emoji:'🦋',shade:'#a88770',truth:'not',features:[0.48,0.15,0.27]},
 {id:'white',name:'White butterfly',emoji:'🦋',shade:'#f7f7f1',truth:'butterfly',features:[0.95,0.00,0.85]},
 {id:'blue',name:'Blue butterfly',emoji:'🦋',shade:'#6bafff',truth:'butterfly',features:[0.62,0.00,0.92]},
 {id:'yellow',name:'Yellow butterfly',emoji:'🦋',shade:'#f9e86a',truth:'butterfly',features:[0.92,0.42,0.90]},
 {id:'paleMoth',name:'Pale moth',emoji:'🦋',shade:'#e2d9c6',truth:'not',features:[0.88,0.05,0.22]}
];
const FIRST=['orange1','orange2','brown1','brown2'];
const EXTRA=['white','blue','yellow','paleMoth'];
const TEST=['white','blue','paleMoth'];
const distance=(a,b)=>Math.sqrt(a.reduce((s,n,i)=>s+(n-b[i])**2,0));
function predict(training,item){
 if(!training.length)return null;
 const closest=training.map(x=>({label:x.label,d:distance(PICTURES.find(p=>p.id===x.id).features,item.features)})).sort((a,b)=>a.d-b.d)[0];
 return closest.label;
}
const style={
 shell:{width:'100%',fontFamily:'Arial,sans-serif',color:'#172d29',background:'linear-gradient(130deg,#b7f0ef,#ecf8cf)',borderRadius:18,padding:'clamp(8px,1.2vw,17px)',boxShadow:'inset 0 0 0 3px #ffffffb0'},
 title:{margin:'0 0 5px',fontSize:'clamp(18px,2vw,27px)'},
 text:{margin:'6px 0',fontSize:'clamp(11px,1.05vw,15px)',lineHeight:1.4},
 grid:{display:'grid',gridTemplateColumns:'repeat(4,minmax(0,1fr))',gap:6,margin:'10px 0'},
 tile:{background:'#fffdf7',border:'2px solid #b7d6c6',borderRadius:10,padding:5,minWidth:0,textAlign:'center'},
 btn:{border:'2px solid #cf9b20',borderRadius:22,background:'#ffe36b',padding:'8px 13px',fontWeight:800,fontSize:'clamp(11px,1vw,14px)',color:'#1c3028'},
 label:{fontSize:'clamp(9px,.85vw,12px)',fontWeight:700},
 pill:{display:'inline-block',padding:'4px 7px',borderRadius:9,background:'#fff',fontSize:11}
};
function Insect({item}){return <div aria-hidden="true" style={{borderRadius:8,background:item.shade,fontSize:'clamp(21px,3vw,38px)',padding:4,textShadow:'0 1px 2px #3335'}}>{item.emoji}</div>}
export default function Game({onComplete}){
 const [phase,setPhase]=useState('label');
 const [labels,setLabels]=useState({});
 const [training,setTraining]=useState([]);
 const [round,setRound]=useState(0);
 const [results,setResults]=useState([]);
 const [feedback,setFeedback]=useState('');
 const currentIds=phase==='label'?FIRST:EXTRA;
 const setLabel=(id,label)=>{setLabels(old=>({...old,[id]:label}));setFeedback('');};
 const learn=()=>{
   if(currentIds.some(id=>!labels[id])){setFeedback('Label every picture first!');return;}
   const batch=currentIds.map(id=>({id,label:labels[id]}));
   const next=phase==='label'?batch:[...training,...batch];
   if(!next.some(x=>x.label==='butterfly')||!next.some(x=>x.label==='not')){setFeedback('Pip needs examples of both groups.');return;}
   setTraining(next);setResults([]);setRound(phase==='label'?1:2);setPhase('test');setFeedback('Pip learned from your labeled examples. Now test its predictions!');
 };
 const test=()=>{
   const next=TEST.map(id=>{const item=PICTURES.find(x=>x.id===id);return {...item,prediction:predict(training,item)};});
   setResults(next);setPhase('results');
   setFeedback(next.every(x=>x.prediction===x.truth)?'Pip recognized all three test insects!':'Pip made a mistake. Can you improve its training examples?');
   if(round===2)onComplete?.('chapter1');
 };
 const restart=()=>{setPhase('label');setLabels({});setTraining([]);setRound(0);setResults([]);setFeedback('');};
 const score=useMemo(()=>results.filter(x=>x.prediction===x.truth).length,[results]);
 return <section className="mini-game train-pip-game" style={style.shell} aria-label="Train Pip: real machine learning game">
   <div className="game-label">INTERACTIVE MACHINE LEARNING · 1-NEAREST-NEIGHBOR</div>
   <h3 style={style.title}>🌿 {phase==='label'?'Train Pip!':phase==='add'?'Add More Pictures!':phase==='test'?'Test Pip!':'Pip’s Predictions'}</h3>
   <p style={style.text}>{phase==='label'?'Choose a label for each training picture.':phase==='add'?'Give Pip new examples of different butterflies and moths.':phase==='test'?'Pip has learned from your examples. What will it predict?':'Compare Pip’s predictions with the correct labels.'}</p>
   {(phase==='label'||phase==='add')&&<>
     <div style={style.grid}>{currentIds.map(id=>{const item=PICTURES.find(x=>x.id===id);return <div key={id} style={style.tile}><Insect item={item}/><div style={style.label}>{item.name}</div><div style={{display:'flex',flexDirection:'column',gap:3,marginTop:5}}>{[['butterfly','Butterfly'],['not','Not Butterfly']].map(([value,label])=><button key={value} type="button" aria-pressed={labels[id]===value} onClick={()=>setLabel(id,value)} style={{...style.btn,padding:'4px 2px',borderColor:labels[id]===value?'#1474b9':'#d5dbce',background:labels[id]===value?'#bce7ff':'white',fontSize:'clamp(9px,.75vw,11px)'}}>{label}</button>)}</div></div>})}</div>
     <button type="button" style={style.btn} onClick={learn}>▶ {phase==='label'?'Train Pip!':'Retrain Pip!'}</button>
   </>}
   {phase==='test'&&<div style={{textAlign:'center',background:'#ffffffb5',borderRadius:13,padding:10}}>
     <p style={style.text}>New pictures: a white butterfly, a blue butterfly, and a pale moth.</p>
     <div style={{display:'flex',gap:10,justifyContent:'center'}}>{TEST.map(id=>{const item=PICTURES.find(x=>x.id===id);return <div key={id} style={{width:'27%'}}><Insect item={item}/><span style={style.label}>{item.name}</span></div>})}</div>
     <button type="button" onClick={test} style={{...style.btn,marginTop:9}}>🔍 See Pip’s Predictions</button>
   </div>}
   {phase==='results'&&<div>
     <div style={{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:5,margin:'8px 0'}}>{results.map(x=><div key={x.id} style={style.tile}><Insect item={x}/><div style={style.label}>{x.name}</div><div style={{...style.label,color:x.prediction===x.truth?'#206c3c':'#aa2a27'}}>Pip: {x.prediction==='butterfly'?'Butterfly':'Not Butterfly'} {x.prediction===x.truth?'✓':'✗'}</div><div style={{fontSize:10}}>Correct: {x.truth==='butterfly'?'Butterfly':'Not Butterfly'}</div></div>)}</div>
     <p style={style.text}><strong>Score: {score}/3</strong> · Training pictures: {training.length}</p>
     <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
       {round===1&&<button type="button" style={style.btn} onClick={()=>{setPhase('add');setFeedback('Choose new labels and retrain Pip!');}}>➕ Add More Pictures</button>}
       {round===2&&<button type="button" style={style.btn} onClick={restart}>↻ Play Again</button>}
     </div>
   </div>}
   <p className="game-feedback" role="status" aria-live="polite" style={{...style.text,fontWeight:700}}>{feedback||'Pip learns from the examples you label.'}</p>
   <p style={{...style.text,fontSize:10,opacity:.82}}>Real 1-NN classification using simplified, pre-set color and wing-shape features. Predictions are calculated from your labels; this is not a photo-recognition model.</p>
 </section>;
}
