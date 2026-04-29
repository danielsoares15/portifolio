"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { getPersonas, addCertificate, updateCertificate, deleteCertificate } from "@/lib/storage"
import { type PersonaData, type Certificate } from "@/lib/storage-types"
import { Plus, Pencil, Trash2, Save, Award, ExternalLink } from "lucide-react"

export function CertificatesTab() {
  const [personas, setPersonas] = useState<PersonaData[]>([])
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>("")
  const [editingCert, setEditingCert] = useState<Certificate | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isNew, setIsNew] = useState(false)

  useEffect(() => {
    const p = getPersonas()
    setPersonas(p)
    if (p.length > 0 && !selectedPersonaId) {
      setSelectedPersonaId(p[0].id)
    }
  }, [selectedPersonaId])

  const refreshPersonas = () => {
    setPersonas(getPersonas())
  }

  const selectedPersona = personas.find((p) => p.id === selectedPersonaId)

  const handleNew = () => {
    setEditingCert({
      id: "",
      name: "",
      description: "",
      category: "",
      image: "",
      link: "",
    })
    setIsNew(true)
    setIsDialogOpen(true)
  }

  const handleEdit = (cert: Certificate) => {
    setEditingCert({ ...cert })
    setIsNew(false)
    setIsDialogOpen(true)
  }

  const handleSave = () => {
    if (!editingCert || !selectedPersonaId) return

    if (isNew) {
      addCertificate(selectedPersonaId, editingCert)
    } else {
      updateCertificate(selectedPersonaId, editingCert.id, editingCert)
    }

    refreshPersonas()
    setIsDialogOpen(false)
    setEditingCert(null)
  }

  const handleDelete = (certId: string) => {
    if (confirm("Tem certeza que deseja excluir este certificado?")) {
      deleteCertificate(selectedPersonaId, certId)
      refreshPersonas()
    }
  }

  const updateEditingField = (field: keyof Certificate, value: string) => {
    if (!editingCert) return
    setEditingCert({ ...editingCert, [field]: value })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-lg font-semibold">Certificados</h3>
          <p className="text-sm text-muted-foreground">
            Gerencie os certificados de cada persona.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedPersonaId} onValueChange={setSelectedPersonaId}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Selecione uma persona" />
            </SelectTrigger>
            <SelectContent>
              {personas.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: p.color }}
                    />
                    {p.title}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={handleNew} disabled={!selectedPersonaId}>
            <Plus className="w-4 h-4 mr-2" />
            Novo
          </Button>
        </div>
      </div>

      {selectedPersona && (
        <div className="space-y-3">
          {selectedPersona.certificates.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                <Award className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Nenhum certificado cadastrado.</p>
                <p className="text-sm">Clique em &quot;Novo&quot; para adicionar.</p>
              </CardContent>
            </Card>
          ) : (
            selectedPersona.certificates.map((cert) => (
              <Card key={cert.id}>
                <CardContent className="py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium">{cert.name}</h4>
                        {cert.link && (
                          <a
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                        {cert.description}
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs bg-muted px-2 py-1 rounded">{cert.category}</span>
                        {cert.image && (
                          <span className="text-xs text-muted-foreground">Com imagem</span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(cert)}>
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDelete(cert.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{isNew ? "Novo Certificado" : "Editar Certificado"}</DialogTitle>
            <DialogDescription>
              {isNew
                ? "Adicione um novo certificado à persona selecionada."
                : "Edite as informações do certificado."}
            </DialogDescription>
          </DialogHeader>
          {editingCert && (
            <div className="space-y-4">
              <FieldGroup>
                <Field>
                  <FieldLabel>Nome do Certificado</FieldLabel>
                  <Input
                    value={editingCert.name}
                    onChange={(e) => updateEditingField("name", e.target.value)}
                    placeholder="Ex: Certificação AWS"
                  />
                </Field>
                <Field>
                  <FieldLabel>Categoria</FieldLabel>
                  <Input
                    value={editingCert.category}
                    onChange={(e) => updateEditingField("category", e.target.value)}
                    placeholder="Ex: Cloud Computing"
                  />
                </Field>
                <Field>
                  <FieldLabel>Descrição</FieldLabel>
                  <Textarea
                    value={editingCert.description}
                    onChange={(e) => updateEditingField("description", e.target.value)}
                    placeholder="Descreva o certificado..."
                    rows={3}
                  />
                </Field>
                <Field>
                  <FieldLabel>Imagem (URL)</FieldLabel>
                  <Input
                    value={editingCert.image || ""}
                    onChange={(e) => updateEditingField("image", e.target.value)}
                    placeholder="/certificates/certificado.jpg"
                  />
                </Field>
                <Field>
                  <FieldLabel>Link (opcional)</FieldLabel>
                  <Input
                    value={editingCert.link || ""}
                    onChange={(e) => updateEditingField("link", e.target.value)}
                    placeholder="https://..."
                  />
                </Field>
              </FieldGroup>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleSave}>
                  <Save className="w-4 h-4 mr-2" />
                  Salvar
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
