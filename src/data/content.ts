/** All the text on the site lives here, so updating the portfolio never means touching components. */

export interface Project {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  image: string;
  imageAlt: string;
  code: string;
  demo: string;
}

export interface Job {
  period: string;
  role: string;
  company: string;
  place: string;
  summary: string;
  current?: boolean;
}

export interface SkillGroup {
  title: string;
  items: string;
}

export interface CaseStudyImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Show the whole image on this background instead of cropping it to fill the card. */
  background?: string;
}

export interface CaseStudySection {
  heading: string;
  paragraphs: string[];
  points?: string[];
  images?: CaseStudyImage[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  /** One line under the title: what the project is. */
  tagline: string;
  /** Two or three sentences for the card on the home page. */
  summary: string;
  role: string;
  kind: string;
  tags: string[];
  cover: CaseStudyImage;
  code?: string;
  demo?: string;
  sections: CaseStudySection[];
}

export const profile = {
  name: "Francesc Gimenez Gil",
  shortName: "Francesc Gimenez",
  role: "Front-end developer & UX/UI designer",
  location: "Barcelona",
  email: "fgimgil@gmail.com",
  linkedin: "https://www.linkedin.com/in/francesc-gimenez-gil-9802ab28b/",
  github: "https://github.com/franziskus16",
  cv: "Francesc_Gimenez_CV.pdf",
  intro:
    "I design interfaces in Figma and build them in code with Vue.js, React and TypeScript, using AI to move quickly between the two and measuring what they do for the business.",
};

export const highlights = [
  { value: "+20%", label: "Core Web Vitals and search rankings in the last year", accent: true },
  { value: "10+ yrs", label: "designing and building for the web" },
  { value: "Vue · React · Angular", label: "all three with TypeScript, tests and live demos" },
];

const petImages = "/case-studies/pet-meal-planner";
const postalImages = "/case-studies/postal";

export const caseStudies: CaseStudy[] = [
  {
    slug: "design-system-with-ai",
    title: "A design system, built with AI agents",
    tagline: "Turning years of production SCSS and an existing Figma file into one design system, with Claude Code doing the reading and the legwork.",
    summary:
      "In-house work at a leading online aesthetics platform: how I used Claude Code, with frontend and backend agents, a Playwright MCP for testing and the Atlassian MCP for tickets, to unify components, styles and design. Work estimated at more than 200 hours took 15.",
    role: "Senior front-end developer",
    kind: "In-house product work",
    tags: ["Claude Code", "AI agents", "MCP", "Playwright", "Figma", "SCSS", "Vue.js"],
    cover: {
      src: "/case-studies/design-system/workflow.svg",
      alt: "Diagram: the Figma file and the monorepo's SCSS go into Claude Code, with frontend and backend agents and Jira tickets via the Atlassian MCP; the result is design tokens and components, tested in a browser through the Playwright MCP, with feedback going back to Claude; I set the direction and review every change",
      width: 1200,
      height: 680,
      background: "#111111",
    },
    sections: [
      {
        heading: "The starting point",
        paragraphs: [
          "A mature product rarely starts with a clean design system. Ours had a Figma file the team designed from, and a monorepo with several front-end projects, each with years of its own SCSS. The decisions about colour, type and spacing lived in many places at once, and the design and the code had slowly drifted apart.",
          "The goal was one design system that matched both the designs and what was really in production, built without a rewrite and without stopping the product work around it.",
        ],
      },
      {
        heading: "Giving the AI the whole picture",
        paragraphs: [
          "Instead of auditing the styles by hand, I gave Claude Code the entire monorepo and asked it to go through the SCSS of every project: which values were really used, where the same thing was defined in different ways, and how all of that compared with the Figma file.",
          "Reading that much code is exactly what an AI does well, and exactly what takes a person weeks. It meant the design system started from evidence, the real values in the code next to the intended ones in Figma, and I could spend my time on the decisions instead of the search.",
        ],
      },
      {
        heading: "Agents that already knew the codebase",
        paragraphs: [
          "Claude wasn't starting from zero. It already had agents set up for our frontend and our backend, each with the conventions and structure of the codebase, so what it produced followed the way the team already builds instead of a generic idea of a design system.",
          "My role was to set the direction, make the design calls where the code and Figma disagreed, and review every change before it went in.",
        ],
      },
      {
        heading: "Checked in a real browser",
        paragraphs: [
          "AI-generated code is only useful if you can trust it. With the Playwright MCP, Claude could open the pages in a real browser, check that the components rendered and behaved as intended, and fix what didn't before I reviewed it. Testing became part of the loop rather than a step at the end.",
        ],
      },
      {
        heading: "Part of how the team works",
        paragraphs: [
          "Through the Atlassian MCP, Claude could read our Jira tickets and sprints. The design system work was planned and tracked like any other task, and the agent always had the context of what we were building and why.",
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "Components, styles and design are now unified across the projects: one set of components and one visual language, matching both Figma and production.",
          "Work estimated at more than 200 hours of manual auditing, refactoring and testing was done in about 15 hours, without pausing the product roadmap.",
        ],
        points: [
          "200+ hours of estimated work done in about 15.",
          "Unified components shared across the front-end projects.",
          "One set of styles instead of years of duplicated SCSS.",
          "Design and code back in sync with the Figma file.",
        ],
      },
      {
        heading: "What I took from it",
        paragraphs: [
          "The quality of what an AI builds depends on the context you give it. Here that meant pointing it at the real sources of truth, the code and the designs, giving it agents that knew our conventions, and keeping checks in the loop so that speed never came at the cost of quality.",
          "The AI took care of the reading, comparing and building. The judgement about what the system should be stayed with me.",
        ],
      },
    ],
  },
  {
    slug: "postal",
    title: "POSTAL",
    tagline: "The map of postboxes: find the nearest one, see when it is collected and walk there, on the web today and in the app stores next.",
    summary:
      "My own product, from the idea to a live web app in four countries: a risograph-style map of more than 65,000 postboxes, with routes on foot or by bike, collection times and where to buy stamps, packaged for Android and iOS.",
    role: "Idea, design and development",
    kind: "Own product · in progress",
    tags: ["Vue 3", "TypeScript", "MapLibre GL", "OpenStreetMap", "Capacitor", "GitHub Actions"],
    cover: {
      src: `${postalImages}/cover.webp`,
      alt: "POSTAL logo, a postage stamp with a P, next to the tagline: the map of postboxes",
      width: 1200,
      height: 630,
      background: "#f6f1e5",
    },
    code: "https://github.com/franziskus16/postal",
    demo: "https://francescgimenez.com/postal/",
    sections: [
      {
        heading: "The idea",
        paragraphs: [
          "Sending a postcard should be the easy part. Yet when you are in a new neighbourhood, or travelling, finding a postbox, knowing whether it has already been collected today and finding somewhere that sells stamps is surprisingly hard. Map apps rarely show postboxes, and when they do they tell you nothing about them.",
          "POSTAL does one thing: it shows you the postboxes around you, tells you when each one is collected and takes you to the one you choose. I started with Spain, then added Portugal, France and Italy.",
        ],
      },
      {
        heading: "A visual identity of its own",
        paragraphs: [
          "I didn't want another grey map with pins. The whole app is styled like a risograph print, the way posters and zines used to be printed: a warm paper background, a blue ink for streets and text, and a second ink for everything to do with post.",
          "That second ink comes from each country's postboxes. Spain is Correos yellow, Portugal CTT red, France La Poste yellow with its blue, and Italy the red of its cassette postali. The theme changes on its own as you move across a border. Airmail stripes, a postmark with the country name and a stamp-shaped icon complete the language.",
        ],
        images: [
          {
            src: `${postalImages}/icon.webp`,
            alt: "POSTAL app icon: a blue postage stamp with a yellow P and a red postmark",
            width: 512,
            height: 512,
            caption: "The app icon: a riso-printed stamp with the P of POSTAL.",
          },
        ],
      },
      {
        heading: "What you can do with it",
        paragraphs: [
          "Everything is built around one question: where can I post this, right now?",
        ],
        points: [
          "See the postboxes around you and jump to the nearest one.",
          "Check the collection times of each box and whether it will still be collected today.",
          "Get a route on foot or by bike, with an arrow that follows the street as you walk and turn-by-turn instructions.",
          "Find where to buy stamps: tobacconists, post offices and stamp machines, with their opening hours.",
          "Keep a log of the letters and postcards you send, with the date and time and an estimate of when they should arrive.",
          "Use it in Catalan, Spanish, Portuguese, French, Italian or English: it follows the language of your phone or browser.",
        ],
        images: [
          {
            src: `${postalImages}/nearest.webp`,
            alt: "Map of Barcelona streets in riso blue and yellow, with a list of the nearest postboxes, their distance and next collection time",
            width: 792,
            height: 1718,
            caption: "The nearest postboxes, with distance and next collection.",
          },
          {
            src: `${postalImages}/postbox.webp`,
            alt: "A selected postbox on the map, with options to go on foot or by bike and a Take me there button",
            width: 794,
            height: 1718,
            caption: "Choose a postbox and how to get there.",
          },
          {
            src: `${postalImages}/navigation.webp`,
            alt: "3D navigation view with a red arrow on the street, the next turn at the top and an airmail envelope addressed to someone special",
            width: 786,
            height: 1708,
            caption: "Navigation, with the envelope you are about to post.",
          },
        ],
      },
      {
        heading: "Open data that updates itself",
        paragraphs: [
          "The postboxes come from OpenStreetMap, the map that volunteers keep up to date. Every Monday a GitHub Action downloads the latest data for each country, keeps only what the app needs (operator, reference, collection times) and commits the result. Nobody has to do anything for the map to stay current.",
          "To keep the app fast on a phone, each country is split into small tiles of about 25 km, so the app only downloads the area you are looking at instead of the whole country, the same way a map app loads map tiles.",
        ],
      },
      {
        heading: "Built to be found",
        paragraphs: [
          "Most people who need a postbox search for one. So the build also generates static pages for search engines from the real data: a home page in each language and a page per city with its number of postboxes, collection times, where to buy stamps and common questions, each with a link that opens the map right there. A sitemap and share image are generated too.",
        ],
      },
      {
        heading: "From web app to app stores",
        paragraphs: [
          "POSTAL is a Vue 3 and TypeScript app with MapLibre GL, and the same code is packaged as native Android and iOS apps with Capacitor. On a phone it uses the native GPS, asks for location with a message translated into every language, and has its own icons and splash screens generated from the riso stamp.",
          "The native apps download the latest postbox data from the website, so they get the weekly update without a new release, and fall back to the data they ship with when there is no connection. Location never leaves the device, and the privacy policy the stores require already says so.",
          "The next step is publishing it: a closed test on Google Play followed by the public release, and then the App Store.",
        ],
      },
      {
        heading: "What comes next",
        paragraphs: [
          "Beyond the app stores, these are the next things on the list:",
        ],
        points: [
          "Its own domain, separate from my portfolio.",
          "Working fully offline as an installable web app.",
          "Filtering by postal operator and by boxes that are still collected today.",
          "Letting people add or correct postboxes directly in OpenStreetMap from the app.",
          "More countries, each with its own postbox colour.",
        ],
      },
    ],
  },
  {
    slug: "pet-meal-planner",
    title: "Pet Meal Planner",
    tagline: "A sign-up questionnaire designed to be measured: an eight-step form with a built-in A/B test.",
    summary:
      "How I designed and built a multi-step onboarding form so a growth team could test whether a shorter form converts better, without giving up accessibility or clean architecture.",
    role: "Design and front-end, end to end",
    kind: "Personal project",
    tags: ["Nuxt 4", "Vue 3", "TypeScript", "Pinia", "Tailwind", "Playwright"],
    cover: {
      src: `${petImages}/home.webp`,
      alt: "Pet Meal Planner home page with a call to start the questionnaire",
      width: 1280,
      height: 820,
    },
    code: "https://github.com/franziskus16/nuxt-pet-diet-form",
    demo: "https://franziskus16.github.io/nuxt-pet-diet-form/",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Pet food subscriptions live or die by their sign-up questionnaire. Every extra question gives a better meal plan, but it also gives people one more reason to leave before they finish.",
          "I wanted a form that answers that trade-off with data instead of opinions: the same journey for everyone, except one question that half of the visitors never see.",
        ],
      },
      {
        heading: "Designing the flow",
        paragraphs: [
          "The questionnaire asks one thing per screen: breed, name, age, weight, diet goal, eating style and activity level, then a summary. One question at a time keeps each decision small and works the same on a phone as on a laptop.",
        ],
        points: [
          "Choices are large, tappable cards backed by real radio groups, so they look friendly and still behave like a form for keyboards and screen readers.",
          "Errors are explained in words next to the field instead of disabling the Continue button, so nobody is left wondering why they can't move on.",
          "A progress bar and a Back button on every step make the length of the form visible and the path reversible.",
          "Answers are saved as you go, so a reload or a closed tab doesn't send people back to the start.",
        ],
        images: [
          {
            src: `${petImages}/step.webp`,
            alt: "A question step with large choice cards and a progress bar",
            width: 1280,
            height: 824,
            caption: "One question per screen, with choice cards and a visible progress bar.",
          },
          {
            src: `${petImages}/summary-mobile.webp`,
            alt: "The summary screen on a mobile phone",
            width: 390,
            height: 856,
            caption: "The summary on mobile.",
          },
        ],
      },
      {
        heading: "A small, consistent visual language",
        paragraphs: [
          "Colours, type and corner radii live in a single design tokens file that Tailwind reads, so every component draws from the same palette: a calm green brand colour on a warm off-white canvas, with one danger colour reserved for errors.",
          "A handful of base components (button, input, select and choice group) and one shared step frame are reused by every question. Adding a new step means describing the question, not rebuilding the screen.",
        ],
      },
      {
        heading: "Built to be measured",
        paragraphs: [
          "Each browser is assigned to group A or B once and keeps it. Group B skips the activity question. The assignment, every completed step and the final submission are pushed to the dataLayer in the format Google Tag Manager expects, so the events can go to GA4 without touching the code.",
          "That gives a growth team everything it needs to compare completion rates between the two groups and see exactly where people drop off.",
        ],
      },
      {
        heading: "Architecture and quality",
        paragraphs: [
          "The business rules (which steps each group sees, validation, progress) are plain TypeScript with no framework inside. The breed API, analytics and storage sit behind small interfaces with swappable adapters, following a hexagonal architecture, so each part can be faked in tests or replaced later.",
        ],
        points: [
          "30 unit tests with Vitest cover the step flow per group, validation, the store and the error and retry states of each step.",
          "Playwright runs the full journey for both groups on desktop and mobile against the production build, with the API mocked.",
          "Focus moves to each new question, errors are linked to their inputs and announced, and there is a skip link.",
        ],
      },
      {
        heading: "What I would do next",
        paragraphs: [
          "Run the test with real traffic and decide on completion rate, not on gut feeling. Then use the same setup to test the order of the questions, and the wording of the ones where people hesitate the longest.",
        ],
      },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "pet-meal-planner",
    title: "Pet Meal Planner",
    summary:
      "Multi-step form with a persistent A/B test, analytics ready for Google Tag Manager and a hexagonal architecture. Tested with Vitest and Playwright.",
    tags: ["Nuxt 4", "Vue 3", "TypeScript", "Pinia"],
    image: "projects/pet-meal-planner.webp",
    imageAlt: "Pet Meal Planner home page",
    code: "https://github.com/franziskus16/nuxt-pet-diet-form",
    demo: "https://franziskus16.github.io/nuxt-pet-diet-form/",
  },
  {
    slug: "loopi",
    title: "Loopi",
    summary:
      "Online shop with search, category filters and a cart built with Context and useReducer. Tested with Vitest and React Testing Library.",
    tags: ["React 19", "TypeScript", "Tailwind"],
    image: "projects/loopi.webp",
    imageAlt: "Loopi product collection page",
    code: "https://github.com/franziskus16/loopi",
    demo: "https://loopi.vercel.app",
  },
  {
    slug: "airports-explorer",
    title: "Airports Explorer",
    summary:
      "Browse international airports with login, route guards, an HTTP interceptor and app state managed with NgRx.",
    tags: ["Angular 22", "NgRx", "Signals"],
    image: "projects/airports-explorer.webp",
    imageAlt: "Airports Explorer list of airports",
    code: "https://github.com/franziskus16/angular-airports-explorer",
    demo: "https://franziskus16.github.io/angular-airports-explorer/",
  },
];

