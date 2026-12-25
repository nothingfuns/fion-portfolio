import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CardBook } from './CardBook';
import { EDUCATION, WORK } from './data';
import { HeroText } from './HeroText';

const Brush = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden className="pointer-events-none absolute inset-x-2 -bottom-1 h-3 w-[calc(100%-1rem)] fill-none" style={{ stroke: color }} strokeWidth="4" strokeLinecap="round">
    <path className="brush-path" pathLength={1} d="M2 7 C 25 3, 50 10, 75 5 S 95 6, 98 5" />
  </svg>
);

const PHOTOS = [
  { src: '/assets/images/web/travel-1.webp', alt: 'View over the Julian Alps, Slovenia', caption: 'Julian Alps ⛰️' },
  { src: '/assets/images/web/travel-2.webp', alt: 'Waterfall in Slovenia', caption: '…and waterfalls' },
];

// photocards: one leans left, one right, overlapping; hover fans them out, the touched one straightens
const photo = 'absolute top-0 w-[46%] rounded-[6px] bg-foreground p-2.5 pb-12 text-[#1a1214] sm:pb-20 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.34,1.3,.5,1)] motion-reduce:transition-none hover:z-20 hover:rotate-0 hover:scale-[1.03]';

const PORTRAIT = '/assets/images/web/profile.webp';
// Cards hide behind the portrait and slide out on hover/focus; peek out to the left of the portrait; shift (% of width) and tilt fan them like a hand of cards.
const FUN = [
  { src: '/assets/images/web/funphoto_1.jpg', shift: -6, rot: -5 },
  { src: '/assets/images/web/funphoto_2.jpg', shift: -12, rot: -9 },
  { src: '/assets/images/web/funphoto_3.jpg', shift: -18, rot: -13 },
];

const DECK = [PORTRAIT, ...FUN.map(f => f.src)];

