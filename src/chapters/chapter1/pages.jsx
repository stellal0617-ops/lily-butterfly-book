import React from 'react';
import Game from './Game.jsx';
import './butterfly-mystery-spread.css';
export const chapter1Pages=[
{id:'ch1-intro',chapterLabel:'CHAPTER ONE · MACHINE LEARNING',theme:'garden',illustration:'🌸',title:'Where are the butterflies?',subtitle:'Lily notices something strange in her school garden.',Content:()=> <><p>Every spring, Lily saw lots of colorful butterflies in her school garden. But today, she could only find a few.</p><p>“Where did all the butterflies go?” Lily wondered. She called her little robot friend, Pip, for help.</p><p className="story-dialogue">“Of course, Lily! Let’s look for butterflies together!” — Pip</p></>},
{
  id: 'ch1-moth-mistake',
  chapterLabel: 'CHAPTER ONE · MACHINE LEARNING',
  theme: 'garden',
  title: 'Pip Misidentifies a Moth',
  Content: () => <>
    <p>“Look, Pip! What is this insect?” Lily asked. “It’s a butterfly!” said Pip.</p>
    <p>“Hmm… that’s not a butterfly. Why did Pip get it wrong?” Lily wondered.</p>
    <p>Lily looked at Pip’s training data. It had pictures of butterflies but no pictures of moths, so Pip made a mistake.</p>
  </>,
},
{id:'ch1-game',chapterLabel:'CHAPTER ONE · MACHINE LEARNING',theme:'mint',illustration:'🔎',title:'Train Pip! Help Pip Learn Moths',subtitle:'Pip already knows butterflies. Test its predictions, add moth pictures, and try again.',Content:({onComplete,onTurnNext})=><Game onComplete={onComplete} onNextPage={onTurnNext}/>},
{
  id: 'ch1-pip-learned',
  chapterLabel: 'CHAPTER ONE · MACHINE LEARNING',
  theme: 'garden',
  title: 'Pip Learned from Examples',
  Content: () => <>
    <p>“Pip got it! Now he can recognize butterflies correctly! Great job, Pip!”</p>
    <p>Pip has learned from the examples you gave! He can now tell butterflies from other insects!</p>
    <p>Next, let’s explore what makes a healthy butterfly garden!</p>
  </>,
},
{id:'ch1-concept',chapterLabel:'CHAPTER ONE · MACHINE LEARNING',theme:'peach',illustration:'🤖',title:'How does Pip learn?',subtitle:'Learning from examples',Content:()=> <><p>Pip studies pictures of gardens. Some show healthy flowers and happy butterflies. Others show gardens that need help.</p><p>“I look for patterns in examples,” Pip said. “But I can still make mistakes.”</p><p className="concept-pill">BIG IDEA · Machine learning uses examples to discover patterns.</p></>}
];
