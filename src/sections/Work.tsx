import AnimatedContent from '../components/AnimatedContent/AnimatedContent';
import SpotlightCard from '../components/SpotlightCard/SpotlightCard';
import { alsoBuilt, work } from '../data/work';

function Card({ item, index }: { item: (typeof work)[number]; index: number }) {
  return (
    <AnimatedContent
      distance={26}
      duration={0.9}
      delay={Math.min(index * 0.05, 0.25)}
      threshold={0.15}
      once
      className="h-full"
    >
      <SpotlightCard
        spotlightColor="rgba(231,179,122,0.13)"
        className="group flex h-full flex-col justify-between gap-10 rounded-2xl border border-white/[0.07] bg-white/[0.015] p-7 transition-colors duration-500 hover:border-white/15 md:p-8"
      >
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-mono text-[10px] tracking-[0.2em] text-bone/30">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ember/70">{item.kind}</span>
          </div>

          <h3 className="mt-7 text-2xl font-medium tracking-[-0.02em] text-bone md:text-[1.6rem]">{item.title}</h3>
          <p className="mt-3 text-[0.95rem] leading-[1.65] text-bone/55">{item.blurb}</p>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/[0.08] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-bone/40"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.06] pt-4">
            {item.links?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="link-underline font-mono text-[10px] uppercase tracking-[0.18em] text-bone/70 transition-colors hover:text-ember"
              >
                {link.label} ↗
              </a>
            ))}
            {item.aside && (
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone/25">{item.aside}</span>
            )}
          </div>
        </div>
      </SpotlightCard>
    </AnimatedContent>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:px-10 md:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/[0.07] pb-8">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-ember/70">01 — Selected work</span>
          <h2 className="mt-4 text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.05] tracking-[-0.03em]">
            Things I built,
            <span className="font-serif italic text-ember"> shipped</span> and still run.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-bone/45">
          Products, apps and tools — some public, some private builds. Every link goes to the live thing.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
        {work.map((item, index) => (
          <Card key={item.id} item={item} index={index} />
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-baseline gap-x-8 gap-y-3 font-mono text-[10px] uppercase tracking-[0.18em] text-bone/35">
        <span className="text-bone/25">Also</span>
        {alsoBuilt.map((item) => (
          <span key={item.label}>
            {item.href ? (
              <a href={item.href} target="_blank" rel="noreferrer noopener" className="link-underline hover:text-ember">
                {item.label}
              </a>
            ) : (
              <span className="text-bone/60">{item.label}</span>
            )}{' '}
            <span className="normal-case tracking-normal text-bone/30">— {item.note}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
