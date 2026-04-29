"use client"

import { useState, useEffect, useCallback } from "react"
import { usePortfolioData } from "@/hooks/use-portfolio-data"
import { type PersonaData } from "@/lib/storage-types"
import { PersonaSelector } from "@/components/persona-selector"
import { HeroSection } from "@/components/hero-section"
import { SkillsSection } from "@/components/skills-section"
import { CertificatesSection } from "@/components/certificates-section"
import { ProjectsSection } from "@/components/projects-section"
import { AboutSection } from "@/components/about-section"
import { Settings } from "lucide-react"
import Link from "next/link"

const ROTATION_INTERVAL = 8000 // 8 seconds

export default function Portfolio() {
  const { personas, profile, isConfigured, isLoading } = usePortfolioData()
  const [activePersona, setActivePersona] = useState<PersonaData | null>(null)
  const [isAutoRotating, setIsAutoRotating] = useState(true)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [showSetupPrompt, setShowSetupPrompt] = useState(false)

  // Inicializar persona ativa quando os dados carregarem
  useEffect(() => {
    if (!isLoading && personas.length > 0 && !activePersona) {
      setActivePersona(personas[0])
    }
  }, [isLoading, personas, activePersona])

  const rotatePersona = useCallback(() => {
    if (!activePersona || personas.length === 0) return
    const currentIndex = personas.findIndex((p) => p.id === activePersona.id)
    const nextIndex = (currentIndex + 1) % personas.length
    setIsTransitioning(true)
    setTimeout(() => {
      setActivePersona(personas[nextIndex])
      setIsTransitioning(false)
    }, 300)
  }, [activePersona, personas])

  useEffect(() => {
    if (!isAutoRotating || !activePersona) return

    const interval = setInterval(rotatePersona, ROTATION_INTERVAL)
    return () => clearInterval(interval)
  }, [isAutoRotating, rotatePersona, activePersona])

  useEffect(() => {
    if (isLoading || isConfigured) return
    const dismissed = localStorage.getItem("portfolio_setup_prompt_dismissed")
    setShowSetupPrompt(dismissed !== "1")
  }, [isLoading, isConfigured])

  const handlePersonaSelect = (persona: PersonaData) => {
    if (persona.id === activePersona?.id) return
    setIsAutoRotating(false)
    setIsTransitioning(true)
    setTimeout(() => {
      setActivePersona(persona)
      setIsTransitioning(false)
    }, 300)
  }

  const toggleAutoRotate = () => {
    setIsAutoRotating((prev) => !prev)
  }

  const dismissSetupPrompt = () => {
    localStorage.setItem("portfolio_setup_prompt_dismissed", "1")
    setShowSetupPrompt(false)
  }

  if (isLoading || !activePersona) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Carregando portfólio...</div>
      </div>
    )
  }

  return (
    <main
      className={`min-h-screen transition-opacity duration-300 ${
        isTransitioning ? "opacity-80" : "opacity-100"
      }`}
    >
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="px-6 py-4 md:px-12 lg:px-24 flex items-center justify-between">
          <PersonaSelector
            personas={personas}
            activePersona={activePersona}
            onSelect={handlePersonaSelect}
            isAutoRotating={isAutoRotating}
            onToggleAutoRotate={toggleAutoRotate}
          />
          {isConfigured && (
            <Link
              href="/admin"
              className="text-muted-foreground hover:text-foreground transition-colors p-2"
              title="Painel Admin"
            >
              <Settings className="w-5 h-5" />
            </Link>
          )}
        </div>
      </header>

      <div className="transition-all duration-500">
        {!isConfigured && showSetupPrompt && (
          <div className="px-6 py-4 md:px-12 lg:px-24 border-b border-border bg-card/70">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-foreground">Primeira inicializacao detectada</p>
                <p className="text-sm text-muted-foreground">
                  Configure seu portfolio para ativar painel admin, autenticacao e dados personalizados.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href="/install"
                  className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                >
                  Configurar agora
                </Link>
                <button
                  type="button"
                  onClick={dismissSetupPrompt}
                  className="inline-flex items-center justify-center rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-muted"
                >
                  Ver modo demo
                </button>
              </div>
            </div>
          </div>
        )}
        <HeroSection persona={activePersona} profile={profile} />
        <SkillsSection persona={activePersona} />
        <CertificatesSection persona={activePersona} />
        <ProjectsSection persona={activePersona} />
        <AboutSection persona={activePersona} profile={profile} />
      </div>

      <footer className="px-6 py-8 md:px-12 lg:px-24 border-t border-border">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            2026 {profile.name}. Portfolio Multipersona.
          </p>
          <div className="flex items-center gap-2">
            {personas.map((persona) => (
              <span
                key={persona.id}
                className="w-2 h-2 rounded-full transition-all duration-300"
                style={{
                  backgroundColor: persona.color,
                  opacity: persona.id === activePersona.id ? 1 : 0.3,
                  transform:
                    persona.id === activePersona.id ? "scale(1.5)" : "scale(1)",
                }}
              />
            ))}
          </div>
        </div>
      </footer>
    </main>
  )
}
