export interface Project {
  title: string;
  description: string;
  contribution: string;
  contributionLabel?: string;
  image: { src: string; width: number; height: number };
  imageAlt: string;
  technologies: string[];
  link?: string;
  githubLink?: string;
}

export const PROJECTS: Project[] = [
  {
    title: "Scrumlr",
    description: "Open-source retrospective tool for agile teams.",
    contribution:
      "Developed major features, designed parts of the UI, and built a 3D mixed-reality interface.",
    image: {
      src: "/images/projects/scrumlr.webp",
      width: 3600,
      height: 2262,
    },
    imageAlt:
      "Scrumlr retrospective board with shared notes across meeting columns",
    link: "https://scrumlr.io/",
    technologies: ["React", "TypeScript"],
    githubLink: "https://github.com/inovex/scrumlr.io",
  },
  {
    title: "BLOCKALOT",
    description: "Helping teachers bring virtual worlds into the classroom.",
    contribution: "Designed the UI and developed most of the Vue frontend.",
    image: {
      src: "/images/projects/blockalot.webp",
      width: 1216,
      height: 787,
    },
    imageAlt: "BLOCKALOT landing page for creating virtual learning worlds",
    technologies: ["Vue", "TypeScript"],
  },
  {
    title: "Stellar Nomad",
    description:
      "Exploring space through a browser, grounded in scientific realism.",
    contribution: "A personal 3D space exploration game built with WebGPU.",
    contributionLabel: "The project",
    image: {
      src: "/images/projects/stellar-nomad.webp",
      width: 1286,
      height: 833,
    },
    imageAlt: "A spacecraft orbiting a planet in Stellar Nomad",
    technologies: ["Next.js", "TypeScript", "WebGPU"],
    link: "https://stellar-nomad.com/",
    githubLink: "https://github.com/Resaki1/stellar-nomad",
  },
];
