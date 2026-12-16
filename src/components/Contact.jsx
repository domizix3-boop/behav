import { Clock, MapPin } from 'lucide-react';
import { AREA, CONTACT, HOURS } from '../lib/data.js';
import { Reveal, WhatsAppButton } from './ui.jsx';

export default function Contact() {
  return (
    <section id="contact" className="px-3 py-3 sm:px-5 sm:py-5">
      <div className="on-dark relative overflow-hidden rounded-5xl bg-accent-ground text-cream">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_100%_100%,rgba(201,123,60,.75),rgba(165,90,38,0)_70%)]" />
        <div className="wrap relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h2 className="text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-6xl">{CONTACT.title}</h2>
            <p className="mt-6 max-w-xl text-[1.075rem] leading-relaxed sm:text-lg">{CONTACT.text}</p>
            <WhatsAppButton size="xl" className="mt-9 w-full sm:w-auto">
              {CONTACT.button}
            </WhatsAppButton>
            <ul className="mt-10 flex flex-col gap-4 sm:flex-row sm:gap-10">
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span><span className="sr-only">Opening hours: </span>{HOURS}</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span><span className="sr-only">Area covered: </span>{AREA}</span>
              </li>
            </ul>
          </Reveal>
          <Reveal className="hidden lg:col-span-5 lg:block" delay={0.1}>
            <div className="overflow-hidden rounded-[2.25rem] rounded-tl-[7rem] shadow-lift">
              <img src={CONTACT.image.src} alt={CONTACT.image.alt} loading="lazy" decoding="async" width="1200" height="800" className="aspect-[4/5] w-full object-cover object-[40%_50%] transition-transform duration-700 ease-out hover:scale-[1.03]" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
