export type WorkItem = {
  id: string;
  kind: string;
  title: string;
  blurb: string;
  tags: string[];
  links?: { label: string; href: string }[];
  aside?: string;
};

export const work: WorkItem[] = [
  {
    id: 'ramprush',
    kind: 'Own product',
    title: 'RampRush',
    blurb:
      'A browser 3D racing game: chase a swerving flatbed truck, hit the ramp, hold the drift. Free single player against AI rivals at three difficulty tiers, plus paid multiplayer lobbies joined by a four-character room code. Built and launched with a co-founder.',
    tags: ['Browser 3D', 'Multiplayer', 'Product'],
    links: [{ label: 'tryramprush.com', href: 'https://tryramprush.com' }],
  },
  {
    id: 'propman',
    kind: 'Mobile',
    title: 'PropMan+',
    blurb:
      'Worked on this property-management app for owners, tenants and security staff: maintenance requests, visitor passes, invoices and notices, with Firebase authentication and push notifications. Flutter and Firebase, on Google Play and the App Store.',
    tags: ['Flutter', 'Firebase', 'iOS + Android'],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.propman_plus' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/propman/id6504612936' },
    ],
  },
  {
    id: 'learnesis',
    kind: 'In build',
    title: 'Learnesis',
    blurb:
      'A learning marketplace on Frappe Learning: instructor payouts and monthly payout queues, per-module unlocks, branded certificates with public verification, B2B company seats with CSV invites, and Stripe and Razorpay checkout.',
    tags: ['Frappe', 'Python', 'Vue', 'Payments'],
    aside: 'Private build',
  },
  {
    id: 'orbit',
    kind: 'Web app',
    title: 'Orbit',
    blurb:
      'A chat app in the browser, built end to end: React front end, Postgres for conversation history, Google sign-in, and inference through Groq with zero data retention.',
    tags: ['React', 'Postgres', 'Groq'],
    links: [{ label: 'orbit-chat-po6w.onrender.com', href: 'https://orbit-chat-po6w.onrender.com' }],
    aside: 'Free tier, so it may cold start',
  },
  {
    id: 'glancebar',
    kind: 'Desktop',
    title: 'GlanceBar',
    blurb:
      'A Windows top bar that replaces the taskbar: liquid-glass panels, auto-hide at the screen edge, window previews for minimised apps, media and system controls. Electron, iterated against real hardware with testers.',
    tags: ['Electron', 'Windows', 'WebGL'],
    aside: 'Private beta',
  },
  {
    id: 'screenmirror',
    kind: 'Desktop',
    title: 'ScreenMirror',
    blurb:
      'Turns a phone into a second Windows display: an extra virtual monitor is streamed to the phone browser over Wi-Fi with a QR handoff, on top of the open-source Virtual Display Driver.',
    tags: ['Windows', 'Streaming', 'Open source'],
    aside: 'Personal tool',
  },
  {
    id: 'attachflow',
    kind: 'Add-in',
    title: 'AttachFlow',
    blurb:
      'An Outlook add-in that saves attachments from incoming mail straight into OneDrive or SharePoint, inserts files into outgoing mail, and searches both from inside Outlook while respecting Microsoft 365 permissions.',
    tags: ['JavaScript', 'Microsoft Graph', 'Office'],
    links: [{ label: 'techxoetic.com/attachflow', href: 'https://techxoetic.com/attachflow' }],
  },
  {
    id: 'mcp',
    kind: 'AI tooling',
    title: 'Job-search MCP server',
    blurb:
      'A Python server on the official MCP SDK with five tools: live job search across free boards with no API key, and a local application tracker, wired into Cursor as a working MCP client setup.',
    tags: ['MCP', 'Python', 'LLM tooling'],
    aside: 'Personal tool',
  },
];

export const alsoBuilt = [
  { label: 'CalorieTracker', note: 'React, Node and MongoDB nutrition app', href: 'https://calorietracker.in' },
  { label: 'PowerHack UAE', note: 'organiser, Power Platform and web hackathon' },
];
