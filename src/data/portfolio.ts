import type { Experience, Project, Skill, SocialLink } from "./types";

export const siteConfig = {
  name: "Eunji Baek",
  title: "3D Environment Artist",
  tagline:
    "Building environment art through personal projects and focused study",
  email: "eunji.baek@email.com",
  artStation: "https://www.artstation.com",
  github: "https://github.com",
};

export const projects: Project[] = [
  {
    id: "gas-station",
    title: "Gas Station",
    description:
      "A roadside gas station environment built around modular canopy structures, fuel pumps, and worn asphalt ground materials. Focused on storytelling through surface decay, signage, and late-evening lighting.",
    longDescription:
      "Modeled the main structures and prop set in 3ds Max, with trim sheet textures authored in Substance Designer and unique prop variation in Substance Painter. Assembled and lit the scene in Unreal Engine 5, using emissive signage and subtle fog to sell the quiet, after-hours mood.",
    tags: ["3ds Max", "Substance Painter", "Unreal Engine 5"],
    featured: true,
    gradient: "from-slate-700 via-zinc-800 to-amber-900",
    year: "2025",
  },
  {
    id: "research-laboratory",
    title: "Research Laboratory",
    description:
      "An interior laboratory space with workbenches, glass partitions, cable runs, and equipment props. Aimed at clean readability, believable material contrast, and functional layout.",
    longDescription:
      "Started from a simple blockout to establish circulation and sightlines, then built hard-surface props and room modules in 3ds Max. Applied PBR textures in Substance Painter and used emissive panels and cold-toned lighting in UE5 to reinforce a clinical, high-tech atmosphere.",
    tags: ["3ds Max", "Substance Painter", "Unreal Engine 5"],
    featured: true,
    gradient: "from-cyan-900 via-slate-800 to-blue-950",
    year: "2025",
  },
  {
    id: "forest-shrine",
    title: "Forest Shrine",
    description:
      "A small stone shrine set deep in an overgrown forest. Combines organic ground cover with hand-placed rocks, carved stonework, and soft natural lighting filtering through the trees.",
    longDescription:
      "Sculpted stone detail and surface breakup in ZBrush before integrating the shrine into a forest diorama in 3ds Max. Created moss, bark, and ground tileables in Substance Designer, then assembled the final scene in UE5 with foliage cards and a restrained lighting pass.",
    tags: ["ZBrush", "Substance Designer", "Unreal Engine 5"],
    featured: true,
    gradient: "from-emerald-800 via-green-900 to-stone-900",
    year: "2024",
  },
  {
    id: "stylized-environment",
    title: "Stylized Environment",
    description:
      "A stylized outdoor environment with simplified forms, bold color reads, and hand-crafted texture work. Explores shape language and composition outside a strictly realistic PBR workflow.",
    longDescription:
      "Built the landscape and architecture in Blender with an emphasis on silhouette and color grouping. Painted stylized textures in Substance Painter and presented the scene in Marmoset Toolbag to study lighting and material response without over-relying on micro surface detail.",
    tags: ["Blender", "Substance Painter", "Marmoset Toolbag"],
    featured: true,
    gradient: "from-violet-600 via-fuchsia-700 to-orange-600",
    year: "2024",
  },
];

export const skills: Skill[] = [
  { name: "3ds Max", category: "modeling" },
  { name: "ZBrush", category: "modeling" },
  { name: "Blender", category: "modeling" },
  { name: "Substance Painter", category: "texturing" },
  { name: "Substance Designer", category: "texturing" },
  { name: "Unreal Engine 5", category: "engine" },
  { name: "Marmoset Toolbag", category: "other" },
];

export const softwareSkills = [
  { name: "3ds Max", level: 75 },
  { name: "Substance Painter", level: 78 },
  { name: "Unreal Engine 5", level: 70 },
  { name: "ZBrush", level: 68 },
  { name: "Substance Designer", level: 65 },
  { name: "Marmoset Toolbag", level: 72 },
  { name: "Blender", level: 60 },
];

export const experience: Experience[] = [
  {
    role: "Personal Portfolio Development",
    company: "Independent Work",
    period: "2024 — Present",
    description:
      "Creating environment dioramas, prop collections, and material studies to build a focused portfolio. Each piece targets a specific skill such as modular modeling, PBR texturing, or UE5 scene assembly.",
  },
  {
    role: "3D Environment Art Studies",
    company: "Self-Directed Learning",
    period: "2023 — Present",
    description:
      "Studying environment art pipelines through online resources, reference analysis, and iterative project work. Emphasis on moving assets from high-poly sculpt through bake, texture, and real-time presentation.",
  },
];

export const aboutIntro = [
  "I'm a 3D Environment Artist building my portfolio through personal projects and focused study. I'm drawn to the craft of making spaces feel lived-in — through material detail, prop placement, and lighting that supports the mood of a scene.",
  "My workflow spans blockout and modeling in 3ds Max and Blender, sculpting detail in ZBrush, and authoring PBR materials in Substance Painter and Substance Designer. I assemble and light scenes in Unreal Engine 5, and use Marmoset Toolbag for portfolio renders and material review.",
  "I'm currently looking for junior environment art opportunities where I can keep growing alongside a team — whether through an internship, entry-level role, or collaborative project.",
];

export const socialLinks: SocialLink[] = [
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    description: "Reach out for internships, junior roles, or project inquiries",
  },
  {
    label: "ArtStation",
    href: siteConfig.artStation,
    description: "View full-resolution renders and work-in-progress shots",
  },
  {
    label: "GitHub",
    href: siteConfig.github,
    description: "Personal projects and learning notes",
  },
];

export const skillCategories = {
  modeling: "3D Modeling",
  texturing: "Texturing & Materials",
  engine: "Game Engines",
  other: "Presentation",
} as const;

export const focusAreas = [
  "Exterior Environments",
  "Interior Spaces",
  "Natural Scenes",
  "Stylized Art",
] as const;
