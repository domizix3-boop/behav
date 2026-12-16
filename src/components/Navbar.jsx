import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV } from '../lib/data.js';
import { goTo } from '../lib/scroll.js';
import { EASE, WhatsAppButton } from './ui.jsx';

// The brand mark: the same filled paw as the favicon.
export function PawMark({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="8 10 48 42" className={className} fill="currentColor" aria-hidden="true">
      <ellipse cx="32" cy="40" rx="11" ry="9" />
      <ellipse cx="19" cy="28" rx="4.6" ry="6" transform="rotate(-18 19 28)" />
      <ellipse cx="27.5" cy="20.5" rx="4.6" ry="6.2" transform="rotate(-6 27.5 20.5)" />
      <ellipse cx="36.5" cy="20.5" rx="4.6" ry="6.2" transform="rotate(6 36.5 20.5)" />
      <ellipse cx="45" cy="28" rx="4.6" ry="6" transform="rotate(18 45 28)" />
    </svg>
  );
}

export function Logo({ onClick, light = false }) {
  return (
    <a href="#top" onClick={onClick} className="group flex min-h-[44px] items-center gap-2.5" aria-label={`${BRAND}, back to top`}>
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-olive text-cream transition-transform duration-500 ease-out group-hover:-rotate-12">
        <PawMark className="h-[1.35rem] w-[1.35rem]" />
      </span>
      <span className={`font-display text-[1.55rem] font-semibold leading-none tracking-[-0.02em] ${light ? 'text-cream' : 'text-ink'}`} style={{ fontVariationSettings: "'SOFT' 100" }}>
        {BRAND}
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const btnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    // Keep keyboard and screen readers inside the open menu.
    const behind = [document.getElementById('main'), document.querySelector('footer')].filter(Boolean);
    behind.forEach((el) => el.setAttribute('inert', ''));
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      behind.forEach((el) => el.removeAttribute('inert'));
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <a href="#main" className="sr-only z-[80] rounded-full bg-ink px-5 py-3 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ease-out ${
          scrolled || open ? 'bg-cream/95 shadow-[0_1px_0_rgba(58,51,43,.08),0_12px_30px_-22px_rgba(58,51,43,.45)] supports-[backdrop-filter]:bg-cream/85 supports-[backdrop-filter]:backdrop-blur-md' : 'bg-transparent'
        }`}
        data-scrolled={scrolled ? 'true' : 'false'}
      >
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-4 sm:h-20">
          <Logo onClick={close} />

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    className="group relative inline-flex min-h-[44px] items-center px-3.5 text-[0.95rem] font-medium text-ink transition-colors duration-200 hover:text-olive-800"
                  >
                    {n.label}
                    <span className="absolute inset-x-3.5 bottom-2 h-[2px] origin-left scale-x-0 rounded-full bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <WhatsAppButton size="md" className="hidden md:inline-flex">
              WhatsApp
            </WhatsAppButton>
            <button
              ref={btnRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-12 w-12 place-items-center rounded-2xl bg-cream-50 text-ink shadow-soft ring-1 ring-ink/5 transition-transform duration-150 active:scale-95 md:hidden"
            >
              {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="menu"
            className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 flex flex-col bg-cream px-5 pb-8 pt-6 sm:top-20 md:hidden"
            initial={reduce ? { opacity: 0 } : { x: '100%' }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.38, ease: [0.32, 0.72, 0, 1] }}
          >
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {NAV.map((n, i) => (
                  <motion.li
                    key={n.id}
                    initial={reduce ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, ease: EASE, delay: 0.08 + i * 0.05 }}
                    className="border-b border-ink/10"
                  >
                    <a href={`#${n.id}`} onClick={(e) => { close(); goTo(n.id)(e); }} className="flex min-h-[64px] items-center font-display text-[2rem] font-semibold tracking-[-0.02em] text-ink">
                      {n.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto">
              <WhatsAppButton size="xl" className="w-full" onClick={close}>
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