export function AboutPage() {
  const [tab, setTab] = useState('work');
  const [album, setAlbum] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [top, setTop] = useState(0);
  // While hovered the front card cycles through all four on repeat; leaving puts the portrait back on top.
  useEffect(() => {
    if (!shuffle) { setTop(0); return; }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setTop(n => (n + 1) % DECK.length), 1400);
    return () => clearInterval(t);
  }, [shuffle]);
  const [zoom, setZoom] = useState<{ src: string; alt: string; caption: string } | null>(null);

  return (
    <div className="relative overflow-x-clip">
      <div className="relative z-10">
      <section className="mx-auto grid max-w-[var(--max-width)] items-center gap-10 px-[var(--gutter)] pt-14 sm:grid-cols-[300px_1fr] sm:gap-12 max-sm:text-center">
        <div
          className="relative mx-auto aspect-[3/4] w-full max-w-[220px] -rotate-2 sm:max-w-none"
          onMouseEnter={() => setShuffle(true)} onMouseLeave={() => setShuffle(false)}
          onFocus={() => setShuffle(true)} onBlur={() => setShuffle(false)}
        >
          {DECK.map((src, i) => {
            const r = (i - top + DECK.length) % DECK.length; // 0 = front card
            const out = shuffle && r > 0;
            return (
              <button
                key={src}
                type="button"
                aria-label={i === 0 ? 'Open photo gallery (portrait of Fion)' : `Open photo gallery (photo ${i + 1} of 4)`}
                onClick={() => setAlbum(true)}
                style={{ zIndex: 10 - r, transform: out ? `translateX(${-6 * r}%) rotate(${-4.5 * r}deg)` : 'none' }}
                className="absolute inset-0 origin-bottom overflow-hidden rounded-[4px] border-[8px] border-foreground bg-foreground shadow-2xl transition-transform duration-500 ease-out motion-reduce:transition-none"
              >
                {i === 0
                  ? <img src={PORTRAIT} srcSet="/assets/images/web/profile-400.webp 600w, /assets/images/web/profile.webp 900w" sizes="(max-width: 768px) 220px, 300px" alt="Portrait of Fion" width={900} height={1200} fetchPriority="high" className="size-full object-cover" />
                  : <img src={src} alt="" loading="lazy" className="size-full object-cover" />}
              </button>
            );
          })}
        </div>
        <div>
          <HeroText />
          <ul className="mt-6 flex flex-wrap gap-2 max-sm:justify-center">
            {[['Product design', 'bg-butter -rotate-1'], ['Prototyping in code', 'bg-peri rotate-1'], ['AI workflows', 'bg-mint -rotate-[0.5deg]']].map(([t, c]) => (
              <li key={t} className={`${c} rounded-[3px] px-3 py-1 text-sm font-semibold text-[#1a1214]`}>{t}</li>
            ))}
          </ul>
          <a className="btn btn-primary btn-magnet mt-6" href="contact.html">Let's Talk!</a>
        </div>
      </section>

      <section className="mx-auto mt-28 max-w-3xl px-[var(--gutter)] sm:mt-44" aria-label="Fun fact">
        {/* one pinned-up collage: the note overlaps both photos and a single tape holds it on */}
        <div className="group relative mx-auto h-[400px] w-full sm:h-[580px]">
          {PHOTOS.map((ph, i) => (
            <figure key={ph.src} className={`${photo} ${i ? 'right-0 top-6 rotate-[6deg] group-hover:translate-x-4' : 'left-0 z-10 -rotate-[7deg] group-hover:-translate-x-4'}`}>
              <button type="button" onClick={() => setZoom(ph)} aria-label={`Expand photo: ${ph.alt}`} className="block w-full cursor-zoom-in">
                <img src={ph.src} alt={ph.alt} loading="lazy" className="block w-full" />
              </button>
              <figcaption className={`absolute inset-x-3 bottom-4 text-center font-heading text-xs font-semibold sm:bottom-9 sm:text-base`}>{ph.caption}</figcaption>
            </figure>
          ))}
          <div className="absolute bottom-0 left-1/2 z-20 w-[min(92%,380px)] -translate-x-1/2 rotate-1 rounded-[6px] bg-card px-7 py-6 text-center shadow-2xl sm:bottom-6 sm:-left-4 sm:w-64 lg:-left-44 sm:translate-x-0 sm:-rotate-3 sm:text-left">
            <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-2 bg-foreground/15" />
            <p className="inline-block -rotate-2 rounded-[3px] bg-butter px-2.5 py-0.5 text-sm font-bold text-[#1a1214]">Fun fact</p>
            <p className="mt-2 text-muted-foreground">I beat my fear of heights in Slovenia's Julian Alps, and learned the value of knowing exactly when to turn the hike around.</p>
          </div>
        </div>
        <Dialog open={album} onOpenChange={setAlbum}>
          <DialogContent className="w-[min(94vw,980px)] rounded-[6px] bg-[#222226] p-4 sm:p-6">
            <DialogTitle className="sr-only">Photos of Fion</DialogTitle>
            <DialogDescription className="sr-only">Four photos. Press Escape to close.</DialogDescription>
            <ul className="grid max-h-[80vh] grid-cols-2 gap-4 overflow-y-auto p-2 sm:grid-cols-4">
              {[PORTRAIT, ...FUN.map(f => f.src)].map((src, i) => (
                <li key={src} className={`aspect-[3/4] overflow-hidden rounded-[3px] border-[6px] border-b-[18px] border-foreground bg-foreground shadow-lg ${['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2'][i]}`}>
                  <img src={src} alt={i === 0 ? 'Portrait of Fion' : `Photo ${i + 1}`} className="size-full object-cover" />
                </li>
              ))}
            </ul>
          </DialogContent>
        </Dialog>
        <Dialog open={!!zoom} onOpenChange={o => !o && setZoom(null)}>
          {zoom && (
            <DialogContent className="w-auto rounded-[6px] bg-foreground p-3 pb-4 text-[#1a1214]">
              <DialogTitle className="sr-only">{zoom.alt}</DialogTitle>
              <DialogDescription className="sr-only">Enlarged photo. Press Escape to close.</DialogDescription>
              <img src={zoom.src} alt={zoom.alt} className="block max-h-[78vh] w-auto max-w-[calc(92vw-1.5rem)]" />
              <p className="mt-3 text-center font-heading font-semibold">{zoom.caption}</p>
            </DialogContent>
          )}
        </Dialog>
      </section>

      <section id="binder" className="mx-auto mt-24 max-w-[820px] px-[var(--gutter)]">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList aria-label="Experience or education" className="mb-10">
            <TabsTrigger value="work">Work{tab === 'work' && <Brush color="var(--color-butter)" />}</TabsTrigger>
            <TabsTrigger value="education">Education{tab === 'education' && <Brush color="var(--color-peri)" />}</TabsTrigger>
          </TabsList>
          <TabsContent value="work"><CardBook items={WORK} label="Work experience" /></TabsContent>
          <TabsContent value="education"><CardBook items={EDUCATION} label="Education" /></TabsContent>
        </Tabs>
      </section>

      <section className="mt-16 flex flex-col items-center gap-4 pb-6">
        <Button asChild><a href="/assets/Goy%20Kai%20Xuan_Resume.pdf" download>Download resume</a></Button>
      </section>
      </div>
    </div>
  );
}
