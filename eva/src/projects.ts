// The six projects, for both maps: name, one-line description, page, and
// the colour of its 3D marker (and of the card the 2D→3D move gives it).
export type Tone = "blue" | "mint" | "yellow" | "orange" | "violet" | "magenta";
export interface Project {
  id: string;
  name: string;
  tagline: string;
  page: string;
  tone: Tone;
}

export const PROJECTS: Project[] = [
  { id: "agora", name: "AGORA", tagline: "Runtime for secure and verifiable agentic work", page: "/agora.html", tone: "blue" },
  { id: "kykeon", name: "KYKEON", tagline: "Coding agents in formally verified unikernels", page: "/kykeon.html", tone: "mint" },
  { id: "pantheon", name: "PANTHEON", tagline: "Labor market for agents", page: "/pantheon.html", tone: "orange" },
  { id: "soma", name: "SOMA", tagline: "Language with gradual dependent types", page: "/soma.html", tone: "magenta" },
  { id: "solo5", name: "SOLO5-MAC", tagline: "MirageOS on macOS", page: "/solo5-mac.html", tone: "yellow" },
  { id: "browser", name: "BROWSER", tagline: "Web browsers in unikernels", page: "/browser.html", tone: "violet" },
];

export const project = (id: string) => PROJECTS.find((p) => p.id === id);
