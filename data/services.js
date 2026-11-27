// ─────────────────────────────────────────────────────────────
// SEO landing pages. Each entry becomes a page at /<slug>
// (e.g. /react-native-developer) and is listed in the sitemap.
// `projects` lists project names from data/content.js (matched by
// the start of the name) to show as proof on that page.
// Keep every page's copy distinct — Google ignores near-duplicates.
// ─────────────────────────────────────────────────────────────

const services = [
  {
    slug: "react-native-developer",
    keyword: "React Native Developer",
    title: "Senior React Native Developer in Lahore, Pakistan — Muhammad Haris",
    description:
      "Hire a senior React Native developer with 5+ years and 9 apps live on the App Store and Play Store. iOS and Android apps with Expo, TypeScript, Stripe, Twilio, Agora and Firebase.",
    h1: "Senior React Native Developer",
    intro:
      "I'm Muhammad Haris, a senior React Native developer based in Lahore, Pakistan. For more than five years I have built and shipped cross-platform iOS and Android apps with React Native and Expo, for startups and companies in New Zealand, Australia, the US and Pakistan. Nine of those apps are live on the Apple App Store and Google Play today.",
    sections: [
      {
        heading: "What I build with React Native",
        body: "Real-time chat and voice calling apps (Socket.io, Twilio, Agora), marketplaces, healthcare scheduling, workplace safety, AR and media editing apps, and parking and maps apps. I write the app in TypeScript, set up navigation, state (Redux, Zustand, React Query), offline support and push notifications, and tune performance on low-end Android phones as well as new iPhones.",
      },
      {
        heading: "From first commit to the store",
        body: "I handle the whole release: signing, builds with FastLane, TestFlight and Play Console testing tracks, store listings, and App Store review and compliance issues. I have integrated Stripe, Apple Pay and in-app purchases, OneSignal and Firebase Cloud Messaging, deep links, and analytics and crash reporting with Sentry, Crashlytics and Mixpanel.",
      },
      {
        heading: "Why teams hire me",
        body: "I also write the backend. Most React Native work depends on an API, and I build those too in Node.js and Express with PostgreSQL, MongoDB or Firebase, so one developer can own a feature end to end. At IdeaX / Outsourcenz I led React Native delivery for the NZ and AU market and received an Engineering Excellence Award.",
      },
    ],
    skills: ["React Native", "Expo", "TypeScript", "Redux / Zustand", "React Query", "Firebase", "Stripe / IAP", "Twilio / Agora", "Socket.io", "FastLane", "iOS", "Android"],
    projects: ["ProspectX", "Memee", "iSQROLL", "SafeSign", "SpotSwap", "Acadify"],
    faq: [
      {
        q: "Are you available as a freelance React Native developer?",
        a: "Yes. I take freelance and contract React Native projects for clients worldwide and work remotely from Lahore, Pakistan, with overlap for US, UK, EU, Gulf and Australia/NZ time zones.",
      },
      {
        q: "Do you use Expo or bare React Native?",
        a: "Both. I pick Expo for most new apps and use bare React Native when a project needs custom native modules or SDKs such as Banuba AR.",
      },
      {
        q: "Can you take over an existing React Native app?",
        a: "Yes. I regularly upgrade old React Native versions, fix crashes and performance issues, and get rejected builds through App Store review.",
      },
    ],
  },
  {
    slug: "mobile-app-developer",
    keyword: "Mobile App Developer",
    title: "Mobile App Developer for iOS & Android — Muhammad Haris, Lahore",
    description:
      "Senior mobile app developer building iOS and Android apps with React Native, Kotlin and Ionic. 10+ production apps, 9 live on the App Store and Google Play. Available for freelance.",
    h1: "Mobile App Developer for iOS & Android",
    intro:
      "I design, build and publish mobile apps for iPhone, Android phones, tablets and Android TV. I'm a senior mobile app developer in Lahore, Pakistan with 10+ production apps behind me, 9 of them live on the App Store and Google Play.",
    sections: [
      {
        heading: "Cross-platform and native",
        body: "Most of my apps use React Native so one codebase runs on iOS and Android. When a product needs the platform directly I go native: Screen Mirror TV is a Kotlin Android TV app that streams a computer screen to the TV over WebRTC. I have also shipped Ionic / Capacitor apps such as Trova, a healthcare scheduling app.",
      },
      {
        heading: "Features I've shipped in mobile apps",
        body: "Voice and video calls, real-time chat, payments and subscriptions, push notifications, maps and location, camera, AR filters and video editing, offline data sync, and login with email, phone and social accounts. Each app went through App Store and Play Store review and is maintained after launch.",
      },
      {
        heading: "Working together",
        body: "I can start from your Figma designs or help shape the UI, then deliver weekly builds you can install on your own phone. You get a developer who also writes the backend API, sets up the stores and handles release, so you don't need to coordinate several freelancers.",
      },
    ],
    skills: ["iOS apps", "Android apps", "React Native", "Kotlin", "Android TV", "Ionic / Capacitor", "WebRTC", "Firebase", "Push notifications", "In-app purchases", "App Store / Play Store release"],
    projects: ["Screen Mirror TV", "ProspectX", "Trova", "Memee", "SpotSwap", "SafeSign"],
    faq: [
      {
        q: "How long does it take to build a mobile app?",
        a: "A focused first version usually takes 6 to 12 weeks, depending on the features, the backend and how ready the designs are. I share a plan with milestones before starting.",
      },
      {
        q: "Will you publish the app to the App Store and Google Play?",
        a: "Yes. I prepare the builds, store listings and screenshots, submit for review and fix anything the reviewers raise. The app is published under your own developer accounts.",
      },
    ],
  },
  {
    slug: "full-stack-developer",
    keyword: "Full Stack Developer",
    title: "Senior Full Stack Developer — Next.js, Node.js, React Native | Muhammad Haris",
    description:
      "Senior full stack developer in Lahore with 5+ years in Next.js, React, Node.js, Express, PostgreSQL, MongoDB and React Native. Web, mobile, desktop and AI-powered apps, end to end.",
    h1: "Senior Full Stack Developer",
    intro:
      "I'm a senior full stack developer who builds the whole product: the Next.js or React front end, the Node.js and Express API behind it, the database, and the React Native app on top. I'm currently a full stack developer at LUMS in Lahore and take on freelance work worldwide.",
    sections: [
      {
        heading: "Front end",
        body: "Fast, accessible and SEO-friendly web apps in Next.js and React, built pixel-accurate from Figma. For No Yelling, an Australia-wide driving school, I built SEO-optimised Next.js pages, metadata and API integrations to improve search visibility.",
      },
      {
        heading: "Back end and data",
        body: "REST and GraphQL APIs in Node.js and Express, with PostgreSQL (Prisma), MongoDB and Firebase. Authentication, roles, payments with Stripe, real-time features with Socket.io and WebSockets, file and media pipelines, and deployments on Vercel, Netlify, Heroku and Docker.",
      },
      {
        heading: "AI and desktop",
        body: "I integrate OpenAI, Anthropic and other LLM APIs into real products. Awaaz-e-Sehat is an AI healthcare platform with WhatsApp and voice integration. Reelroom is an Electron and Node.js desktop studio that writes scripts with OpenAI, adds AI voice-over, renders videos with ffmpeg and uploads them to YouTube.",
      },
    ],
    skills: ["Next.js", "React", "Node.js", "Express", "TypeScript", "PostgreSQL / Prisma", "MongoDB", "Firebase", "REST / GraphQL", "Electron", "OpenAI / LLM APIs", "Docker / Vercel"],
    projects: ["Awaaz-e-Sehat", "Reelroom", "No Yelling", "ProspectX", "iSQROLL"],
    faq: [
      {
        q: "Can one developer build both the web app and the mobile app?",
        a: "Yes. I share the API and much of the logic between a Next.js web app and a React Native mobile app, which keeps the product consistent and cuts cost.",
      },
      {
        q: "Do you build AI features?",
        a: "Yes. I have shipped OpenAI and LLM features such as chat assistants, content generation, triage and text-to-speech in production apps.",
      },
    ],
  },
  {
    slug: "senior-software-engineer",
    keyword: "Senior Software Engineer",
    title: "Senior Software Engineer (Mobile & Full Stack) — Muhammad Haris",
    description:
      "Senior software engineer with 5+ years at LUMS, IdeaX / Outsourcenz, Viral Square and Argon Tech. Leads React Native and full stack delivery, mentors developers, ships to production.",
    h1: "Senior Software Engineer",
    intro:
      "I'm Muhammad Haris, a senior software engineer with a BS in Software Engineering and more than five years building production software across mobile, web, desktop and AI. I have worked at LUMS, IdeaX / Outsourcenz (New Zealand), Viral Square and Argon Tech, and I'm open to senior full-time and remote roles.",
    sections: [
      {
        heading: "Engineering ownership",
        body: "I own features from design to production: architecture, API design, data modelling, testing, CI and releases. At IdeaX / Outsourcenz I owned the architecture of several React Native apps for the NZ and AU market, covering navigation, state management, offline support and performance, and received the Engineering Excellence Award.",
      },
      {
        heading: "Leading and mentoring",
        body: "I have led two associate developers, reviewed code, broken down work for Jira sprints and worked directly with clients and product managers. I write clear pull requests and documentation so the rest of the team can move quickly.",
      },
      {
        heading: "Breadth across the stack",
        body: "React Native, Kotlin and Ionic on mobile; Next.js and React on the web; Node.js, Express, PostgreSQL, MongoDB and Firebase on the back end; Electron on desktop; and OpenAI and LLM integrations. I'm comfortable picking up a new codebase and becoming productive in it in days.",
      },
    ],
    skills: ["System design", "API design", "Code review", "Mentoring", "CI / CD", "React Native", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "Docker / Vercel", "Agile / Jira"],
    projects: ["Reelroom", "Screen Mirror TV", "Awaaz-e-Sehat", "ProspectX"],
    faq: [
      {
        q: "Are you open to full-time senior software engineer roles?",
        a: "Yes, remote or in Lahore. I'm also open to long-term contracts with product companies.",
      },
      {
        q: "What does your current role involve?",
        a: "At LUMS I architect and deliver web and mobile products end to end: Next.js and React front ends, React Native features, and Node.js APIs on PostgreSQL and MongoDB.",
      },
    ],
  },
];

export default services;
