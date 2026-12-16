import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ABOUT } from '../lib/data.js';
import { EASE, ICONS } from './ui.jsx';

// Photo and text slide in from opposite sides the first time the section is on screen (brief: useInView).
export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const reduce = useReducedMotion();
  const from = (x) => (reduce ? false : { opacity: 0, x });
  const to = inView || reduce ? { opacity: 1, x: 0 } : undefined;
  const t = (delay) => ({ duration: 0.8, ease: EASE, delay });

  return (
    <section id="about" ref={ref} className="overflow-x-clip py-20 sm:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div initial={from(-56)} animate={to} transition={t(0)} className="mx-auto w-full max-w-[26rem] lg:col-span-5 lg:max-w-none">
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-2 translate-x-2 translate-y-3 rounded-[58%_42%_47%_53%/49%_55%_45%_51%] bg-olive-100 sm:-inset-3 sm:translate-x-4 sm:translate-y-4" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[58%_42%_47%_53%/49%_55%_45%_51%] bg-cream-300 shadow-lift">
              <img src={ABOUT.image.src} alt={ABOUT.image.alt} loading="lazy" decoding="async" width="1000" height="1333" className="h-full w-full object-cover object-[50%_60%]" />
            </div>
          </div>
        </motion.div>

        <motion.div initial={from(56)} animate={to} transition={t(0.12)} className="lg:col-span-7">
          <h2 className="h2 text-ink">{ABOUT.title}</h2>
          <div className="mt-6 space-y-4">
            {ABOUT.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="lead max-w-[38rem]">{p}</p>
            ))}
          </div>
          <p className="mt-4 font-hand text-[2.4rem] leading-none text-accent-deep">
            <span className="sr-only">Signed, </span>
            {ABOUT.signature}
          </p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {ABOUT.highlights.map((h) => {
              const Icon = ICONS[h.icon];
              return (
                <li key={h.title} className="rounded-3xl bg-cream-50 p-5 shadow-soft">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-olive-50 text-olive-800">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold leading-snug tracking-[-0.01em] text-ink">{h.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">{h.text}</p>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
