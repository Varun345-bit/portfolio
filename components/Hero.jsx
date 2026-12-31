'use client';
import { useEffect, useState } from 'react';
import { LINKS } from '../lib/data';
import LinkButton from './LinkButton';

const NAME = 'Varun Sharma';
// colour each part of the code: keyword, key, string
const CODE = `const developer = {
  name: 'Varun Sharma',
  role: 'MERN Stack Developer',
  skills: [
    'React', 'Next.js', 'TypeScript',
    'Node.js', 'Express', 'MongoDB'
  ],
  location: 'Jammu, India'
};`;

const colored = CODE.split(/('[^']*'|\bconst\b|\w+(?=:))/g).map((part, i) => {
  if (i % 2 === 0) return part;
  const Tag = part === 'const' ? 'b' : part.startsWith("'") ? 's' : 'em';
  return <Tag key={i}>{part}</Tag>;
});

export default function Hero() {
  const [n, setN] = useState(NAME.length);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setN((v) => (v + 1) % (NAME.length + 12)), 150);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="hero">
      <div>
        {['Clean code', 'UI ideas', 'Full stack'].map((b) => <span key={b} className="badge">{b}</span>)}
        <h1>Hello,<br />I’m <span id="typed">{NAME.slice(0, n) || '\u00a0'}</span></h1>
        <p>MERN stack developer based in Jammu, India. I build web apps from the interface to the database.</p>
        <div className="chips"><a className="btn" href="#work">See projects</a><LinkButton label="Get resume" url={LINKS.Resume} /></div>
      </div>
      <div className="code"><header><i /><i /><i /> developer.js</header><pre>{colored}</pre></div>
    </section>
  );
}