export const experience: Job[] = [
  {
    period: "2025 – Present",
    role: "Senior Front-End Developer",
    company: "Your New Self (Multiestetica)",
    place: "Barcelona",
    summary:
      "Features across a Vue.js and TypeScript monorepo for a leading aesthetics platform, from Figma to production. SEO, SEM and GA4/GTM tracking focused on conversion, and AI-assisted product work with Claude Code.",
    current: true,
  },
  {
    period: "2019 – 2024",
    role: "Front-End Developer & UX/UI Designer",
    company: "Larcier-Intersentia",
    place: "Barcelona / Luxembourg",
    summary:
      "Responsive sites and reusable Vue components for a European legal publisher. Led wireframes, prototypes and user flows, and ran usability and A/B tests.",
  },
  {
    period: "2017 – 2019",
    role: "Front-End Developer",
    company: "3D Tech Omega Zeta",
    place: "Barcelona",
    summary: "Turned UX wireframes and mockups into responsive, interactive features.",
  },
  {
    period: "2009 – 2017",
    role: "Web & Graphic Designer",
    company: "Freelance",
    place: "Barcelona",
    summary: "Custom WordPress sites, brand identities and print work for clients across many industries.",
  },
];

export const skills: SkillGroup[] = [
  {
    title: "Build",
    items: "Vue.js, Nuxt, React, Angular, TypeScript, Pinia, NgRx, Tailwind, SASS, Vitest, Playwright",
  },
  {
    title: "Design",
    items:
      "UX/UI, design systems and design tokens, component libraries, wireframes and prototypes in Figma, accessibility, branding",
  },
  {
    title: "Grow",
    items: "Core Web Vitals, SEO and SEM, Google Analytics 4, Google Tag Manager, conversion",
  },
  {
    title: "AI",
    items:
      "Claude Code, agent-based front-end workflows, prompts and context for generating UI, AI-assisted product definition",
  },
];

export const about = [
  "I studied Arts and Design at Escola Massana (UAB) and spent an Erasmus year at the Universität der Künste in Berlin, then moved into code at Ubiqum Code Academy. That mix is still how I work: I care about how things look and how they are built.",
  "Lately I have been going deep on AI, with courses on LLMs, RAG, MCP and agentic workflows, and using Claude Code in my daily work.",
  "I speak Catalan, Spanish and English. Outside work: comics, videogames, cinema, football and travelling.",
];
