import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, SERVICES_INTRO, STEPS, waLink } from '../lib/data.js';
import { EASE, ICONS, Reveal, rise, stagger } from './ui.jsx';

export default function Services() {
  const reduce = useReducedMotion();
  return (
    <section id="services" className="bg-cream-200/70 py-20 sm:py-28">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <h2 className="h2 text-ink">How I can help your dog</h2>
          <p className="lead mt-5">{SERVICES_INTRO}</p>
        </Reveal>

        <motion.ul
          className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          variants={stagger}
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        >
          {SERVICES.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <motion.li
                key={s.id}
                variants={rise}
                whileHover={reduce ? undefined : { scale: 1.03, transition: { duration: 0.3, ease: EASE } }}
                className="group flex flex-col rounded-4xl bg-cream-50 p-7 shadow-soft transition-shadow duration-300 ease-out hover:shadow-lift sm:p-8 md:last:col-span-2 lg:last:col-span-1"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent-light text-accent-deep transition-transform duration-300 ease-out group-hover:-rotate-6">
                  <Icon className="h-7 w-7" aria-hidden="true" strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 text-[1.6rem] font-semibold leading-tight tracking-[-0.02em] text-ink">{s.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{s.text}</p>
                <a
                  href={waLink(s.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex min-h-[44px] items-center gap-1.5 self-start font-semibold text-olive-800 underline decoration-olive/30 decoration-2 underline-offset-[6px] transition-colors duration-200 hover:decoration-olive"
                  aria-label={`Ask about this: ${s.title}, on WhatsApp`}
                >
                  Ask about this
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </motion.li>
            );
          })}
        </motion.ul>

        <Reveal className="mt-16">
          <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink">How it works</h3>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-olive font-display text-lg font-semibold text-cream" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold text-ink">{step.title}</p>
                  <p className="mt-1 leading-relaxed text-ink-soft">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
