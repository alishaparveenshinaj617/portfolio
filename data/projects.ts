export type ProjectCategory = 'Full-Stack' | 'Frontend' | 'Backend' | 'Systems';

export interface ProjectScreenshot {
  src: string | null;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  /** Clearly marks sample placeholders so fictional work is never presented as completed work. */
  isPlaceholder: boolean;
  technologies: string[];
  thumbnailUrl: string | null;
  thumbnailAlt: string;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  overview: string;
  problemStatement: string;
  solution: string;
  features: string[];
  developmentProcess: string[];
  challengesAndSolutions: Array<{
    challenge: string;
    solution: string;
  }>;
  screenshots: ProjectScreenshot[];
}

export const projectsData: ProjectItem[] = [
  {
    slug: 'sample-fullstack-platform',
    title: 'Sample Project 01 — Full-Stack Web Application',
    category: 'Full-Stack',
    shortDescription:
      '[Editable Placeholder: Replace this sample with a real full-stack project—summarize the user problem, core architecture, and outcome.]',
    isPlaceholder: true,
    technologies: ['Placeholder Stack', 'Frontend', 'Backend API', 'Database'],
    thumbnailUrl: null,
    thumbnailAlt: 'Editable placeholder preview for Sample Project 01',
    githubUrl: null,
    liveDemoUrl: null,
    overview:
      '[Editable Placeholder: Provide a concise overview of the application, its target users, and its primary purpose.]',
    problemStatement:
      '[Editable Placeholder: Describe the specific problem or workflow bottleneck this project was built to solve.]',
    solution:
      '[Editable Placeholder: Explain the architectural and product decisions made to solve the problem cleanly.]',
    features: [
      '[Editable Placeholder: Core feature 1 — e.g., authenticated user workflow]',
      '[Editable Placeholder: Core feature 2 — e.g., real-time or filtered data views]',
      '[Editable Placeholder: Core feature 3 — e.g., responsive, accessible interface]',
    ],
    developmentProcess: [
      '[Editable Placeholder: Step 1 — Requirements & data modeling]',
      '[Editable Placeholder: Step 2 — API design & frontend implementation]',
      '[Editable Placeholder: Step 3 — Testing, accessibility review, and deployment]',
    ],
    challengesAndSolutions: [
      {
        challenge: '[Editable Placeholder: Describe a technical challenge encountered.]',
        solution: '[Editable Placeholder: Describe how you resolved it and what you learned.]',
      },
    ],
    screenshots: [
      {
        src: null,
        alt: 'Placeholder screenshot 1 for Sample Project 01',
        caption: '[Editable Placeholder: Add a real screenshot in public/images/projects/]',
      },
    ],
  },
  {
    slug: 'sample-api-data-service',
    title: 'Sample Project 02 — Backend & API Architecture',
    category: 'Backend',
    shortDescription:
      '[Editable Placeholder: Replace this sample with a real backend, API, or data-intensive project you have built.]',
    isPlaceholder: true,
    technologies: ['Placeholder Stack', 'REST / GraphQL', 'Auth', 'Caching'],
    thumbnailUrl: null,
    thumbnailAlt: 'Editable placeholder preview for Sample Project 02',
    githubUrl: null,
    liveDemoUrl: null,
    overview:
      '[Editable Placeholder: Summarize the backend service, its throughput/reliability goals, and integration surface.]',
    problemStatement:
      '[Editable Placeholder: Describe the data, integration, or performance challenge addressed.]',
    solution:
      '[Editable Placeholder: Detail the schema design, validation, error handling, and deployment approach.]',
    features: [
      '[Editable Placeholder: Structured input validation and error responses]',
      '[Editable Placeholder: Role-based access or secure token handling]',
      '[Editable Placeholder: Automated tests and documentation]',
    ],
    developmentProcess: [
      '[Editable Placeholder: Step 1 — Contract & schema definition]',
      '[Editable Placeholder: Step 2 — Service implementation & integration tests]',
      '[Editable Placeholder: Step 3 — Observability & performance tuning]',
    ],
    challengesAndSolutions: [
      {
        challenge: '[Editable Placeholder: Describe a backend or scaling challenge.]',
        solution: '[Editable Placeholder: Describe the solution implemented.]',
      },
    ],
    screenshots: [
      {
        src: null,
        alt: 'Placeholder screenshot 1 for Sample Project 02',
        caption: '[Editable Placeholder: Add architecture diagram or API console capture]',
      },
    ],
  },
  {
    slug: 'sample-interactive-frontend',
    title: 'Sample Project 03 — Interactive Frontend System',
    category: 'Frontend',
    shortDescription:
      '[Editable Placeholder: Replace this sample with a real frontend-focused project showcasing UI engineering and accessibility.]',
    isPlaceholder: true,
    technologies: ['Placeholder Stack', 'UI Components', 'Accessibility', 'Performance'],
    thumbnailUrl: null,
    thumbnailAlt: 'Editable placeholder preview for Sample Project 03',
    githubUrl: null,
    liveDemoUrl: null,
    overview:
      '[Editable Placeholder: Describe the interactive interface, design system, or client-side application.]',
    problemStatement:
      '[Editable Placeholder: Explain the usability, state management, or performance problem solved.]',
    solution:
      '[Editable Placeholder: Outline the component architecture, keyboard accessibility, and rendering optimizations.]',
    features: [
      '[Editable Placeholder: Keyboard-accessible interactive controls]',
      '[Editable Placeholder: Responsive mobile-first layout]',
      '[Editable Placeholder: Optimized Core Web Vitals]',
    ],
    developmentProcess: [
      '[Editable Placeholder: Step 1 — Wireframing & component tokens]',
      '[Editable Placeholder: Step 2 — Interactive state & edge-case handling]',
      '[Editable Placeholder: Step 3 — Accessibility & cross-browser testing]',
    ],
    challengesAndSolutions: [
      {
        challenge: '[Editable Placeholder: Describe a UI state or rendering challenge.]',
        solution: '[Editable Placeholder: Describe the clean resolution.]',
      },
    ],
    screenshots: [
      {
        src: null,
        alt: 'Placeholder screenshot 1 for Sample Project 03',
        caption: '[Editable Placeholder: Add desktop and mobile UI screenshots]',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}
