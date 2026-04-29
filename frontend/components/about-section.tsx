"use client"

import { type PersonaData, type ProfileData } from "@/lib/storage-types"
import { BookOpen, Globe, Lightbulb } from "lucide-react"

interface AboutSectionProps {
  persona: PersonaData
  profile: ProfileData
}

export function AboutSection({ persona, profile }: AboutSectionProps) {
  return (
    <section className="px-6 py-16 md:px-12 lg:px-24 bg-card">
      <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-8">
        Sobre
      </h2>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="space-y-4">
          <div
            className="p-3 rounded-xl w-fit"
            style={{
              backgroundColor: `color-mix(in oklch, ${persona.color} 15%, transparent)`,
            }}
          >
            <BookOpen className="w-5 h-5" style={{ color: persona.color }} />
          </div>
          <h3 className="font-semibold text-foreground">Formacao</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {profile.education}
          </p>
        </div>

        <div className="space-y-4">
          <div
            className="p-3 rounded-xl w-fit"
            style={{
              backgroundColor: `color-mix(in oklch, ${persona.color} 15%, transparent)`,
            }}
          >
            <Globe className="w-5 h-5" style={{ color: persona.color }} />
          </div>
          <h3 className="font-semibold text-foreground">Idiomas</h3>
          <ul className="space-y-2">
            {profile.languages.map((lang) => (
              <li key={lang.name} className="text-muted-foreground text-sm">
                <span className="text-foreground font-medium">{lang.name}</span>{" "}
                - {lang.level}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <div
            className="p-3 rounded-xl w-fit"
            style={{
              backgroundColor: `color-mix(in oklch, ${persona.color} 15%, transparent)`,
            }}
          >
            <Lightbulb className="w-5 h-5" style={{ color: persona.color }} />
          </div>
          <h3 className="font-semibold text-foreground">Diferenciais</h3>
          <ul className="space-y-2">
            {profile.additionalInfo.length > 0 ? (
              profile.additionalInfo.map((info) => (
                <li key={info} className="text-muted-foreground text-sm">
                  {info}
                </li>
              ))
            ) : (
              <li className="text-muted-foreground text-sm">
                Adicione diferenciais no painel admin.
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  )
}
