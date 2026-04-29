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
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { getPersonas, updatePersona, addPersona, deletePersona } from "@/lib/storage"
import { type PersonaData } from "@/lib/storage-types"
import { Plus, Pencil, Trash2, Save, User } from "lucide-react"

const PERSONA_COLORS = [
  { id: "dev", color: "var(--persona-dev)", colorClass: "text-persona-dev", label: "Azul (Dev)" },
  { id: "cyber", color: "var(--persona-cyber)", colorClass: "text-persona-cyber", label: "Vermelho (Cyber)" },
  { id: "telecom", color: "var(--persona-telecom)", colorClass: "text-persona-telecom", label: "Laranja (Telecom)" },
]

export function PersonasTab() {
  const [personas, setPersonas] = useState<PersonaData[]>([])
  const [editingPersona, setEditingPersona] = useState<PersonaData | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isNew, setIsNew] = useState(false)

  useEffect(() => {
    setPersonas(getPersonas())
  }, [])

  const refreshPersonas = () => {
    setPersonas(getPersonas())
  }

  const handleEdit = (persona: PersonaData) => {
    setEditingPersona({ ...persona })
    setIsNew(false)
    setIsDialogOpen(true)
  }

  const handleNew = () => {
    setEditingPersona({
      id: "",
      title: "",
      role: "",
      description: "",
      color: PERSONA_COLORS[0].color,
      colorClass: PERSONA_COLORS[0].colorClass,
      image: "/developer-persona.jpg",
      skills: [],
      certificates: [],
      projects: [],
    })
    setIsNew(true)
    setIsDialogOpen(true)
  }

  const handleSave = () => {
    if (!editingPersona) return
    
    if (isNew) {
      addPersona(editingPersona)
    } else {
      updatePersona(editingPersona.id, editingPersona)
    }
    
    refreshPersonas()
    setIsDialogOpen(false)
    setEditingPersona(null)
  }

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja excluir esta persona? Todos os certificados, projetos e habilidades serão perdidos.")) {
      deletePersona(id)
      refreshPersonas()
    }
  }

  const updateEditingField = (field: keyof PersonaData, value: string) => {
    if (!editingPersona) return
    setEditingPersona({ ...editingPersona, [field]: value })
  }

  const handleColorChange = (colorId: string) => {
    const colorOption = PERSONA_COLORS.find((c) => c.id === colorId)
    if (colorOption && editingPersona) {
      setEditingPersona({
        ...editingPersona,
        color: colorOption.color,
        colorClass: colorOption.colorClass,
      })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold">Categorias / Personas</h3>
          <p className="text-sm text-muted-foreground">
            Gerencie as diferentes áreas de atuação do seu portfólio.
          </p>
        </div>
        <Button onClick={handleNew}>
          <Plus className="w-4 h-4 mr-2" />
          Nova Persona
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {personas.map((persona) => (
          <Card key={persona.id} className="relative">
            <CardHeader>
              <div
                className="absolute top-4 right-4 w-3 h-3 rounded-full"
                style={{ backgroundColor: persona.color }}
              />
              <CardTitle className="text-lg">{persona.title}</CardTitle>
              <CardDescription>{persona.role}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                {persona.description}
              </p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                <span>{persona.skills.length} habilidades</span>
                <span>•</span>
                <span>{persona.certificates.length} certificados</span>
                <span>•</span>
                <span>{persona.projects.length} projetos</span>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => handleEdit(persona)}>
                  <Pencil className="w-3 h-3 mr-1" />
                  Editar
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-destructive hover:text-destructive"
                  onClick={() => handleDelete(persona.id)}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{isNew ? "Nova Persona" : "Editar Persona"}</DialogTitle>
            <DialogDescription>
              {isNew
                ? "Adicione uma nova área de atuação ao seu portfólio."
                : "Edite as informações básicas da persona."}
            </DialogDescription>
          </DialogHeader>
          {editingPersona && (
            <div className="space-y-4">
              <FieldGroup>
                <Field>
                  <FieldLabel>Título</FieldLabel>
                  <Input
                    value={editingPersona.title}
                    onChange={(e) => updateEditingField("title", e.target.value)}
                    placeholder="Ex: Desenvolvedor"
                  />
                </Field>
                <Field>
                  <FieldLabel>Cargo / Função</FieldLabel>
                  <Input
                    value={editingPersona.role}
                    onChange={(e) => updateEditingField("role", e.target.value)}
                    placeholder="Ex: Full Stack Developer"
                  />
                </Field>
                <Field>
                  <FieldLabel>Descrição</FieldLabel>
                  <Textarea
                    value={editingPersona.description}
                    onChange={(e) => updateEditingField("description", e.target.value)}
                    placeholder="Descreva sua atuação nesta área..."
                    rows={3}
                  />
                </Field>
                <Field>
                  <FieldLabel>Cor</FieldLabel>
                  <Select
                    value={PERSONA_COLORS.find((c) => c.color === editingPersona.color)?.id || "dev"}
                    onValueChange={handleColorChange}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {PERSONA_COLORS.map((color) => (
                        <SelectItem key={color.id} value={color.id}>
                          <div className="flex items-center gap-2">
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: color.color }}
                            />
                            {color.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel>Imagem</FieldLabel>
                  <Input
                    value={editingPersona.image}
                    onChange={(e) => updateEditingField("image", e.target.value)}
                    placeholder="/developer-persona.jpg"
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
