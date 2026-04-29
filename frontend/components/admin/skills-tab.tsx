"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { getPersonas, updateSkills } from "@/lib/storage"
import { type PersonaData } from "@/lib/storage-types"
import { Plus, X, GripVertical, Lightbulb, Save } from "lucide-react"

export function SkillsTab() {
  const [personas, setPersonas] = useState<PersonaData[]>([])
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>("")
  const [skills, setSkills] = useState<string[]>([])
  const [newSkill, setNewSkill] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const p = getPersonas()
    setPersonas(p)
    if (p.length > 0 && !selectedPersonaId) {
      setSelectedPersonaId(p[0].id)
    }
  }, [selectedPersonaId])

  useEffect(() => {
    const persona = personas.find((p) => p.id === selectedPersonaId)
    if (persona) {
      setSkills([...persona.skills])
    }
  }, [selectedPersonaId, personas])

  const handleAddSkill = () => {
    if (!newSkill.trim()) return
    if (!skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()])
    }
    setNewSkill("")
  }

  const handleRemoveSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill))
  }

  const handleSave = async () => {
    if (!selectedPersonaId) return
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 300))
    updateSkills(selectedPersonaId, skills)
    setPersonas(getPersonas())
    setIsSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const moveSkill = (index: number, direction: "up" | "down") => {
    const newSkills = [...skills]
    const newIndex = direction === "up" ? index - 1 : index + 1
    if (newIndex < 0 || newIndex >= skills.length) return
    ;[newSkills[index], newSkills[newIndex]] = [newSkills[newIndex], newSkills[index]]
    setSkills(newSkills)
  }

  const selectedPersona = personas.find((p) => p.id === selectedPersonaId)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-lg font-semibold">Habilidades</h3>
          <p className="text-sm text-muted-foreground">
            Gerencie as habilidades de cada persona.
          </p>
        </div>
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
      </div>

      {selectedPersona && (
        <>
          <Card>
            <CardContent className="py-4">
              <div className="flex gap-2 mb-4">
                <Input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Adicionar nova habilidade..."
                  onKeyDown={(e) => e.key === "Enter" && handleAddSkill()}
                />
                <Button onClick={handleAddSkill}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              {skills.length === 0 ? (
                <div className="py-8 text-center text-muted-foreground">
                  <Lightbulb className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Nenhuma habilidade cadastrada.</p>
                  <p className="text-sm">Adicione suas habilidades acima.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {skills.map((skill, index) => (
                    <div
                      key={skill}
                      className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg group"
                    >
                      <div className="flex flex-col">
                        <button
                          onClick={() => moveSkill(index, "up")}
                          className="text-muted-foreground hover:text-foreground disabled:opacity-30"
                          disabled={index === 0}
                        >
                          <GripVertical className="w-4 h-4 rotate-180" />
                        </button>
                        <button
                          onClick={() => moveSkill(index, "down")}
                          className="text-muted-foreground hover:text-foreground disabled:opacity-30"
                          disabled={index === skills.length - 1}
                        >
                          <GripVertical className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="flex-1 font-medium">{skill}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveSkill(skill)}
                        className="opacity-0 group-hover:opacity-100 text-destructive hover:text-destructive transition-opacity"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button onClick={handleSave} disabled={isSaving}>
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? "Salvando..." : saved ? "Salvo!" : "Salvar Alterações"}
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
