import React, {useMemo, useState} from 'react';
import Book from './components/Book.jsx';
import Step2Game from './chapters/chapter2/Step2Game.jsx';
import {chapter1Pages} from './chapters/chapter1/pages.jsx';
import {chapter2Pages,chapter2ClosingPage} from './chapters/chapter2/pages.jsx';
import {chapter3Pages} from './chapters/chapter3/pages.jsx';

const cover={id:'cover',theme:'cover',kind:'cover',chapterLabel:'THE LITTLE GARDEN LIBRARY',title:'Lily and the Mystery of the Missing Butterflies',subtitle:'An interactive adventure about curiosity, gardens & AI',illustration:'🦋'};
const chapters=[
 {id:'chapter1',number:'01',name:'The Butterfly Detective',short:'Learning from examples',pages:chapter1Pages},
 {id:'chapter2',number:'02',name:'Teaching Pip to Learn',short:'Learning from feedback',pages:chapter2Pages},
 {id:'chapter3',number:'03',name:'A Garden for Everyone',short:'Checking for bias and fairness',pages:chapter3Pages}
];
function makeSpreads(){
 const result=[cover];
 chapters.forEach(ch=>{
  ch.pages.forEach((page,index)=>result.push({...page,kind:page.id.endsWith('-game')?'game':'story',chapterId:ch.id,chapterNumber:ch.number,chapterName:ch.name,chapterShort:ch.short,isChapterOpening:index===0,spreadKey:page.id}));
  if(ch.id==='chapter2') { result.push({id:'ch2-step2-game',kind:'game',theme:'mint chapter-two',chapterId:ch.id,chapterLabel:ch.pages[0].chapterLabel,chapterNumber:ch.number,chapterName:ch.name,title:'Butterfly Detective',subtitle:'Find the Missing Clues!',Content:Step2Game});
   result.push({...chapter2ClosingPage,kind:'story',chapterId:ch.id,chapterNumber:ch.number,chapterName:ch.name,chapterShort:ch.short,spreadKey:chapter2ClosingPage.id});
  }
 });
 return result;
}
export default function App(){
 const spreads=useMemo(makeSpreads,[]);
 const [completedGames,setCompletedGames]=useState([]);
 const onComplete=id=>setCompletedGames(prev=>prev.includes(id)?prev:[...prev,id]);
 return <div className="site">
   <main className="reader-stage">
     <Book spreads={spreads} completedGames={completedGames} onComplete={onComplete}/>
   </main>
 </div>;
}
