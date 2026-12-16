import { motion, useReducedMotion } from 'framer-motion';
import {
  Award, BookOpenCheck, CalendarClock, Footprints, HeartHandshake, Leaf, MessageCircleHeart, PawPrint, Star, UserRound,
} from 'lucide-react';
import { waLink } from '../lib/data.js';

export const EASE = [0.22, 1, 0.36, 1];

export const ICONS = {
  award: Award,
  leaf: Leaf,
  paw: PawPrint,
  heart: HeartHandshake,
  walk: Footprints,
  user: UserRound,
  book: BookOpenCheck,
  support: MessageCircleHeart,
  calendar: CalendarClock,
};

// Press feedback shared by every button (brief: 1.05 on hover, 0.95 on tap).
export const press = { whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 }, transition: { type: 'spring', stiffness: 400, damping: 22 } };

// Fades and lifts its content once, the first time it enters the viewport.
export function Reveal({ as = 'div', children, className = '', delay = 0, x = 0, y = 24, ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Parent/child variants for staggered groups (cards, lists).
export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};
export const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

export function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.16l-.3-.18-3.07.89.9-3-.2-.31a8.2 8.2 0 1 1 6.87 3.76Zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.55.12-.17.24-.64.8-.78.96-.15.17-.29.19-.54.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.85 2.03c0 1.2.87 2.36 1 2.52.12.17 1.72 2.62 4.16 3.68 1.55.67 2.15.73 2.93.61.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.17-.47-.29Z" />
    </svg>
  );
}

const SIZES = {
  md: 'min-h-[48px] gap-2.5 px-5 text-[0.95rem]',
  lg: 'min-h-[56px] gap-3 px-7 text-base sm:text-[1.05rem]',
  xl: 'min-h-[64px] gap-3 px-6 text-base sm:px-8 sm:text-lg',
};

export function WhatsAppButton({ text, children, size = 'lg', className = '', ...rest }) {
  return (
    <motion.a
      href={waLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-full bg-whatsapp font-semibold text-whatsapp-ink shadow-soft transition-colors duration-200 hover:bg-whatsapp-hover ${SIZES[size]} ${className}`}
      {...press}
      {...rest}
    >
      <WhatsAppIcon className={size === 'md' ? 'h-5 w-5' : 'h-6 w-6'} />
      <span className="text-center leading-tight">{children}</span>
    </motion.a>
  );
}

export function Stars({ className = 'h-4 w-4', label = 'Rated 5 out of 5' }) {
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`${className} fill-accent text-accent`} aria-hidden="true" strokeWidth={1.5} />
      ))}
    </span>
  );
}
