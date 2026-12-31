import SplitText from '../components/SplitText/SplitText';

const links = [
  { label: 'Email', value: 'mfuzail7820@gmail.com', href: 'mailto:mfuzail7820@gmail.com' },
  { label: 'GitHub', value: 'github.com/dayumcodes', href: 'https://github.com/dayumcodes' },
  { label: 'LinkedIn', value: 'in/mohammed-fuzail-2k24', href: 'https://linkedin.com/in/mohammed-fuzail-2k24' },
];

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.07]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_120%,rgba(231,179,122,0.12),transparent_70%)]" />

      <div className="relative mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-ember/70">04 — Contact</span>

        <h2 className="mt-6 font-serif text-[clamp(2.6rem,7vw,5.4rem)] italic leading-[0.95] tracking-[-0.01em] text-bone">
          <SplitText
            text="Let's build something."
            tag="span"
            splitType="words, chars"
            delay={28}
            duration={0.9}
            ease="power3.out"
            from={{ opacity: 0, y: '0.4em' }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.3}
            textAlign="left"
          />
        </h2>

        <p className="mt-6 max-w-xl text-[0.98rem] leading-[1.7] text-bone/55">
          Open to remote AI and full-stack roles anywhere, and to freelance work. Fastest way in is email — I read all of
          it.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.07] sm:grid-cols-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('mailto') ? undefined : '_blank'}
              rel={link.href.startsWith('mailto') ? undefined : 'noreferrer noopener'}
              className="group bg-white/[0.015] p-6 transition-colors hover:bg-white/[0.04]"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/30">{link.label}</span>
              <div className="mt-3 flex items-center justify-between gap-3 text-[0.95rem] text-bone/80 group-hover:text-ember">
                <span className="break-all">{link.value}</span>
                <span className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100">↗</span>
              </div>
            </a>
          ))}
        </div>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-bone/25">
          <span>Mohammed Fuzail · Kanpur, India</span>
          <span>Built with React, Vite, Tailwind and React Bits · on GitHub Pages</span>
        </footer>
      </div>
    </section>
  );
}
