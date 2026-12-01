import React, {useState} from 'react';

// A rule-based teaching simulation, not a trained ML classifier.
const examples = [
  {id:'orange',name:'Orange butterfly',icon:'🦋',type:'butterfly',color:'#ffbc52'},
  {id:'white',name:'White butterfly',icon:'🦋',type:'butterfly',color:'#f1f4ff'},
  {id:'moth',name:'Brown moth',icon:'🦋',type:'not',color:'#c49a7d'},
  {id:'blue',name:'Blue butterfly',icon:'🦋',type:'butterfly',color:'#83b8ff'},
  {id:'yellow',name:'Yellow butterfly',icon:'🦋',type:'butterfly',color:'#ffdf63'},
  {id:'dragonfly',name:'Dragonfly',icon:'🪰',type:'not',color:'#a7e6e0'}
];
const styles={
  wrap:{width:'100%',fontFamily:'Arial,sans-serif',color:'#172b25',background:'linear-gradient(145deg,#a5ecf4,#e4f9cf)',borderRadius:18,padding:'clamp(8px,1.6vw,20px)',boxShadow:'inset 0 0 0 3px #ffffff99'},
  title:{fontSize:'clamp(17px,2.1vw,29px)',fontWeight:900,margin:'0 0 7px'},
  text:{fontSize:'clamp(11px,1.1vw,15px)',lineHeight:1.4,margin:'5px 0'},
  grid:{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:'clamp(4px,.8vw,10px)',margin:'10px 0'},
  tile:{border:'3px solid #fff',borderRadius:13,background:'#fffdf6',padding:5,display:'flex',flexDirection:'column',alignItems:'center',gap:3,minWidth:0,minHeight:70,position:'relative'},
  button:{border:'2px solid #e9ad25',borderRadius:30,background:'#ffe65c',fontWeight:900,padding:'9px 18px',fontSize:'clamp(12px,1.4vw,18px)'},
  small:{fontSize:'clamp(9px,.9vw,12px)',fontWeight:700}
};
export default function Game({onComplete}){
  const [selected,setSelected]=useState([]);
  const [phase,setPhase]=useState('select');
  const [feedback,setFeedback]=useState('');
  const [trained,setTrained]=useState(false);
  const toggle=id=>{if(phase!=='select')return;setSelected(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);setFeedback('');};
  const train=()=>{
    const correct=examples.filter(x=>x.type==='butterfly').every(x=>selected.includes(x.id))&&examples.filter(x=>x.type==='not').every(x=>!selected.includes(x.id));
    if(!correct){setFeedback('Some pictures need another look. Which ones are butterflies?');return;}
    setTrained(true);setPhase('test');setFeedback('Great! You picked the butterfly pictures. Now test Pip on a new moth!');
  };
  const test=answer=>{
    if(answer!=='not'){setFeedback('Look closely! This is a moth. Pip needs examples of other insects, too.');return;}
    setPhase('done');setFeedback('Well done! You checked Pip’s prediction and helped improve its examples.');
    onComplete?.('chapter1');
  };
  const reset=()=>{setSelected([]);setPhase('select');setFeedback('');setTrained(false);};
  return <section className="mini-game train-pip-game" style={styles.wrap} aria-label="Train Pip butterfly classification game">
    <h3 style={styles.title}>🌿 Train Pip!</h3>
    <p style={styles.text}>Lily: “Can you help us teach Pip to recognize butterflies?”</p>
    {phase==='select'?<>
      <p style={styles.text}><strong>Pick the butterfly pictures.</strong> Tap each card to select or unselect it.</p>
      <div style={styles.grid}>{examples.map(e=><button key={e.id} type="button" aria-label={e.name} aria-pressed={selected.includes(e.id)} onClick={()=>toggle(e.id)} style={{...styles.tile,borderColor:selected.includes(e.id)?'#168fe0':'#fff',boxShadow:selected.includes(e.id)?'0 0 0 2px #168fe0':'none'}}>
        <span aria-hidden="true" style={{display:'grid',placeItems:'center',background:e.color,borderRadius:8,width:'100%',minHeight:36,fontSize:'clamp(22px,3.5vw,46px)'}}>{e.icon}</span>
        <span style={styles.small}>{e.name}</span><span aria-hidden="true" style={{position:'absolute',right:3,top:3,background:selected.includes(e.id)?'#168fe0':'white',color:selected.includes(e.id)?'white':'#222',borderRadius:6,padding:'1px 5px',fontWeight:900}}>{selected.includes(e.id)?'✓':'□'}</span>
      </button>)}</div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8,flexWrap:'wrap'}}>
        <button type="button" onClick={reset} style={{...styles.button,background:'#fff'}}>↻ Clear</button>
        <button type="button" onClick={train} style={styles.button}>▶ Train Pip!</button>
        <span style={styles.small}>{selected.length} selected</span>
      </div>
    </>:<div style={{background:'#fff9e8',borderRadius:14,padding:12,marginTop:10}}>
      <p style={styles.text}>🧪 <strong>Test Pip!</strong> Pip sees a new brown moth. What should its label be?</p>
      <div style={{fontSize:48,textAlign:'center'}}>🦋</div>
      {phase==='test'?<div style={{display:'flex',gap:8,justifyContent:'center',flexWrap:'wrap'}}><button type="button" style={styles.button} onClick={()=>test('butterfly')}>Butterfly</button><button type="button" style={styles.button} onClick={()=>test('not')}>Not a Butterfly</button></div>:<button type="button" style={styles.button} onClick={reset}>↻ Play again</button>}
    </div>}
    <p className="game-feedback" role="status" aria-live="polite" style={{...styles.text,fontWeight:700,marginTop:10}}>{feedback||'Different examples help Pip learn. Let’s check its answers!'}</p>
    {trained&&<p style={{...styles.text,fontSize:10}}>This game simulates AI learning with rules; no machine-learning model is trained.</p>}
  </section>;
