// Tipos para o sistema de storage modular
// Preparado para migração futura para MySQL ou outro banco de dados

export interface Certificate {
  id: string
  name: string
  description: string
  category: string
  image?: string
  link?: string
}

export interface Project {
  id: string
  name: string
  description: string
  tech: string[]
  image?: string
  link?: string
}

export interface PersonaData {
  id: string
  title: string
  role: string
  description: string
  color: string
  colorClass: string
  image: string
  skills: string[]
  certificates: Certificate[]
  projects: Project[]
}

export interface ProfileData {
  name: string
  location: string
  email: string
  phone: string
  github: string
  linkedin: string
  education: string
  languages: { name: string; level: string }[]
  additionalInfo: string[]
}

export interface AdminUser {
  username: string
  password: string // Em produção, usar hash
}

export interface SiteConfig {
  isInstalled: boolean
  installedAt?: string
  profile: ProfileData
  personas: PersonaData[]
  adminUser?: AdminUser
}

export const DEFAULT_PROFILE: ProfileData = {
  name: "Seu Nome",
  location: "Sua Localização",
  email: "seuemail@email.com",
  phone: "(00) 00000-0000",
  github: "github.com/seuusuario",
  linkedin: "linkedin.com/in/seuusuario",
  education: "Sua Formação",
  languages: [
    { name: "Português", level: "Nativo" },
  ],
  additionalInfo: [],
}

export const DEFAULT_PERSONAS: PersonaData[] = [
  {
    id: "developer",
    title: "Desenvolvedor",
    role: "Full Stack Developer",
    description: "Descrição da sua atuação como desenvolvedor.",
    color: "var(--persona-dev)",
    colorClass: "text-persona-dev",
    image: "/developer-persona.jpg",
    skills: [],
    certificates: [],
    projects: [],
  },
  {
    id: "cybersecurity",
    title: "Cibersegurança",
    role: "Cybersecurity Specialist",
    description: "Descrição da sua atuação em cibersegurança.",
    color: "var(--persona-cyber)",
    colorClass: "text-persona-cyber",
    image: "/security-persona.jpg",
    skills: [],
    certificates: [],
    projects: [],
  },
  {
    id: "telecom",
    title: "Telecomunicações",
    role: "Telecom Technician",
    description: "Descrição da sua atuação em telecomunicações.",
    color: "var(--persona-telecom)",
    colorClass: "text-persona-telecom",
    image: "/telecom-persona.jpg",
    skills: [],
    certificates: [],
    projects: [],
  },
]
