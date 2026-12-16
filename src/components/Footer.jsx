import { BRAND_FULL, FOOTER, NAV, waLink } from '../lib/data.js';
import { Logo } from './Navbar.jsx';
import { WhatsAppIcon } from './ui.jsx';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="pb-10 pt-16">
      <div className="wrap">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 leading-relaxed text-ink-soft">{FOOTER.line}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 sm:flex sm:gap-2">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="inline-flex min-h-[44px] items-center px-0 font-medium text-ink underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors duration-200 hover:decoration-accent sm:px-3">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Carol on WhatsApp"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-whatsapp text-whatsapp-ink shadow-soft transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <WhatsAppIcon className="h-6 w-6" />
          </a>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-ink/10 pt-6 text-sm text-ink-soft sm:flex-row sm:justify-between">
          <p>© {year} {BRAND_FULL}. All rights reserved.</p>
          <p>{FOOTER.credits}</p>
        </div>
      </div>
    </footer>
  );
}
