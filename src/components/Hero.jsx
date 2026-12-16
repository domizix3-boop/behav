import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Star } from 'lucide-react';
import { HERO } from '../lib/data.js';
import { EASE, WhatsAppButton } from './ui.jsx';

export default function Hero() {
  const reduce = useReducedMotion();
  const enter = (i) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, ease: EASE, delay: 0.15 + i * 0.14 },
  });

  return (
    <section id="top" className="relative overflow-hidden pt-[4.5rem] sm:pt-20">
      {/* Warm tint behind the photo, painted as a gradient (no blur filter). */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_85%_30%,rgba(241,220,198,.75),rgba(247,243,236,0)_70%)]" />

      <div className="wrap relative grid items-center gap-10 pb-14 pt-8 sm:pt-12 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12 lg:gap-12 lg:pb-16 lg:pt-6">
        <div className="lg:col-span-6">
          <motion.p {...enter(0)} className="inline-flex items-center gap-2 rounded-full bg-cream-50 px-4 py-2 text-sm font-medium text-ink shadow-soft ring-1 ring-ink/5">
            <Star className="h-4 w-4 fill-accent text-accent" aria-hidden="true" strokeWidth={1.5} />
            {HERO.badge}
          </motion.p>

          <motion.h1
            {...enter(1)}
            className="mt-6 text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.4rem]"
          >
            {HERO.title}
          </motion.h1>

          <motion.p {...enter(2)} className="lead mt-6 max-w-[34rem]">
            {HERO.text}
          </motion.p>

          <motion.div {...enter(3)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <WhatsAppButton size="xl">{HERO.primary}</WhatsAppButton>
            <a
              href="#services"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-4 font-semibold text-olive-800 underline decoration-olive/30 decoration-2 underline-offset-[6px] transition-colors duration-200 hover:decoration-olive sm:justify-start"
            >
              {HERO.secondary}
              <ArrowDown className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="relative lg:col-span-6"
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.25rem] rounded-tr-[7rem] bg-cream-300 shadow-lift sm:aspect-[5/4] lg:aspect-auto lg:h-[min(76svh,44rem)]">
            <img
              src={HERO.image.src}
              srcSet={HERO.image.srcSet}
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt={HERO.image.alt}
              width="1920"
              height="1440"
              fetchpriority="high"
              decoding="async"
              className="h-full w-full object-cover object-[50%_30%]"
            />
          </div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.9 }}
            className="absolute -bottom-5 left-5 rounded-2xl bg-cream-50 px-5 py-3 font-hand text-[1.7rem] leading-none text-accent-deep shadow-lift sm:left-8 lg:-left-6 lg:bottom-10"
          >
            {HERO.note}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
