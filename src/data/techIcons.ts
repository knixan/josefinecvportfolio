import { IconType } from "react-icons";
import {
  SiReact,
  SiNodedotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiShadcnui,
  SiMui,
  SiSanity,
  SiPostgresql,
  SiPrisma,
  SiAdobephotoshop,
  SiAdobelightroom,
  SiAdobeillustrator,
  SiBootstrap,
  SiDotnet,
  SiVite,
  SiAngular,
  SiDocker,
  SiSupabase,
  SiFigma,
  SiHono,
  SiExpo,
  SiPnpm,
  SiTurborepo,
  SiStripe,
} from "react-icons/si";
import { RiNextjsLine } from "react-icons/ri";
import { VscAzure } from "react-icons/vsc";
import { FaCode } from "react-icons/fa";

export interface TechIcon {
  icon: IconType;
  name: string;
  color: string;
}

const techIconMap: Record<string, TechIcon> = {
  react: { icon: SiReact, name: "React", color: "currentColor" },
  "react vite": { icon: SiVite, name: "React Vite", color: "currentColor" },
  "next.js": { icon: RiNextjsLine, name: "Next.js", color: "currentColor" },
  "node.js": { icon: SiNodedotjs, name: "Node.js", color: "currentColor" },
  typescript: { icon: SiTypescript, name: "TypeScript", color: "currentColor" },
  javascript: { icon: SiJavascript, name: "JavaScript", color: "currentColor" },
  "javascript/typescript": {
    icon: SiTypescript,
    name: "JS/TS",
    color: "currentColor",
  },
  html: { icon: SiHtml5, name: "HTML", color: "currentColor" },
  css: { icon: SiCss3, name: "CSS", color: "currentColor" },
  "tailwind css": { icon: SiTailwindcss, name: "Tailwind", color: "currentColor" },
  tailwindcss: { icon: SiTailwindcss, name: "Tailwind", color: "currentColor" },
  shadcn: { icon: SiShadcnui, name: "Shadcn", color: "currentColor" },
  "material ui": { icon: SiMui, name: "MUI", color: "currentColor" },
  mui: { icon: SiMui, name: "MUI", color: "currentColor" },
  sanity: { icon: SiSanity, name: "Sanity", color: "currentColor" },
  "sanity cms": { icon: SiSanity, name: "Sanity", color: "currentColor" },
  postgresql: { icon: SiPostgresql, name: "PostgreSQL", color: "currentColor" },
  prisma: { icon: SiPrisma, name: "Prisma", color: "currentColor" },
  photoshop: { icon: SiAdobephotoshop, name: "Photoshop", color: "currentColor" },
  lightroom: { icon: SiAdobelightroom, name: "Lightroom", color: "currentColor" },
  illustrator: {
    icon: SiAdobeillustrator,
    name: "Illustrator",
    color: "currentColor",
  },
  azure: { icon: VscAzure, name: "Azure", color: "currentColor" },
  bootstrap: { icon: SiBootstrap, name: "Bootstrap", color: "currentColor" },
  sql: { icon: SiPostgresql, name: "SQL", color: "currentColor" },
  "asp.net core": { icon: SiDotnet, name: "ASP.NET Core", color: "currentColor" },
  "entity framework core": { icon: SiDotnet, name: "Entity Framework Core", color: "currentColor" },
  "c#": { icon: FaCode, name: "C#", color: "currentColor" },
  csharp: { icon: FaCode, name: "C#", color: "currentColor" },
  angular: { icon: SiAngular, name: "Angular", color: "currentColor" },
  docker: { icon: SiDocker, name: "Docker", color: "currentColor" },
  supabase: { icon: SiSupabase, name: "Supabase", color: "currentColor" },
  figma: { icon: SiFigma, name: "Figma", color: "currentColor" },
  "react native": { icon: SiReact, name: "React Native", color: "currentColor" },
  expo: { icon: SiExpo, name: "Expo", color: "currentColor" },
  hono: { icon: SiHono, name: "Hono", color: "currentColor" },
  pnpm: { icon: SiPnpm, name: "pnpm", color: "currentColor" },
  turborepo: { icon: SiTurborepo, name: "Turborepo", color: "currentColor" },
  stripe: { icon: SiStripe, name: "Stripe", color: "currentColor" },
};

export function getTechIcons(techString: string): TechIcon[] {
  return techString
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter((t) => t.length > 0)
    .map((t) => techIconMap[t])
    .filter((t): t is TechIcon => t !== undefined);
}
