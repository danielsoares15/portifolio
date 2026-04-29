// Serviço de Storage - Camada de abstração
// Atualmente usa localStorage, preparado para migrar para MySQL

import {
  type SiteConfig,
  type ProfileData,
  type PersonaData,
  type Certificate,
  type Project,
  type AdminUser,
  DEFAULT_PROFILE,
  DEFAULT_PERSONAS,
} from "./storage-types"

const STORAGE_KEY = "portfolio_config"

// Gerar ID único
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}

// Obter configuração completa
export function getConfig(): SiteConfig | null {
  if (typeof window === "undefined") return null
  const data = localStorage.getItem(STORAGE_KEY)
  if (!data) return null
  try {
    return JSON.parse(data) as SiteConfig
  } catch {
    return null
  }
}

// Salvar configuração completa
export function saveConfig(config: SiteConfig): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
}

// Verificar se o site está instalado
export function isInstalled(): boolean {
  const config = getConfig()
  return config?.isInstalled === true
}

// Inicializar instalação
export function initInstall(profile: ProfileData, adminUser: AdminUser): void {
  const config: SiteConfig = {
    isInstalled: true,
    installedAt: new Date().toISOString(),
    profile,
    personas: DEFAULT_PERSONAS,
    adminUser,
  }
  saveConfig(config)
}

// ============ PROFILE ============

export function getProfile(): ProfileData {
  const config = getConfig()
  return config?.profile || DEFAULT_PROFILE
}

export function updateProfile(profile: Partial<ProfileData>): void {
  const config = getConfig()
  if (!config) return
  config.profile = { ...config.profile, ...profile }
  saveConfig(config)
}

// ============ PERSONAS ============

export function getPersonas(): PersonaData[] {
  const config = getConfig()
  return config?.personas || DEFAULT_PERSONAS
}

export function getPersonaById(id: string): PersonaData | undefined {
  return getPersonas().find((p) => p.id === id)
}

export function updatePersona(id: string, data: Partial<PersonaData>): void {
  const config = getConfig()
  if (!config) return
  const index = config.personas.findIndex((p) => p.id === id)
  if (index !== -1) {
    config.personas[index] = { ...config.personas[index], ...data }
    saveConfig(config)
  }
}

export function addPersona(persona: Omit<PersonaData, "id">): PersonaData {
  const config = getConfig()
  if (!config) throw new Error("Site não instalado")
  const newPersona: PersonaData = { ...persona, id: generateId() }
  config.personas.push(newPersona)
  saveConfig(config)
  return newPersona
}

export function deletePersona(id: string): void {
  const config = getConfig()
  if (!config) return
  config.personas = config.personas.filter((p) => p.id !== id)
  saveConfig(config)
}

// ============ CERTIFICATES ============

export function addCertificate(personaId: string, cert: Omit<Certificate, "id">): Certificate {
  const config = getConfig()
  if (!config) throw new Error("Site não instalado")
  const persona = config.personas.find((p) => p.id === personaId)
  if (!persona) throw new Error("Persona não encontrada")
  const newCert: Certificate = { ...cert, id: generateId() }
  persona.certificates.push(newCert)
  saveConfig(config)
  return newCert
}

export function updateCertificate(personaId: string, certId: string, data: Partial<Certificate>): void {
  const config = getConfig()
  if (!config) return
  const persona = config.personas.find((p) => p.id === personaId)
  if (!persona) return
  const index = persona.certificates.findIndex((c) => c.id === certId)
  if (index !== -1) {
    persona.certificates[index] = { ...persona.certificates[index], ...data }
    saveConfig(config)
  }
}

export function deleteCertificate(personaId: string, certId: string): void {
  const config = getConfig()
  if (!config) return
  const persona = config.personas.find((p) => p.id === personaId)
  if (!persona) return
  persona.certificates = persona.certificates.filter((c) => c.id !== certId)
  saveConfig(config)
}

// ============ PROJECTS ============

export function addProject(personaId: string, project: Omit<Project, "id">): Project {
  const config = getConfig()
  if (!config) throw new Error("Site não instalado")
  const persona = config.personas.find((p) => p.id === personaId)
  if (!persona) throw new Error("Persona não encontrada")
  const newProject: Project = { ...project, id: generateId() }
  persona.projects.push(newProject)
  saveConfig(config)
  return newProject
}

export function updateProject(personaId: string, projectId: string, data: Partial<Project>): void {
  const config = getConfig()
  if (!config) return
  const persona = config.personas.find((p) => p.id === personaId)
  if (!persona) return
  const index = persona.projects.findIndex((p) => p.id === projectId)
  if (index !== -1) {
    persona.projects[index] = { ...persona.projects[index], ...data }
    saveConfig(config)
  }
}

export function deleteProject(personaId: string, projectId: string): void {
  const config = getConfig()
  if (!config) return
  const persona = config.personas.find((p) => p.id === personaId)
  if (!persona) return
  persona.projects = persona.projects.filter((p) => p.id !== projectId)
  saveConfig(config)
}

// ============ SKILLS ============

export function addSkill(personaId: string, skill: string): void {
  const config = getConfig()
  if (!config) return
  const persona = config.personas.find((p) => p.id === personaId)
  if (!persona) return
  if (!persona.skills.includes(skill)) {
    persona.skills.push(skill)
    saveConfig(config)
  }
}

export function removeSkill(personaId: string, skill: string): void {
  const config = getConfig()
  if (!config) return
  const persona = config.personas.find((p) => p.id === personaId)
  if (!persona) return
  persona.skills = persona.skills.filter((s) => s !== skill)
  saveConfig(config)
}

export function updateSkills(personaId: string, skills: string[]): void {
  const config = getConfig()
  if (!config) return
  const persona = config.personas.find((p) => p.id === personaId)
  if (!persona) return
  persona.skills = skills
  saveConfig(config)
}

// ============ AUTH ============

export function validateLogin(username: string, password: string): boolean {
  const config = getConfig()
  if (!config?.adminUser) return false
  return config.adminUser.username === username && config.adminUser.password === password
}

export function updateAdminPassword(newPassword: string): void {
  const config = getConfig()
  if (!config?.adminUser) return
  config.adminUser.password = newPassword
  saveConfig(config)
}

// ============ RESET ============

export function resetSite(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(STORAGE_KEY)
}
