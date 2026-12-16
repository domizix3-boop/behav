import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS, TESTIMONIALS_INTRO } from '../lib/data.js';
import { EASE, Reveal, Stars } from './ui.jsx';

const AUTOPLAY_MS = 6500;

export default function Testimonials() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = TESTIMONIALS.length;
  const go = useCallback((i) => setIndex((i + count) % count), [count]);

  useEffect(() => {
    if (reduce || paused) return undefined;
    const t = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [reduce, paused, count]);

  const autoplay = !reduce && !paused;

  return (
    <section id="testimonials" className="py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <h2 className="h2 text-ink">What owners say about working with Carol</h2>
          <div className="mt-8 flex items-center gap-4">
            <span className="font-display text-6xl font-semibold leading-none tracking-[-0.03em] text-ink">5.0</span>
            <span>
              <Stars className="h-5 w-5" label="Rated 5.0 out of 5" />
              <span className="mt-1 block text-sm text-ink-soft">{TESTIMONIALS_INTRO}</span>
            </span>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={0.1}>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Reviews from dog owners"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            className="relative"
          >
            <motion.div
              drag={reduce ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60 || info.velocity.x < -400) go(index + 1);
                else if (info.offset.x > 60 || info.velocity.x > 400) go(index - 1);
              }}
              className="grid cursor-grab touch-pan-y rounded-4xl bg-cream-50 p-7 shadow-soft active:cursor-grabbing sm:p-10"
              aria-live={autoplay ? 'off' : 'polite'}
            >
              {TESTIMONIALS.map((t, i) => {
                const active = i === index;
                return (
                  <motion.figure
                    key={t.author}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${count}`}
                    aria-hidden={!active}
                    className={`col-start-1 row-start-1 select-none ${active ? '' : 'pointer-events-none'}`}
                    initial={false}
                    animate={{ opacity: active ? 1 : 0, x: reduce ? 0 : active ? 0 : i < index ? -24 : 24 }}
                    transition={{ duration: 0.55, ease: EASE }}
                  >
                    <Quote className="h-10 w-10 fill-accent-light text-accent" aria-hidden="true" strokeWidth={1.5} />
                    <blockquote className="mt-5 font-display text-[1.45rem] font-medium leading-[1.35] tracking-[-0.01em] text-ink sm:text-[1.85rem]">
                      <p>{t.quote}</p>
                    </blockquote>
                    <figcaption className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <Stars />
                      <span className="font-semibold text-ink">{t.author}</span>
                    </figcaption>
                  </motion.figure>
                );
              })}
            </motion.div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-1">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.author}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show review ${i + 1}`}
                    aria-current={i === index ? 'true' : undefined}
                    className="grid h-11 w-11 place-items-center"
                  >
                    <span className={`block h-2.5 rounded-full transition-all duration-300 ease-out ${i === index ? 'w-7 bg-accent-deep' : 'w-2.5 bg-ink/25'}`} />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                {[
                  { label: 'Previous review', Icon: ChevronLeft, step: -1 },
                  { label: 'Next review', Icon: ChevronRight, step: 1 },
                ].map(({ label, Icon, step }) => (
                  <motion.button
                    key={label}
                    type="button"
                    onClick={() => go(index + step)}
                    aria-label={label}
                    className="grid h-12 w-12 place-items-center rounded-full bg-cream-50 text-ink shadow-soft ring-1 ring-ink/5 transition-colors duration-200 hover:bg-olive hover:text-cream"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
