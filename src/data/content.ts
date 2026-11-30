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

export const caseStudies: CaseStudy[] = [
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
