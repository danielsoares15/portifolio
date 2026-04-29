"use client"

import { type PersonaData } from "@/lib/storage-types"
import { ArrowUpRight, ExternalLink, Folder } from "lucide-react"
import Image from "next/image"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface ProjectsSectionProps {
  persona: PersonaData
}

export function ProjectsSection({ persona }: ProjectsSectionProps) {
  return (
    <section className="px-6 py-16 md:px-12 lg:px-24">
      <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-8">
        Projetos
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        {persona.projects.map((project) => (
          <Dialog key={project.name}>
            <DialogTrigger asChild>
              <article
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="p-3 rounded-xl transition-colors duration-300"
                    style={{
                      backgroundColor: `color-mix(in oklch, ${persona.color} 15%, transparent)`,
                    }}
                  >
                    <Folder
                      className="w-5 h-5 transition-colors duration-300"
                      style={{ color: persona.color }}
                    />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.name}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-medium rounded-md bg-secondary text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </DialogTrigger>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Folder className="w-5 h-5" style={{ color: persona.color }} />
                  {project.name}
                </DialogTitle>
              </DialogHeader>
              {project.image && (
                <div className="relative w-full aspect-video rounded-lg overflow-hidden border">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <DialogDescription className="text-left text-base leading-relaxed">
                {project.description}
              </DialogDescription>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-sm font-medium rounded-md"
                    style={{
                      backgroundColor: `color-mix(in oklch, ${persona.color} 15%, transparent)`,
                      color: persona.color,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {project.link && (
                <Button asChild className="w-full">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Ver Projeto
                  </a>
                </Button>
              )}
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </section>
  )
}
