import { LINKS } from '../lib/data';
import LinkButton from './LinkButton';

export default function Contact() {
  const send = (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    window.location.href = `${LINKS.Email}?subject=${encodeURIComponent(d.get('subject'))}&body=${encodeURIComponent(`${d.get('message')}\n\n${d.get('name')} (${d.get('email')})`)}`;
  };
  return (
    <section id="contact">
      <div className="about">
        <div>
          <h2>Get in touch</h2>
          <p>Have a question or want to work together? Send me a message.</p>
          <div className="info"><div>Email<span>{LINKS.Email.replace('mailto:', '')}</span></div><div>Location<span>Jammu, India</span></div></div>
          <div className="chips">{['GitHub', 'LinkedIn'].map((n) => <LinkButton key={n} label={n} url={LINKS[n]} />)}</div>
        </div>
        <form id="form" onSubmit={send}>
          <input name="name" aria-label="Your name" placeholder="Your name" required />
          <input name="email" type="email" aria-label="Your email" placeholder="Your email" required />
          <input name="subject" aria-label="Subject" placeholder="Subject" required />
          <textarea name="message" rows={5} aria-label="Your message" placeholder="Your message" required />
          <button>Open in email app</button>
        </form>
      </div>
    </section>
  );
}
