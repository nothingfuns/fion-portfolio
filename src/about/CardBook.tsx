import { useEffect, useState } from 'react';
import { Accordion, AccordionContent, AccordionHeader, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { Entry } from './data';
const PLATES = ['var(--accent)', 'var(--color-butter)', 'var(--color-peri)', 'var(--color-mint)'];
const OPACITY = [1, 0.8, 0.68, 0.6];   // by distance from the open card; text stays legible
/** Phones and reduced-motion users: a plain list, everything open, flat, full opacity. */
function useFlat() {
  const q = '(max-width: 640px), (prefers-reduced-motion: reduce)';
  const [flat, set] = useState(() => matchMedia(q).matches);
  useEffect(() => {
    const m = matchMedia(q);
    const on = () => set(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return flat;
}

const Head = ({ e, ink }: { e: Entry; ink?: boolean }) => (
  <>
    <div className="flex items-baseline justify-between gap-4">
      <span className={`text-sm ${ink ? 'text-[#4a4548]' : 'text-muted-foreground'}`}><b className={`font-semibold ${ink ? 'text-[#1a1214]' : 'text-foreground'}`}>{e.org}</b> · {e.place}</span>
      <span className={`whitespace-nowrap text-sm ${ink ? 'text-[#4a4548]' : 'text-muted-foreground'}`}>{e.dates}</span>
    </div>
    <h3 className={`mt-1 font-heading text-xl font-bold sm:text-2xl ${ink ? 'text-[#1a1214]' : ''}`}>{e.title}</h3>
  </>
);

const Body = ({ e, ink }: { e: Entry; ink?: boolean }) => (
  <div className="px-5 pb-6 sm:px-7">
    <ul className="space-y-2">
      {e.bullets.map((b, k) => (
        <li key={k} className={`relative pl-4 text-[0.94rem] ${ink ? 'text-[#3a3538] [&_strong]:text-[#1a1214]' : 'text-muted-foreground [&_strong]:text-foreground'}`}>
          <span className={`absolute left-0 top-[0.65em] size-1 rounded-full ${ink ? 'bg-[#1a1214]' : 'bg-muted-foreground'}`} aria-hidden />
          <span dangerouslySetInnerHTML={{ __html: b }} />
        </li>
      ))}
    </ul>
    {e.link && <Button asChild className="mt-5"><a href={e.link.href}>{e.link.label}</a></Button>}
    {e.tags && <p className={`mt-4 text-sm ${ink ? 'text-[#4a4548]' : 'text-faint'}`}>{e.tags.join(' · ')}</p>}
  </div>
);

export function CardBook({ items, label, focus }: { items: Entry[]; label: string; focus?: { id: string; n: number } }) {
  const [open, setOpen] = useState(items[0].id);   // newest first, so the latest opens by default
  const flat = useFlat();
  useEffect(() => { if (focus && items.some(i => i.id === focus.id)) setOpen(focus.id); }, [focus]);
  const at = Math.max(0, items.findIndex(i => i.id === open));

  if (flat)
    return (
      <div className="space-y-4">
        {items.map((e, i) => (
          <Card key={e.id} id={`card-${e.id}`} className={`dog-ear ${i === 0 ? 'bg-[#2c2c31]' : 'bg-[#222226]'}`}><div className="p-5 sm:px-7"><Head e={e} /></div><Body e={e} /></Card>
        ))}
      </div>
    );

  return (
    <Accordion
      type="single" collapsible={false} aria-label={label}
      value={open} onValueChange={v => v && setOpen(v)}
      className="space-y-3"
    >
      {items.map((e, i) => {
        const isOpen = e.id === open;
        const d = Math.abs(i - at);
        return (
          <AccordionItem
            key={e.id} value={e.id} id={`card-${e.id}`}
            className={`relative isolate origin-center transition-[rotate,opacity,filter] duration-500 ease-[cubic-bezier(.34,1.3,.5,1)] hover:!opacity-100 hover:!rotate-0 ${isOpen ? 'drop-shadow-[0_22px_24px_rgba(0,0,0,.45)]' : ''}`}
            style={isOpen ? undefined : { opacity: OPACITY[Math.min(d, 3)], rotate: `${i % 2 ? 1.4 : -1.4}deg` }}
          >
            <span aria-hidden className="dog-ear absolute inset-0 -z-10 transition-[translate,opacity] duration-500 ease-[cubic-bezier(.34,1.3,.5,1)]" style={{ position: 'absolute', inset: 0, background: PLATES[i % 4], opacity: isOpen ? 1 : 0, translate: isOpen ? '8px 8px' : '0 0' }} />
            <Card className={`dog-ear ${isOpen ? 'rounded-[3px] bg-[#2c2c31]' : ''}`}>
              <AccordionHeader asChild><div>
                <AccordionTrigger className="cursor-pointer p-5 sm:px-7"><Head e={e} /></AccordionTrigger>
              </div></AccordionHeader>
              <AccordionContent><Body e={e} /></AccordionContent>
            </Card>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
