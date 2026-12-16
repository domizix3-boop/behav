import { motion, useReducedMotion } from 'framer-motion';
import { WHY } from '../lib/data.js';
import { ICONS, Reveal, rise, stagger } from './ui.jsx';

export default function WhyChooseUs() {
  const reduce = useReducedMotion();
  return (
    <section id="why" className="on-dark bg-olive py-20 text-cream sm:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="overflow-hidden rounded-[2.25rem] rounded-bl-[7rem] bg-olive-700">
            <img src={WHY.image.src} alt={WHY.image.alt} loading="lazy" decoding="async" width="1200" height="800" className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03] lg:aspect-[4/5]" />
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="h2">{WHY.title}</h2>
            <p className="mt-5 max-w-xl text-[1.075rem] leading-relaxed text-cream sm:text-lg">{WHY.text}</p>
          </Reveal>
          <motion.ul
            className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2"
            variants={stagger}
            initial={reduce ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          >
            {WHY.points.map((p) => {
              const Icon = ICONS[p.icon];
              return (
                <motion.li key={p.title} variants={rise}>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cream/10 text-cream ring-1 ring-cream/15">
                    <Icon className="h-6 w-6" aria-hidden="true" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.01em]">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-cream">{p.text}</p>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
