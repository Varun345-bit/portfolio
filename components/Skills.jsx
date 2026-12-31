'use client';
import { useEffect, useRef, useState } from 'react';
import { PROJECTS, SKILLS } from '../lib/data';

const names = Object.keys(SKILLS);
const at = (i, spin = 0) => {
  const y = 1 - (2 * (i + 0.5)) / names.length, r = Math.sqrt(1 - y * y), a = i * 2.4 + spin;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
};
// join each skill to its 3 nearest neighbours
const pairs = [...new Set(names.flatMap((_, i) => names.map((_, j) => [j, Math.hypot(...at(i).map((v, k) => v - at(j)[k]))])
  .sort((a, b) => a[1] - b[1]).slice(1, 4).map(([j]) => [i, j].sort((a, b) => a - b).join())))].map((p) => p.split(',').map(Number));

export default function Skills({ onSkill }) {
  const box = useRef(null), hold = useRef(false);
  const [picked, setPicked] = useState('');
  const [show, setShow] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const used = PROJECTS.filter((p) => p.tech.includes(picked)).map((p) => p.title);
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let spin = 0, frame;
    const turn = () => {
      if (!hold.current && !calm) spin += 0.005;
      const el = box.current, R = Math.min(el.clientWidth * 0.38, 190);
      const pos = [...el.querySelectorAll('button')].map((b, i) => {
        const [x, y, z] = at(i, spin);
        b.style.transform = `translate(-50%,-50%) translate(${x * R}px,${y * R}px) scale(${0.8 + z * 0.3})`;
        b.style.opacity = 0.65 + z * 0.35;
        b.style.zIndex = Math.round(z * 10) + 10;
        return [el.clientWidth / 2 + x * R, el.clientHeight / 2 + y * R];
      });
      el.querySelectorAll('line').forEach((l, n) => {
        const [a, b] = pairs[n];
        ['x1', 'y1', 'x2', 'y2'].forEach((k, m) => l.setAttribute(k, [...pos[a], ...pos[b]][m]));
      });
      frame = requestAnimationFrame(turn);
    };
    turn();
    return () => cancelAnimationFrame(frame);
  }, []);
  const set = (name) => { hold.current = !!name; clearTimeout(timer.current);
    if (name) { setPicked(name); setShow(true); } else timer.current = setTimeout(() => setShow(false), 2000);
    onSkill(name); };
  return (
    <section id="skills">
      <h2>Skills</h2>
      <p>Hover or tap a skill to highlight matching projects.</p>
      <div className="chips" id="chips" ref={box}>
        <svg>{pairs.map((p) => <line key={p.join()} stroke="#fff" strokeOpacity=".35" />)}</svg>
        {names.map((n) => <button key={n} onPointerEnter={() => set(n)} onPointerLeave={() => set('')} onFocus={() => set(n)} onBlur={() => set('')}>{n}</button>)}
      </div>
      {/* slides in when a skill is picked, fades out 2s after you leave */}
      <p role="status" style={{ width: 'fit-content', margin: '1rem auto', padding: '.5rem 1.25rem', borderRadius: 99, border: '1px solid #3fd6c6', background: '#0d2033',
        opacity: show ? 1 : 0, transform: show ? 'translateY(0) scale(1)' : 'translateY(20px) scale(.9)', transition: 'opacity .35s, transform .35s cubic-bezier(.3,1.6,.6,1)' }}>
        {used.length ? `${picked} used in: ${used.join(', ')}` : picked && `${picked}: no project listed yet.`}
      </p>
    </section>
  );
}
