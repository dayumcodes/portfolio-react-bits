import { useEffect, useState } from 'react';

const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? 'border-b border-white/[0.06] bg-ink/70 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <a
          href="#top"
          className="font-mono text-[11px] uppercase tracking-[0.3em] text-bone/70 transition-colors hover:text-bone"
        >
          MF<span className="text-ember">.</span>
        </a>

        <nav className="hidden items-center gap-8 sm:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-underline font-mono text-[11px] uppercase tracking-[0.2em] text-bone/45 transition-colors hover:text-bone"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="mailto:mfuzail7820@gmail.com"
          className="group flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-bone/55 transition-colors hover:text-bone"
        >
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-ember" />
          <span className="hidden sm:inline">Open to remote roles</span>
          <span className="sm:hidden">Email</span>
        </a>
      </div>
    </header>
  );
}
