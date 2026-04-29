"use client"

import { type PersonaData } from "@/lib/storage-types"
import { Award, ExternalLink } from "lucide-react"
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

interface CertificatesSectionProps {
  persona: PersonaData
}

export function CertificatesSection({ persona }: CertificatesSectionProps) {
  const groupedCertificates = persona.certificates.reduce(
    (acc, cert) => {
      if (!acc[cert.category]) {
        acc[cert.category] = []
      }
      acc[cert.category].push(cert)
      return acc
    },
    {} as Record<string, typeof persona.certificates>
  )

  return (
    <section className="px-6 py-16 md:px-12 lg:px-24 bg-card">
      <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-8">
        Certificados
      </h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(groupedCertificates).map(([category, certs]) => (
          <div key={category} className="space-y-4">
            <h3
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: persona.color }}
            >
              {category}
            </h3>

            <div className="space-y-3">
              {certs.map((cert) => (
                <Dialog key={cert.name}>
                  <DialogTrigger asChild>
                    <button
                      className="group p-4 rounded-xl bg-background border border-border hover:border-primary/30 transition-all duration-300 w-full text-left cursor-pointer"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className="p-2 rounded-lg transition-colors duration-300"
                          style={{
                            backgroundColor: `color-mix(in oklch, ${persona.color} 15%, transparent)`,
                          }}
                        >
                          <Award
                            className="w-4 h-4 transition-colors duration-300"
                            style={{ color: persona.color }}
                          />
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {cert.name}
                          </h4>
                          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                            {cert.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <Award
                          className="w-5 h-5"
                          style={{ color: persona.color }}
                        />
                        {cert.name}
                      </DialogTitle>
                      <DialogDescription className="text-left">
                        {cert.description}
                      </DialogDescription>
                    </DialogHeader>
                    {cert.image && (
                      <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden border">
                        <Image
                          src={cert.image}
                          alt={cert.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    {cert.link && (
                      <Button asChild className="w-full">
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Ver Certificado
                        </a>
                      </Button>
                    )}
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </div>
        ))}
      </div>

      {persona.certificates.length === 0 && (
        <p className="text-muted-foreground text-center py-8">
          Nenhum certificado disponivel para esta persona.
        </p>
      )}
    </section>
  )
}
