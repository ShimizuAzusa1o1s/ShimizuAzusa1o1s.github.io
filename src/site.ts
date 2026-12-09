// Site-wide settings: owner name, navigation, and contact links.

export interface NavItem {
    readonly label: string;
    readonly href: string;
}

export interface ContactLink {
    readonly label: string;
    readonly href: string;
}

export const SITE = {
    title: "Tzu-Yi Wang",
    author: "Tzu-Yi Wang",
    shortName: "Tzu-Yi",
    tagline:
        "CSIE student at NTU. I mainly focus on diffusion-based generative models, and keep the notes along the way.",
    description: "Experience, projects, and programming notes of Tzu-Yi Wang.",
} as const;

export const NAV: readonly NavItem[] = [
    { label: "Experience", href: "/experience/" },
    { label: "Projects", href: "/projects/" },
    { label: "Notes", href: "/notes/" },
    { label: "About", href: "/about/" },
];

export const CONTACTS: readonly ContactLink[] = [
    { label: "GitHub", href: "https://github.com/ShimizuAzusa1o1s" },
    { label: "Email", href: "mailto:shimizuazusa1o1s@gmail.com" },
];
