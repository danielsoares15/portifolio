"use client"

import { type PersonaData, type ProfileData } from "@/lib/storage-types"
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import Image from "next/image"

interface HeroSectionProps {
  persona: PersonaData
  profile: ProfileData
}

export function HeroSection({ persona, profile }: HeroSectionProps) {
  return (
    <section className="relative min-h-[60vh] flex flex-col justify-center px-6 py-16 md:px-12 lg:px-24">
      <div
        className="absolute inset-0 opacity-5 transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at 30% 50%, ${persona.color} 0%, transparent 50%)`,
        }}
      />

      <div className="relative z-10 max-w-6xl">
        <div className="flex items-center gap-2 text-muted-foreground mb-4">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{profile.location}</span>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center gap-8 mb-6">
          <div className="relative w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 flex-shrink-0">
            <div
              className="absolute inset-0 rounded-full transition-all duration-500"
              style={{
                background: `linear-gradient(135deg, ${persona.color}40, ${persona.color}10)`,
                filter: "blur(20px)",
                transform: "scale(1.1)",
              }}
            />
            <Image
              src={persona.image}
              alt={`${profile.name} - ${persona.role}`}
              width={192}
              height={192}
              className="relative rounded-full object-cover w-full h-full transition-all duration-500 border-4"
              style={{ borderColor: persona.color }}
              priority
            />
          </div>

          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-2">
              <span className="text-foreground">{profile.name.split(" ")[0]}</span>
              <br />
              <span
                className="transition-colors duration-500"
                style={{ color: persona.color }}
              >
                {profile.name.split(" ").slice(1).join(" ")}
              </span>
            </h1>
            
            <p
              className="text-xl md:text-2xl font-medium transition-colors duration-500"
              style={{ color: persona.color }}
            >
              {persona.role}
            </p>
          </div>
        </div>

        <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed mb-8">
          {persona.description}
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span className="text-sm">Email</span>
          </a>
          <a
            href={`tel:${profile.phone}`}
            className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span className="text-sm">Telefone</span>
          </a>
          <a
            href={`https://${profile.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
          >
            <Github className="w-4 h-4" />
            <span className="text-sm">GitHub</span>
          </a>
          <a
            href={`https://${profile.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            <span className="text-sm">LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  )
}
