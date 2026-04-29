"use client"

import { cn } from "@/lib/utils"
import { type PersonaData } from "@/lib/storage-types"
import { Code, Shield, Wifi, User } from "lucide-react"

const icons: Record<string, React.ElementType> = {
  developer: Code,
  cybersecurity: Shield,
  telecom: Wifi,
}

interface PersonaSelectorProps {
  personas: PersonaData[]
  activePersona: PersonaData
  onSelect: (persona: PersonaData) => void
  isAutoRotating: boolean
  onToggleAutoRotate: () => void
}

export function PersonaSelector({
  personas,
  activePersona,
  onSelect,
  isAutoRotating,
  onToggleAutoRotate,
}: PersonaSelectorProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-2">
        {personas.map((persona) => {
          const Icon = icons[persona.id] || User
          const isActive = activePersona.id === persona.id

          return (
            <button
              key={persona.id}
              onClick={() => onSelect(persona)}
              className={cn(
                "relative flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-500 font-medium",
                isActive
                  ? "bg-foreground text-background"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              )}
              style={
                isActive
                  ? {
                      backgroundColor: persona.color,
                      color: "var(--background)",
                    }
                  : {}
              }
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{persona.title}</span>
              {isActive && (
                <span
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                  style={{ backgroundColor: persona.color }}
                />
              )}
            </button>
          )
        })}
      </div>

      <button
        onClick={onToggleAutoRotate}
        className={cn(
          "text-xs px-3 py-1 rounded-full transition-all",
          isAutoRotating
            ? "bg-primary/20 text-primary"
            : "bg-secondary text-muted-foreground"
        )}
      >
        {isAutoRotating ? "Auto-rotacao ativa" : "Ativar auto-rotacao"}
      </button>
    </div>
  )
}
