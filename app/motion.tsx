'use client';
import {useEffect} from 'react';
export default function Motion(){
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(media.matches)return;
  let frame=0;
  const cards=Array.from(document.querySelectorAll<HTMLElement>('.float-card'));
  const about=document.querySelector<HTMLElement>('.about');
  const words=Array.from(document.querySelectorAll<HTMLElement>('.scroll-word'));
  const images=Array.from(document.querySelectorAll<HTMLElement>('.parallax-image'));
  const progress=document.querySelector<HTMLElement>('.scroll-progress');
  function update(){
   frame=0;const y=window.scrollY;const h=window.innerHeight;
   document.documentElement.style.setProperty('--scroll',String(Math.min(y/650,1)));
   progress?.style.setProperty('transform',`scaleX(${y/Math.max(1,document.documentElement.scrollHeight-h)})`);
   cards.forEach((card,i)=>{const spread=Math.min(y/550,1);card.style.setProperty('--spread-x',`${(i-1.5)*spread*44}px`);card.style.setProperty('--spread-y',`${spread*(i%2===0?-35:28)}px`);card.style.setProperty('--spread-r',`${(i-1.5)*spread*5}deg`)});
   if(about){const p=Math.max(0,Math.min(1,(h*.82-about.getBoundingClientRect().top)/(h*.62)));words.forEach((word,i)=>word.style.setProperty('--word-opacity',p>i/words.length?'1':'.22'))}
   images.forEach(img=>{const r=img.parentElement!.getBoundingClientRect();if(r.bottom>0&&r.top<h)img.style.setProperty('--image-y',`${(h/2-r.top-r.height/2)*.065}px`)});
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);update();
  const cleanups:(()=>void)[]=[];
  if(window.matchMedia('(pointer:fine)').matches){document.querySelectorAll<HTMLElement>('.project-art,.proposal-sheet,.door').forEach(el=>{
   const move=(e:PointerEvent)=>{const r=el.getBoundingClientRect();el.style.setProperty('--tilt-x',`${-(e.clientY-r.top-r.height/2)/r.height*6}deg`);el.style.setProperty('--tilt-y',`${(e.clientX-r.left-r.width/2)/r.width*7}deg`);el.style.setProperty('--glow-x',`${e.clientX-r.left}px`);el.style.setProperty('--glow-y',`${e.clientY-r.top}px`)};
   const leave=()=>{el.style.setProperty('--tilt-x','0deg');el.style.setProperty('--tilt-y','0deg')};el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);cleanups.push(()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave)})
  })}
  return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);cancelAnimationFrame(frame);cleanups.forEach(fn=>fn())};
 },[]);
 return <div className="scroll-progress" aria-hidden="true"/>;
}
