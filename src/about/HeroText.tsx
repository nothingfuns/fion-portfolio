import { useEffect, useState } from 'react';

// mark = solid marker stroke drawn in once typing finishes
const BIO: { t: string; mark?: 'butter' | 'mint' | 'peri' }[] = [
  { t: 'I’m a product designer who turns ideas into things people can use. I research, design and build them myself with AI, then test them with real users. I care about ' },
  { t: 'quiet, thoughtful interactions', mark: 'butter' },
  { t: ' and products that are ' },
  { t: 'accessible', mark: 'butter' },
  { t: ' and simple enough to disappear into your day.' },
];
const BIO_TEXT = BIO.map(s => s.t).join('');
const TOTAL = BIO_TEXT.length;
const SPEED = 14;   // ms per character

const Cursor = () => <span aria-hidden className="type-cursor" />;

/** Types the eyebrow, then the bio. Click skips; reduced-motion shows it all at once. */
export function HeroText() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [n, setN] = useState(reduced ? TOTAL : 0);
  const [cursorOn, setCursorOn] = useState(true);

  useEffect(() => {
    if (n >= TOTAL) { const t = setTimeout(() => setCursorOn(false), 2500); return () => clearTimeout(t); }
    const t = setTimeout(() => setN(n + 1), n === 0 ? 500 : SPEED);
    return () => clearTimeout(t);
  }, [n]);

  const done = n >= TOTAL;
  let left = n;

  return (
    <div onClick={() => setN(TOTAL)}>
      <h1 className="relative z-20 inline-block -rotate-2 bg-primary px-5 pb-2 pt-1 font-heading text-[clamp(4.5rem,13vw,9.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-[#1a1214] lg:-ml-24">Fion</h1>
      <p className="mt-6 min-h-[5.5rem] max-w-[52ch] text-muted-foreground max-sm:mx-auto">
        <span className="sr-only">{BIO_TEXT}</span>
        <span aria-hidden>
          {BIO.map((s, i) => {
            const show = s.t.slice(0, left);
            left = Math.max(0, left - s.t.length);
            if (!show) return null;
            return s.mark ? <span key={i} className={`mark mark-${s.mark} ${done ? 'on' : ''}`}>{show}</span> : <span key={i}>{show}</span>;
          })}
          {n > 0 && cursorOn && <Cursor />}
        </span>
      </p>
    </div>
  );
}
