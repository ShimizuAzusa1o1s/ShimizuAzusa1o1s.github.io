// Site-wide settings: owner name, navigation, and contact links.

export interface NavItem {
    readonly label: string;
    readonly href: string;
}

export interface ContactLink {
    readonly label: string;
    readonly href: string;
    readonly icon: "github" | "mail";
}

export interface SkillGroup {
    readonly area: string;
    readonly items: readonly string[];
}

export const SITE = {
    title: "Tzu-Yi Wang",
    author: "Tzu-Yi Wang",
    shortName: "Tzu-Yi",
    tagline:
        "CSIE student at NTU. I mainly focus on diffusion-based generative models.",
    description: "Experience, projects, and programming notes of Tzu-Yi Wang.",
    // Short line in the hero badge. Keep it in step with experience.yaml.
    status: "Undergraduate Researcher // SALM-Lab",
    location: "Taipei, Taiwan",
    affiliation: "NTU CSIE",
} as const;

export const SKILLS: readonly SkillGroup[] = [
    { area: "Programming", items: ["C/C++", "Python"] },
    {
        area: "Tools",
        items: ["Linux", "Git", "PyTorch", "Hugging Face Transformers", "NumPy"],
    },
];

export const NAV: readonly NavItem[] = [
    { label: "Experience", href: "/experience/" },
    { label: "Projects", href: "/projects/" },
    { label: "Notes", href: "/notes/" },
    { label: "About", href: "/about/" },
];

export const CONTACTS: readonly ContactLink[] = [
    { label: "GitHub", href: "https://github.com/ShimizuAzusa1o1s", icon: "github" },
    { label: "Email", href: "mailto:shimizuazusa1o1s@gmail.com", icon: "mail" },
];
