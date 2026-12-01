import React from 'react';
import Game from './Game.jsx';
import './chapter2.css';
export const chapter2Pages=[
{id:'ch2-intro',chapterLabel:'CHAPTER TWO · INVESTIGATE AI LIMITATIONS',theme:'peach chapter-two',title:'Investigate AI Limitations',subtitle:'Butterfly Detective — Spot, Investigate, and Explain!',Content:()=>null},
{id:'ch2-concept',chapterLabel:'CHAPTER TWO · INVESTIGATE AI LIMITATIONS',theme:'garden chapter-two',title:'Become Butterfly Detectives',Content:()=> <><p>Pip created a picture of a beautiful butterfly garden.</p><p>Look, Lily! This is a perfect butterfly garden!</p><p>Wait, Pip. Are you sure everything in this picture is correct?</p><p>I created this picture using patterns I’ve learned. But I might make mistakes or miss important details.</p><p>Lily decides to invite YOU to become Butterfly Detectives and investigate Pip’s garden together!</p></>},
{id:'ch2-game',chapterLabel:'CHAPTER TWO · INVESTIGATE AI LIMITATIONS',theme:'mint chapter-two',illustration:'🌻',title:'Butterfly Detective',subtitle:'Spot, Investigate, and Explain!',Content:({onComplete})=><Game onComplete={onComplete}/>},
];

export const chapter2ClosingPage={id:'ch2-closing-story',chapterLabel:'CHAPTER TWO · INVESTIGATE AI LIMITATIONS',theme:'garden chapter-two',title:'Design a Better Butterfly Garden',Content:()=> <><p>Pip, your picture was beautiful, but it didn’t tell us everything butterflies need!</p><p>You’re right, Lily! My picture can help us imagine a garden, but we need science to understand what butterflies really need.</p><p>Maybe the butterflies are disappearing because their habitat has changed. We should investigate more!</p><p>Then let’s design a better butterfly garden together!</p></>};
