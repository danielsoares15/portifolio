"use client"

import { type PersonaData } from "@/lib/storage-types"

interface SkillsSectionProps {
  persona: PersonaData
}

export function SkillsSection({ persona }: SkillsSectionProps) {
  return (
    <section className="px-6 py-16 md:px-12 lg:px-24">
      <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-8">
        Habilidades
      </h2>

      <div className="flex flex-wrap gap-3">
        {persona.skills.map((skill, index) => (
          <span
            key={skill}
            className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-500"
            style={{
              backgroundColor: `color-mix(in oklch, ${persona.color} 15%, transparent)`,
              color: persona.color,
              animationDelay: `${index * 50}ms`,
            }}
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}
