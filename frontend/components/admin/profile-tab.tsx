"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import { getProfile, updateProfile } from "@/lib/storage"
import { type ProfileData } from "@/lib/storage-types"
import { Save, Plus, X } from "lucide-react"

export function ProfileTab() {
  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [newLanguage, setNewLanguage] = useState({ name: "", level: "" })
  const [newInfo, setNewInfo] = useState("")

  useEffect(() => {
    setProfile(getProfile())
  }, [])

  const handleSave = async () => {
    if (!profile) return
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 300))
    updateProfile(profile)
    setIsSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const updateField = (field: keyof ProfileData, value: string) => {
    if (!profile) return
    setProfile({ ...profile, [field]: value })
  }

  const addLanguage = () => {
    if (!profile || !newLanguage.name || !newLanguage.level) return
    setProfile({
      ...profile,
      languages: [...profile.languages, newLanguage],
    })
    setNewLanguage({ name: "", level: "" })
  }

  const removeLanguage = (index: number) => {
    if (!profile) return
    setProfile({
      ...profile,
      languages: profile.languages.filter((_, i) => i !== index),
    })
  }

  const addAdditionalInfo = () => {
    if (!profile || !newInfo.trim()) return
    setProfile({
      ...profile,
      additionalInfo: [...profile.additionalInfo, newInfo.trim()],
    })
    setNewInfo("")
  }

  const removeAdditionalInfo = (index: number) => {
    if (!profile) return
    setProfile({
      ...profile,
      additionalInfo: profile.additionalInfo.filter((_, i) => i !== index),
    })
  }

  if (!profile) return <div className="p-6">Carregando...</div>

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Informações Básicas</CardTitle>
          <CardDescription>Dados principais do seu perfil exibidos no portfólio.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="grid gap-4 md:grid-cols-2">
              <Field>
                <FieldLabel>Nome Completo</FieldLabel>
                <Input
                  value={profile.name}
                  onChange={(e) => updateField("name", e.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel>Localização</FieldLabel>
                <Input
                  value={profile.location}
                  onChange={(e) => updateField("location", e.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel>Email</FieldLabel>
                <Input
                  type="email"
                  value={profile.email}
                  onChange={(e) => updateField("email", e.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel>Telefone</FieldLabel>
                <Input
                  value={profile.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                />
              </Field>
            </div>
            <Field>
              <FieldLabel>Formação</FieldLabel>
              <Input
                value={profile.education}
                onChange={(e) => updateField("education", e.target.value)}
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Links Profissionais</CardTitle>
          <CardDescription>Seus perfis e redes sociais.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="grid gap-4 md:grid-cols-2">
              <Field>
                <FieldLabel>GitHub</FieldLabel>
                <Input
                  value={profile.github}
                  onChange={(e) => updateField("github", e.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel>LinkedIn</FieldLabel>
                <Input
                  value={profile.linkedin}
                  onChange={(e) => updateField("linkedin", e.target.value)}
                />
              </Field>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Idiomas</CardTitle>
          <CardDescription>Liste os idiomas que você domina.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 mb-4">
            {profile.languages.map((lang, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <div className="flex-1">
                  <span className="font-medium">{lang.name}</span>
                  <span className="text-muted-foreground"> - {lang.level}</span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeLanguage(index)}
                  className="text-destructive hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Idioma"
              value={newLanguage.name}
              onChange={(e) => setNewLanguage({ ...newLanguage, name: e.target.value })}
              className="flex-1"
            />
            <Input
              placeholder="Nível"
              value={newLanguage.level}
              onChange={(e) => setNewLanguage({ ...newLanguage, level: e.target.value })}
              className="flex-1"
            />
            <Button onClick={addLanguage} variant="outline">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Informações Adicionais</CardTitle>
          <CardDescription>Outros destaques do seu perfil.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 mb-4">
            {profile.additionalInfo.map((info, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <span className="flex-1">{info}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeAdditionalInfo(index)}
                  className="text-destructive hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Nova informação"
              value={newInfo}
              onChange={(e) => setNewInfo(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addAdditionalInfo()}
            />
            <Button onClick={addAdditionalInfo} variant="outline">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={isSaving}>
          <Save className="w-4 h-4 mr-2" />
          {isSaving ? "Salvando..." : saved ? "Salvo!" : "Salvar Alterações"}
        </Button>
      </div>
    </div>
  )
}
