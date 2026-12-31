'use client';
import { useEffect, useRef, useState } from 'react';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import About from '../components/About';
import Contact from '../components/Contact';
import { startBackground } from '../lib/background';

export default function Home() {
  const [skill, setSkill] = useState('');
  const started = useRef(false);
  const [where, setWhere] = useState('Intro');
  useEffect(() => {
    const names = { work: 'Projects', skills: 'Skills', about: 'About', contact: 'Contact' };
    const update = () => {
      let t = 'Intro';
      for (const id in names) if (document.getElementById(id).getBoundingClientRect().top < innerHeight * 0.5) t = names[id];
      setWhere(t);
    };
    addEventListener('scroll', update, { passive: true });
    update();
    return () => removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    window.hl = -1;
    startBackground();
  }, []);
  return (
    <>
      <canvas id="scene" aria-hidden="true" />
      {Array.from({ length: 7 }, (_, i) => <div key={i} className="meteor" style={{ left: `${(i * 37) % 90}vw`, top: `${(i * 23) % 50}vh`, animationDelay: `${i * 0.7}s` }} />)}
      <nav><strong>Varun Sharma</strong><div><a href="#work">Projects</a><a href="#skills">Skills</a><a href="#about">About</a><a href="#contact">Contact</a></div></nav>
      <Hero /><Projects skill={skill} /><Skills onSkill={setSkill} /><About /><Contact />
      <div id="where">{where}</div>
    </>
  );
}
