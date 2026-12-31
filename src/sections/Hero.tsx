import LightRays from '../components/LightRays/LightRays';
import SplitText from '../components/SplitText/SplitText';
import BlurText from '../components/BlurText/BlurText';
import RotatingText from '../components/RotatingText/RotatingText';

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <LightRays
          raysOrigin="top-center"
          raysColor="#e7b37a"
          raysSpeed={0.55}
          lightSpread={0.85}
          rayLength={1.6}
          rayDensity={0.9}
          raySharpness={0.7}
          glow={0.55}
          haze={0.4}
          atmosphere={0.35}
          intensity={0.9}
          saturation={0.9}
          fadeDistance={1.25}
          followMouse
          mouseInfluence={0.12}
          noiseAmount={0.06}
          distortion={0.03}
          opacity={0.62}
          maxDevicePixelRatio={1.6}
          className="opacity-80"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(231,179,122,0.10),transparent_60%)]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink via-ink/80 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-6 pt-28 pb-24 md:px-10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.24em] text-bone/40">
          <span className="text-bone/60">AI application engineer</span>
          <span className="h-px w-8 bg-bone/20" />
          <span>Full-stack</span>
          <span className="h-px w-8 bg-bone/20" />
          <span>Kanpur, India · remote worldwide</span>
        </div>

        <h1 className="mt-8 leading-[0.86]">
          <span className="block font-sans text-[clamp(2.7rem,8.4vw,6.4rem)] font-medium tracking-[-0.04em] text-bone">
            <SplitText
              text="Mohammed"
              tag="span"
              splitType="chars"
              delay={26}
              duration={0.9}
              ease="power3.out"
              from={{ opacity: 0, y: '0.5em', rotateX: -40 }}
              to={{ opacity: 1, y: 0, rotateX: 0 }}
              trigger="load"
              textAlign="left"
            />
          </span>
          <span className="mt-1 block font-serif text-[clamp(3.4rem,10.5vw,8.2rem)] italic leading-[0.82] tracking-[-0.01em] text-ember">
            <SplitText
              text="Fuzail"
              tag="span"
              splitType="chars"
              delay={40}
              duration={1.1}
              ease="power3.out"
              from={{ opacity: 0, y: '0.6em' }}
              to={{ opacity: 1, y: 0 }}
              trigger="load"
              textAlign="left"
            />
          </span>
        </h1>

        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-bone/35">
          <span>Now</span>
          <span className="inline-flex h-[1.35em] items-center overflow-hidden">
            <RotatingText
            texts={[
              'LLM features in production',
              'RAG and tool calling',
              'React · Node · Python',
              'agent workflows',
              'shipping with AI in the loop',
            ]}
            rotationInterval={2800}
            staggerDuration={0.015}
            splitBy="characters"
            mainClassName="text-ember/90"
            elementLevelClassName="tracking-[0.16em]"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-110%', opacity: 0 }}
            transition={{ type: 'spring', damping: 24, stiffness: 240 }}
            />
          </span>
        </div>

        <div className="mt-10 max-w-2xl">
          <BlurText
            text="Four and a half years building production web and mobile apps with LLM features real customers use — assistants that answer from a client's own catalogue, AI tools inside a creator marketplace, and the tool calling and retrieval underneath them. Software engineer at TechXoetic."
            animateBy="words"
            direction="top"
            delay={22}
            stepDuration={0.35}
            className="text-[clamp(1rem,1.5vw,1.15rem)] leading-[1.7] text-bone/65"
          />
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-bone px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-ember"
          >
            Selected work
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </a>
          <a
            href="mailto:mfuzail7820@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm text-bone/80 transition-colors hover:border-ember/60 hover:text-bone"
          >
            mfuzail7820@gmail.com
          </a>
          <div className="ml-1 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/40">
            <a href="https://github.com/dayumcodes" className="link-underline hover:text-bone">
              GitHub
            </a>
            <a href="https://linkedin.com/in/mohammed-fuzail-2k24" className="link-underline hover:text-bone">
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 mx-auto flex max-w-6xl items-center justify-between px-6 font-mono text-[10px] uppercase tracking-[0.24em] text-bone/25 md:px-10">
        <span>Scroll</span>
        <span className="hidden sm:inline">Portfolio — 2026</span>
      </div>
    </section>
  );
}
