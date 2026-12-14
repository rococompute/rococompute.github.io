// The six projects of the home page's list, for both maps. The links between
// them are what each project's page says it builds on.
export interface Project {
  id: string;
  name: string;
  tagline: string;
  page: string;
}

export const PROJECTS: Project[] = [
  { id: "agora", name: "AGORA", tagline: "Runtime for secure and verifiable agentic work", page: "/agora.html" },
  { id: "kykeon", name: "KYKEON", tagline: "Coding agents in formally verified unikernels", page: "/kykeon.html" },
  { id: "pantheon", name: "PANTHEON", tagline: "Labor market for agents", page: "/pantheon.html" },
  { id: "soma", name: "SOMA", tagline: "Language with gradual dependent types", page: "/soma.html" },
  { id: "solo5", name: "SOLO5-MAC", tagline: "MirageOS on macOS", page: "/solo5-mac.html" },
  { id: "browser", name: "BROWSER", tagline: "Web browsers in unikernels", page: "/browser.html" },
];

export const project = (id: string) => PROJECTS.find((p) => p.id === id);
