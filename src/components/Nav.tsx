import { useState, useEffect } from 'react';

interface NavProps {
  currentPath?: string;
}

const WA_URL =
  'https://wa.me/60123456789?text=Hello%20Digital%20Hero.%20I%20would%20like%20to%20learn%20more%20about%20the%20RM2%2C000%20Managed%20Website%20System.';

const navLinks = [
  { label: 'Dental Clinics', href: '/dental' },
  { label: 'Law Firms', href: '/law-firm' },
  { label: 'How It Works', href: '/#process' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'FAQs', href: '/#faq' },
];

const WhatsAppIcon = () => (
  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const MenuIcon = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export default function Nav({ currentPath = '/' }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Close mobile menu on route change */
  useEffect(() => setOpen(false), [currentPath]);

  return (
    <header className="sticky top-0 z-50">
      {/* ── Announcement bar ── */}
      <div className="bg-dh-blue text-white text-center text-sm py-2 px-4">
        <span className="font-medium">Only 5 new website projects accepted each month.</span>
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-2 underline font-semibold hover:no-underline transition-all"
        >
          Chat on WhatsApp →
        </a>
      </div>

      {/* ── Main nav ── */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-white shadow-md py-3'
            : 'bg-white/97 backdrop-blur-md py-4'
        } border-b border-dh-border`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 group" aria-label="Digital Hero home">
            <div className="w-8 h-8 bg-dh-navy rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white font-heading font-bold text-xs tracking-wide">DH</span>
            </div>
            <span className="font-heading font-bold text-dh-navy text-[17px] group-hover:text-dh-blue transition-colors duration-200">
              Digital Hero
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-7" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-dh-blue ${
                    currentPath === link.href ? 'text-dh-blue' : 'text-dh-navy-700'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-dh-blue text-white text-sm font-semibold px-4 py-2.5 rounded-lg hover:bg-dh-blue-l transition-colors duration-200 cursor-pointer"
          >
            <WhatsAppIcon />
            WhatsApp Us
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-dh-navy rounded-lg hover:bg-dh-bg transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile dropdown */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-white border-t border-dh-border px-4 py-5 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`block py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                  currentPath === link.href
                    ? 'bg-blue-50 text-dh-blue'
                    : 'text-dh-navy-700 hover:bg-dh-bg hover:text-dh-blue'
                }`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-dh-blue text-white text-sm font-semibold px-4 py-3 rounded-lg"
              >
                <WhatsAppIcon />
                Chat With Us on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
