export interface ProjectItem {
  id: string;
  index: string;
  title: string;
 
 
  tagline: string;
  description: string;
  image: string;
  accent: string;
  accentSoft: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  highlights: string[];
  liveUrl: string;
}

export const PORTFOLIO = {
  monogram: "FH",
  name: "Fahim Hossain",
  role: "Full Stack Web developer",
  location: "Dhaka, Bangladesh — Working Worldwide",
  availability: "Available for select projects",
  email: "fahimhossain735@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/Fahim-Hossain-0" },
    { label: "WhatsApp", href: "https://wa.me/8801886651908" },
    { label: "Facebook", href: "https://www.facebook.com/FahimHossain654" },
    { label: "Instagram", href: "https://www.instagram.com/authenticfahimhossain/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/fahim-hossain0/" },
    { label: "Read.cv", href: "https://read.cv" },
  ],
  sequence: {
    basePath: "/sequence/frame_",
    extension: ".webp",
    startIndex: 1,
    frameCount: 60,
    padLength: 3,
  },
} as const;

export const PROJECTS: ProjectItem[] = [
 {
  id: "ahs-properties",
  index: "01",
  title: "AHS Properties & Development",

  tagline:
    "A premium real estate platform showcasing residential and commercial developments in Bangladesh.",

  description:
    "Developed a modern, responsive real estate website for AHS Properties & Development Ltd. The platform presents property listings, development projects, company credentials, and real estate services through a clean and professional digital experience. Designed to help homebuyers, landowners, and investors explore properties and connect with the company.",

  image: "/images/ahspdl.jpg",

  accent: "#e8924f",
  accentSoft: "rgba(232, 146, 79, 0.16)",

  metrics: [
    { label: "Project Type", value: "Client Website" },
    { label: "Industry", value: "Real Estate" },
    { label: "Platform", value: "Web" },
  ],

  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
  ],

  highlights: [
    "Responsive real estate website with a premium, modern visual design.",
    "Property project showcase with development details and project progress.",
    "Dedicated sections for landowners, company credentials, and real estate services.",
    "Customer enquiry and contact experience.",
    "SEO-friendly structure with responsive layouts across devices.",
  ],

  liveUrl: "https://ahspdl.com",
},
  {
  id: "edumanage",
  index: "02",
  title: "EduManage",
  
  

  tagline:
    "A full-stack learning management platform connecting students, teachers, and administrators.",

  description:
    "Developed a MERN stack-based educational platform designed to simplify online class management. EduManage enables students to explore and enroll in courses, teachers to publish classes and manage assignments, and administrators to oversee users, teacher applications, and course approvals. The platform integrates role-based dashboards, secure authentication, payment processing, and assignment management into a responsive web application.",

  image: "/images/edumanage.jpg",

  accent: "#d9823f",
  accentSoft: "rgba(217, 130, 63, 0.16)",

  metrics: [
    { label: "User Roles", value: "3" },
    { label: "Dashboard Types", value: "3" },
    { label: "Authentication", value: "JWT + Firebase" },
  ],

  stack: [
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Firebase",
    "TanStack Query",
    "Tailwind CSS",
  ],

  highlights: [
    "Role-based dashboards for students, teachers, and administrators.",
    "Course publishing, admin approval, and student enrollment management.",
    "Payment integration with transaction and enrollment tracking.",
    "Assignment creation, submission, and class progress monitoring.",
    "Secure authentication with protected routes and Google sign-in.",
    "Teacher application review and user role management.",
    "Responsive layouts with server-side search and pagination.",
  ],

  liveUrl: "#contact",
},
  // {
  //   id: "chronos-web",
  //   index: "03",
  //   title: "Chronos Architectural Web",
  //   category: "Scrollytelling · Editorial",
  //   year: "2025",
  //   tagline: "A museum-grade digital monograph blending brutalist monoliths with fluid scroll choreography.",
  //   description:
  //     "Created for a Zurich architectural collective celebrating concrete, smoked glass, and natural shadow. Every chapter unfolds through pinned scroll sequences, calibrated typographic pacing, and subtle atmospheric light shifts that echo physical gallery spaces.",
  //   image: "/images/project-chronos.jpg",
  //   accent: "#5a94b8",
  //   accentSoft: "rgba(90, 148, 184, 0.16)",
  //   metrics: [
  //     { label: "Avg. Session", value: "4m 18s" },
  //     { label: "Lighthouse Perf", value: "99 / 100" },
  //     { label: "Recognition", value: "SOTD" },
  //   ],
  //   stack: ["Next.js", "Framer Motion", "TypeScript", "GSAP Scroll", "Edge CDN"],
  //   highlights: [
  //     "Progressive WebP frame preloading guaranteeing zero flicker across desktop and mobile.",
  //     "Fluid editorial typography scale with calibrated optical letter-spacing.",
  //     "Sub-second Largest Contentful Paint using prioritized hero sequence decoding.",
  //   ],
  //   liveUrl: "#contact",
  // },
{
  id: "blood-hub",
  index: "03",
  title: "Blood Hub",
  tagline:
    "A blood donation platform connecting donors, recipients, and administrators.",

  description:
    "Developed a full-stack blood donation management platform designed to simplify the process of finding blood donors and managing donation requests. Blood Hub provides role-based dashboards, secure authentication, donation request management, and funding support through Stripe. The platform enables users to connect, manage requests, and support blood donation activities through a responsive web experience.",

  image: "/images/blood-donetion.jpg",

  accent: "#e05252",
  accentSoft: "rgba(224, 82, 82, 0.16)",

  metrics: [
    { label: "User Roles", value: "3" },
    { label: "Authentication", value: "Firebase" },
    { label: "Payment Gateway", value: "Stripe" },
  ],

  stack: [
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Firebase",
    "Stripe",
    "Tailwind CSS",
    "DaisyUI",
  ],

  highlights: [
    "Role-based dashboards for users, volunteers, and administrators.",
    "Blood donation request creation and management.",
    "Secure user registration and authentication with Firebase.",
    "Stripe-powered funding and payment integration.",
    "Administrative controls for user management and account blocking.",
    "Responsive interface optimized for mobile, tablet, and desktop.",
  ],

  liveUrl: "#contact",
},
];

export const CAPABILITIES = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building responsive, user-friendly interfaces with clean layouts, reusable components, and smooth interactions that deliver consistent experiences across devices.",
    tags: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "Full-Stack Development",
    description:
      "Developing complete web applications by connecting interactive frontend experiences with backend functionality, application logic, and database operations.",
    tags: ["JavaScript", "Node.js", "Express.js"],
  },
  {
    number: "03",
    title: "Backend & API Development",
    description:
      "Creating RESTful APIs, implementing authentication flows, managing server-side logic, and building structured backend systems for web applications.",
    tags: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    number: "04",
    title: "Database & Integrations",
    description:
      "Working with databases and third-party services to manage application data, support user workflows, and integrate functionality such as authentication and online payments.",
    tags: ["MongoDB", "Firebase", "Stripe"],
  },
];

export const TECH_STACK = [
  "Next.js 14",
  "TypeScript",
  "Framer Motion",
  "HTML5 Canvas",
  "Three.js",
  "GLSL Shaders",
  "Tailwind CSS",
  "Web Audio API",
  "Design Systems",
  "Creative Direction",
];
