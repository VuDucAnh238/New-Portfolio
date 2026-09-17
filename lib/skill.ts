import {
    SiHtml5,
    SiCss,
    SiJavascript,
    SiTypescript,
    SiReact,
    SiNextdotjs,
    SiTailwindcss,
    SiShadcnui,
    SiGit,
    SiGithub,
} from "react-icons/si";

import { VscCode } from "react-icons/vsc";

export const skillGroups = [
    {
        title: "Frontend",
        skills: [
            {
                name: "HTML",
                icon: SiHtml5,
                color: "text-orange-500",
            },
            {
                name: "CSS",
                icon: SiCss,
                color: "text-blue-500",
            },
            {
                name: "JavaScript",
                icon: SiJavascript,
                color: "text-yellow-500",
            },
            {
                name: "TypeScript",
                icon: SiTypescript,
                color: "text-blue-600",
            },
            {
                name: "React",
                icon: SiReact,
                color: "text-cyan-500",
            },
            {
                name: "Next.js",
                icon: SiNextdotjs,
                color: "text-black dark:text-white",
            },
            {
                name: "Tailwind CSS",
                icon: SiTailwindcss,
                color: "text-cyan-500",
            },
            {
                name: "shadcn/ui",
                icon: SiShadcnui,
                color: "text-black dark:text-white",
            },
        ],
    },

    {
        title: "Tools",
        skills: [
            {
                name: "Git",
                icon: SiGit,
                color: "text-orange-600",
            },
            {
                name: "GitHub",
                icon: SiGithub,
                color: "text-black dark:text-white",
            },
            {
                name: "VS Code",
                icon: VscCode,
                color: "text-blue-500",
            },
        ],
    },
];