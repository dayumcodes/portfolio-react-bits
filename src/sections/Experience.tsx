import AnimatedContent from '../components/AnimatedContent/AnimatedContent';

const roles = [
  {
    company: 'TechXoetic',
    title: 'Software Engineer',
    period: '08/2024 — Present',
    place: 'Remote',
    points: [
      'Built and shipped OpenAI chat assistants that answer customers from each client’s own product listings, live for real users, with tool calling and retrieval in production.',
      'Architected a ride-hailing platform: rider and driver apps in React Native, admin and super-admin dashboards in Next.js, a Node.js/Express API with real-time tracking over WebSockets, on Azure SQL and Cosmos DB.',
      'Led a creator marketplace with contracts, milestone workflows and Stripe Connect payouts, and built AI creative tools on a React and TypeScript front end.',
    ],
  },
  {
    company: 'Infosys',
    title: 'System Engineer',
    period: '03/2022 — 07/2024',
    place: 'India',
    points: [
      'Automated Power Platform solution exports and imports across environments with the Power Platform CLI, Azure DevOps pipelines and PowerShell.',
      'Built custom connectors, virtual tables and Power Automate flows for REST data exchange between Dynamics 365, external systems and Power Pages.',
    ],
  },
];

const openSource = {
  name: 'Nock',
  what: 'open-source Windows taskbar replacement, Rust and Win32',
  points: [
    'Added a right-edge mode: the bar becomes a vertical strip with the notch, tray and dropdowns rotated, and pointer input mapped back through the rotation.',
    'Moved edge geometry into a new layout module with unit tests, plus an edge config key with a tray switch and migration for existing configs.',
    '13 files changed, +665 / −112, built locally with cargo on Windows 11.',
  ],
  href: 'https://github.com/dayumcodes/Nock',
  label: 'Pull request #75',
};

export default function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:px-10 md:py-32">
      <div className="border-b border-white/[0.07] pb-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-ember/70">03 — Experience</span>
        <h2 className="mt-4 text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.05] tracking-[-0.03em]">
          Where the
          <span className="font-serif italic text-ember"> hours</span> went.
        </h2>
      </div>

      <div className="mt-4">
        {roles.map((role, index) => (
          <AnimatedContent key={role.company} distance={20} duration={0.8} delay={index * 0.08} threshold={0.2} once>
            <div className="grid grid-cols-1 gap-6 border-b border-white/[0.06] py-10 md:grid-cols-[200px_1fr] md:gap-12">
              <div className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-bone/35">
                <div className="text-bone/60">{role.period}</div>
                <div className="mt-1">{role.place}</div>
              </div>
              <div>
                <h3 className="text-xl font-medium tracking-[-0.01em] text-bone">
                  {role.title}
                  <span className="text-bone/35"> · </span>
                  <span className="text-ember">{role.company}</span>
                </h3>
                <ul className="mt-5 space-y-3">
                  {role.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[0.92rem] leading-[1.7] text-bone/55">
                      <span className="mt-[0.65em] h-px w-4 shrink-0 bg-bone/25" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedContent>
        ))}
      </div>

      <div className="mt-16 rounded-2xl border border-white/[0.07] bg-white/[0.015] p-7 md:p-9">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-ember/70">Open source</span>
            <h3 className="mt-3 text-xl font-medium tracking-[-0.01em]">
              {openSource.name} <span className="text-bone/40">— {openSource.what}</span>
            </h3>
          </div>
          <a
            href={openSource.href}
            target="_blank"
            rel="noreferrer noopener"
            className="link-underline font-mono text-[10px] uppercase tracking-[0.18em] text-bone/60 hover:text-ember"
          >
            {openSource.label} ↗
          </a>
        </div>
        <ul className="mt-6 space-y-3">
          {openSource.points.map((point) => (
            <li key={point} className="flex gap-3 text-[0.92rem] leading-[1.7] text-bone/55">
              <span className="mt-[0.65em] h-px w-4 shrink-0 bg-bone/25" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-bone/25">
          B.Tech, Computer Engineering — Jamia Millia Islamia, New Delhi, 2021
        </p>
      </div>
    </section>
  );
}
