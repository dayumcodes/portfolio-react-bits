import CountUp from '../components/CountUp/CountUp';
import ScrollReveal from '../components/ScrollReveal/ScrollReveal';

const skills: { group: string; items: string }[] = [
  {
    group: 'AI & LLM',
    items: 'OpenAI API · tool calling · retrieval (RAG) · LangChain / LangGraph · Vercel AI SDK · LLM evaluation and prompt testing · vector databases',
  },
  {
    group: 'Backend',
    items: 'Node.js · Express · FastAPI · Django · REST · WebSockets · OAuth and webhooks · server-sent events',
  },
  {
    group: 'Frontend',
    items: 'React · Next.js · React Native · TypeScript · Redux · Tailwind CSS',
  },
  {
    group: 'Data & infra',
    items: 'PostgreSQL · MongoDB · Redis · Azure SQL · Cosmos DB · Docker · CI/CD · Azure App Service and Functions · Grafana',
  },
  {
    group: 'Microsoft platform',
    items: 'Power Apps · Power Automate · Power Pages · Dynamics 365 · Microsoft Graph · Copilot Studio',
  },
  {
    group: 'Languages',
    items: 'Python · TypeScript · JavaScript · SQL · C# · Rust (Windows desktop)',
  },
];

const stack = [
  'Python',
  'TypeScript',
  'React',
  'Next.js',
  'React Native',
  'Node.js',
  'FastAPI',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'Azure',
  'Docker',
  'OpenAI',
  'LangGraph',
  'RAG',
  'MCP',
  'Frappe',
  'Flutter',
  'Electron',
  'Rust',
];

const stats = [
  { to: 4.5, suffix: '', decimals: 1, label: 'years shipping software' },
  { to: 2, suffix: '', decimals: 0, label: 'companies, both remote' },
  { to: 8, suffix: '', decimals: 0, label: 'builds in this portfolio' },
  { to: 1, suffix: '', decimals: 0, label: 'open-source pull request upstream' },
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 border-y border-white/[0.06] bg-ink-2/40">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-ember/70">02 — About</span>
            <h2 className="mt-4 text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.05] tracking-[-0.03em]">
              I direct the tools,
              <span className="font-serif italic text-ember"> own the outcome</span>.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-bone/45">
              Most of my code is written with AI in the loop. The architecture, the trade-offs and the shipping are mine;
              the typing is shared. That is how I get production work out on my own.
            </p>
          </div>

          <div className="pt-1">
            <ScrollReveal
              baseOpacity={0.12}
              enableBlur
              blurStrength={7}
              baseRotation={0}
              textClassName="text-[clamp(1.15rem,2vw,1.5rem)] font-normal leading-[1.6] tracking-[-0.01em] text-bone/75"
            >
              I started in Microsoft platform work at Infosys — Power Apps, Dynamics 365, Azure DevOps pipelines. Since
              2024 at TechXoetic I have been building the AI side of products: OpenAI assistants that answer from each
              client&apos;s own catalogue, retrieval and tool calling behind them, a creator marketplace with Stripe
              payouts, and a ride-hailing platform end to end. Outside work I build my own things: a browser racing game,
              Windows tools, an LMS, and a chat app that keeps its own history.
            </ScrollReveal>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-6 border-t border-white/[0.07] pt-10 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] leading-none text-bone">
                <CountUp
                  to={stat.to}
                  from={0}
                  duration={1.6}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                  trigger="view"
                  className="tabular-nums"
                />
              </div>
              <div className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-bone/35">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2">
          {skills.map((skill) => (
            <div key={skill.group} className="border-t border-white/[0.07] pt-4">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-ember/70">{skill.group}</h3>
              <p className="mt-3 text-[0.9rem] leading-[1.7] text-bone/55">{skill.items}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="marquee overflow-hidden border-t border-white/[0.06] py-5">
        <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
          {[...stack, ...stack].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-10 font-mono text-[11px] uppercase tracking-[0.24em] text-bone/25"
            >
              {item}
              <span className="text-ember/30">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
