"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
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
import { getPersonas, addProject, updateProject, deleteProject } from "@/lib/storage"
import { type PersonaData, type Project } from "@/lib/storage-types"
import { Plus, Pencil, Trash2, Save, Folder, ExternalLink, X } from "lucide-react"

export function ProjectsTab() {
  const [personas, setPersonas] = useState<PersonaData[]>([])
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>("")
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isNew, setIsNew] = useState(false)
  const [newTech, setNewTech] = useState("")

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
    setEditingProject({
      id: "",
      name: "",
      description: "",
      tech: [],
      image: "",
      link: "",
    })
    setIsNew(true)
    setIsDialogOpen(true)
  }

  const handleEdit = (project: Project) => {
    setEditingProject({ ...project })
    setIsNew(false)
    setIsDialogOpen(true)
  }

  const handleSave = () => {
    if (!editingProject || !selectedPersonaId) return

    if (isNew) {
      addProject(selectedPersonaId, editingProject)
    } else {
      updateProject(selectedPersonaId, editingProject.id, editingProject)
    }

    refreshPersonas()
    setIsDialogOpen(false)
    setEditingProject(null)
  }

  const handleDelete = (projectId: string) => {
    if (confirm("Tem certeza que deseja excluir este projeto?")) {
      deleteProject(selectedPersonaId, projectId)
      refreshPersonas()
    }
  }

  const updateEditingField = (field: keyof Project, value: string | string[]) => {
    if (!editingProject) return
    setEditingProject({ ...editingProject, [field]: value })
  }

  const addTech = () => {
    if (!editingProject || !newTech.trim()) return
    if (!editingProject.tech.includes(newTech.trim())) {
      updateEditingField("tech", [...editingProject.tech, newTech.trim()])
    }
    setNewTech("")
  }

  const removeTech = (tech: string) => {
    if (!editingProject) return
    updateEditingField(
      "tech",
      editingProject.tech.filter((t) => t !== tech)
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-lg font-semibold">Projetos</h3>
          <p className="text-sm text-muted-foreground">
            Gerencie os projetos de cada persona.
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
        <div className="grid gap-4 md:grid-cols-2">
          {selectedPersona.projects.length === 0 ? (
            <Card className="md:col-span-2">
              <CardContent className="py-8 text-center text-muted-foreground">
                <Folder className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Nenhum projeto cadastrado.</p>
                <p className="text-sm">Clique em &quot;Novo&quot; para adicionar.</p>
              </CardContent>
            </Card>
          ) : (
            selectedPersona.projects.map((project) => (
              <Card key={project.id}>
                <CardContent className="py-4">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{project.name}</h4>
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(project)}>
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDelete(project.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs bg-muted px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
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
            <DialogTitle>{isNew ? "Novo Projeto" : "Editar Projeto"}</DialogTitle>
            <DialogDescription>
              {isNew
                ? "Adicione um novo projeto à persona selecionada."
                : "Edite as informações do projeto."}
            </DialogDescription>
          </DialogHeader>
          {editingProject && (
            <div className="space-y-4">
              <FieldGroup>
                <Field>
                  <FieldLabel>Nome do Projeto</FieldLabel>
                  <Input
                    value={editingProject.name}
                    onChange={(e) => updateEditingField("name", e.target.value)}
                    placeholder="Ex: Sistema de Gestão"
                  />
                </Field>
                <Field>
                  <FieldLabel>Descrição</FieldLabel>
                  <Textarea
                    value={editingProject.description}
                    onChange={(e) => updateEditingField("description", e.target.value)}
                    placeholder="Descreva o projeto..."
                    rows={3}
                  />
                </Field>
                <Field>
                  <FieldLabel>Tecnologias</FieldLabel>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {editingProject.tech.map((tech) => (
                      <span
                        key={tech}
                        className="flex items-center gap-1 text-sm bg-primary/10 text-primary px-2 py-1 rounded"
                      >
                        {tech}
                        <button
                          type="button"
                          onClick={() => removeTech(tech)}
                          className="hover:text-destructive"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      value={newTech}
                      onChange={(e) => setNewTech(e.target.value)}
                      placeholder="Ex: React"
                      onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTech())}
                    />
                    <Button type="button" variant="outline" onClick={addTech}>
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </Field>
                <Field>
                  <FieldLabel>Imagem (URL)</FieldLabel>
                  <Input
                    value={editingProject.image || ""}
                    onChange={(e) => updateEditingField("image", e.target.value)}
                    placeholder="/projects/projeto.jpg"
                  />
                </Field>
                <Field>
                  <FieldLabel>Link (opcional)</FieldLabel>
                  <Input
                    value={editingProject.link || ""}
                    onChange={(e) => updateEditingField("link", e.target.value)}
                    placeholder="https://github.com/..."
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
