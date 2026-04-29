"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import { isInstalled, initInstall } from "@/lib/storage"
import { type ProfileData, DEFAULT_PROFILE } from "@/lib/storage-types"
import { CheckCircle2, ChevronLeft, ChevronRight, User, Link2, Shield, Sparkles } from "lucide-react"

type Step = "welcome" | "profile" | "links" | "admin" | "complete"

const steps: { id: Step; title: string; icon: React.ReactNode }[] = [
  { id: "welcome", title: "Boas-vindas", icon: <Sparkles className="w-5 h-5" /> },
  { id: "profile", title: "Perfil", icon: <User className="w-5 h-5" /> },
  { id: "links", title: "Links", icon: <Link2 className="w-5 h-5" /> },
  { id: "admin", title: "Admin", icon: <Shield className="w-5 h-5" /> },
  { id: "complete", title: "Concluído", icon: <CheckCircle2 className="w-5 h-5" /> },
]

export default function InstallPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<Step>("welcome")
  const [isChecking, setIsChecking] = useState(true)
  
  // Form data
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE)
  const [adminUsername, setAdminUsername] = useState("admin")
  const [adminPassword, setAdminPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    // Verificar se já está instalado
    if (isInstalled()) {
      router.push("/")
    } else {
      setIsChecking(false)
    }
  }, [router])

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep)

  const handleNext = () => {
    setError("")
    
    if (currentStep === "admin") {
      // Validar senha
      if (adminPassword.length < 6) {
        setError("A senha deve ter pelo menos 6 caracteres")
        return
      }
      if (adminPassword !== confirmPassword) {
        setError("As senhas não coincidem")
        return
      }
      
      // Salvar configuração
      initInstall(profile, { username: adminUsername, password: adminPassword })
      setCurrentStep("complete")
      return
    }

    const nextIndex = currentStepIndex + 1
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex].id)
    }
  }

  const handleBack = () => {
    const prevIndex = currentStepIndex - 1
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex].id)
    }
  }

  const updateProfile = (field: keyof ProfileData, value: string) => {
    setProfile((prev) => ({ ...prev, [field]: value }))
  }

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Verificando...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Progress bar */}
      <div className="border-b bg-card">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                    index < currentStepIndex
                      ? "bg-primary border-primary text-primary-foreground"
                      : index === currentStepIndex
                        ? "border-primary text-primary"
                        : "border-muted text-muted-foreground"
                  }`}
                >
                  {index < currentStepIndex ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    step.icon
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`hidden sm:block w-12 md:w-20 h-0.5 mx-2 ${
                      index < currentStepIndex ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="hidden sm:flex items-center justify-between mt-2">
            {steps.map((step) => (
              <span
                key={step.id}
                className={`text-xs ${
                  step.id === currentStep ? "text-foreground font-medium" : "text-muted-foreground"
                }`}
              >
                {step.title}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <Card className="w-full max-w-xl">
          {currentStep === "welcome" && (
            <>
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Bem-vindo ao seu Portfólio</CardTitle>
                <CardDescription className="text-base">
                  Vamos configurar seu portfólio em apenas alguns passos. Você poderá editar todas as informações depois pelo painel de administração.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                <Button onClick={handleNext} size="lg">
                  Começar Configuração
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </>
          )}

          {currentStep === "profile" && (
            <>
              <CardHeader>
                <CardTitle>Informações do Perfil</CardTitle>
                <CardDescription>
                  Preencha suas informações básicas que serão exibidas no portfólio.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field>
                    <FieldLabel>Nome Completo</FieldLabel>
                    <Input
                      value={profile.name}
                      onChange={(e) => updateProfile("name", e.target.value)}
                      placeholder="Seu nome completo"
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Localização</FieldLabel>
                    <Input
                      value={profile.location}
                      onChange={(e) => updateProfile("location", e.target.value)}
                      placeholder="Cidade, Estado, País"
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Email</FieldLabel>
                    <Input
                      type="email"
                      value={profile.email}
                      onChange={(e) => updateProfile("email", e.target.value)}
                      placeholder="seu@email.com"
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Telefone</FieldLabel>
                    <Input
                      value={profile.phone}
                      onChange={(e) => updateProfile("phone", e.target.value)}
                      placeholder="(00) 00000-0000"
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Formação</FieldLabel>
                    <Input
                      value={profile.education}
                      onChange={(e) => updateProfile("education", e.target.value)}
                      placeholder="Sua formação acadêmica"
                    />
                  </Field>
                </FieldGroup>
              </CardContent>
            </>
          )}

          {currentStep === "links" && (
            <>
              <CardHeader>
                <CardTitle>Links e Redes Sociais</CardTitle>
                <CardDescription>
                  Adicione seus links profissionais para facilitar o contato.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field>
                    <FieldLabel>GitHub</FieldLabel>
                    <Input
                      value={profile.github}
                      onChange={(e) => updateProfile("github", e.target.value)}
                      placeholder="github.com/seuusuario"
                    />
                  </Field>
                  <Field>
                    <FieldLabel>LinkedIn</FieldLabel>
                    <Input
                      value={profile.linkedin}
                      onChange={(e) => updateProfile("linkedin", e.target.value)}
                      placeholder="linkedin.com/in/seuusuario"
                    />
                  </Field>
                </FieldGroup>
              </CardContent>
            </>
          )}

          {currentStep === "admin" && (
            <>
              <CardHeader>
                <CardTitle>Configurar Acesso Admin</CardTitle>
                <CardDescription>
                  Defina as credenciais para acessar o painel de administração.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field>
                    <FieldLabel>Usuário Admin</FieldLabel>
                    <Input
                      value={adminUsername}
                      onChange={(e) => setAdminUsername(e.target.value)}
                      placeholder="admin"
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Senha</FieldLabel>
                    <Input
                      type="password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="Mínimo 6 caracteres"
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Confirmar Senha</FieldLabel>
                    <Input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Digite a senha novamente"
                    />
                  </Field>
                </FieldGroup>
                {error && (
                  <p className="text-destructive text-sm mt-4">{error}</p>
                )}
              </CardContent>
            </>
          )}

          {currentStep === "complete" && (
            <>
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-500" />
                </div>
                <CardTitle className="text-2xl">Instalação Concluída!</CardTitle>
                <CardDescription className="text-base">
                  Seu portfólio está pronto. Agora você pode acessar o painel de administração para adicionar suas personas, certificados e projetos.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <Button onClick={() => router.push("/login")} size="lg">
                  Acessar Painel Admin
                </Button>
                <Button variant="outline" onClick={() => router.push("/")}>
                  Ver Portfólio
                </Button>
              </CardContent>
            </>
          )}

          {/* Navigation buttons */}
          {currentStep !== "welcome" && currentStep !== "complete" && (
            <div className="flex justify-between px-6 pb-6">
              <Button variant="outline" onClick={handleBack}>
                <ChevronLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
              <Button onClick={handleNext}>
                {currentStep === "admin" ? "Finalizar" : "Próximo"}
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
