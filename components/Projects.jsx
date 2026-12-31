
'use client';
import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../lib/data';
import LinkButton from './LinkButton';

const COLORS = ['#ffb547', '#3fd6c6', '#ff6f91', '#a993ff'];

const PREVIEW_WIDTH = 1280;

// Live Vercel desktop preview (read-only)
const Preview = ({ previewUrl }) => {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !previewUrl) return;

    const updateScale = () => {
      setScale(container.clientWidth / PREVIEW_WIDTH);
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(container);

    return () => observer.disconnect();
  }, [previewUrl]);

  if (!previewUrl) {
    return <span>Preview coming soon</span>;
  }

  return (
    <div className="site-preview-window" ref={containerRef}>
      <iframe
        className="site-preview"
        src={previewUrl}
        title="Desktop website preview"
        loading="lazy"
        sandbox="allow-scripts allow-same-origin"
        tabIndex={-1}
        style={{
          transform: `scale(${scale})`
        }}
      />
    </div>
  );
};

function Card({ p, i, match, onOpen }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  const play = (v) => {
    setOn(v);
  };

  // 3D tilt that follows the mouse
  const tilt = (e) => {
    if (
      e.pointerType !== 'mouse' ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;

    const b = ref.current.getBoundingClientRect();

    ref.current.style.transform = `rotateX(${(0.5 - (e.clientY - b.top) / b.height) * 5}deg) rotateY(${((e.clientX - b.left) / b.width - 0.5) * 7}deg)`;
  };

  return (
    <article
      ref={ref}
      tabIndex={0}
      className={`slot${on ? ' on' : ''}${match ? ' match' : ''}`}
      style={{ '--k': COLORS[i % 4] }}
      onPointerEnter={() => play(true)}
      onPointerMove={tilt}
      onPointerLeave={() => {
        play(false);
        ref.current.style.transform = '';
      }}
      onFocus={() => play(true)}
      onBlur={() => play(false)}
      onClick={onOpen}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
    >
      <div>
        <b>0{i + 1}</b>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
      </div>

      <div className="media">
        <Preview previewUrl={p.previewUrl} />
      </div>
    </article>
  );
}

export default function Projects({ skill }) {
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    if (open) dialog.current.showModal();
  }, [open]);

  return (
    <section id="work">
      <h2>Projects</h2>

      <div id="slots">
        {PROJECTS.map((p, i) => (
          <Card
            key={p.title}
            p={p}
            i={i}
            match={p.tech.includes(skill)}
            onOpen={() => setOpen(p)}
          />
        ))}
      </div>

      <dialog ref={dialog} onClose={() => setOpen(null)}>
        {open && (
          <>
            <h2>{open.title}</h2>

            <div className="media">
              <Preview
                previewUrl={open.previewUrl || open.demo}
              />
            </div>

            <h3>Problem</h3>
            <p>{open.problem || 'To be added.'}</p>

            <h3>Tech choices</h3>
            <p>
              {open.choices || open.tech.join(', ') || 'To be added.'}
            </p>

            <div className="chips">
              <LinkButton label="Live demo" url={open.demo} />
              <LinkButton label="Code" url={open.code} />
            </div>
          </>
        )}

        <form method="dialog">
          <button>Close</button>
        </form>
      </dialog>
    </section>
  );
}
