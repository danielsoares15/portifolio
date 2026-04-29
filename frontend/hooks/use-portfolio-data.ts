"use client"

import { useState, useEffect } from "react"
import { getConfig, isInstalled } from "@/lib/storage"
import { type PersonaData, type ProfileData, DEFAULT_PROFILE, DEFAULT_PERSONAS } from "@/lib/storage-types"
import { personas as staticPersonas, profileInfo as staticProfile } from "@/lib/personas"

interface PortfolioData {
  profile: ProfileData
  personas: PersonaData[]
  isConfigured: boolean
  isLoading: boolean
}

export function usePortfolioData(): PortfolioData {
  const [data, setData] = useState<PortfolioData>({
    profile: DEFAULT_PROFILE,
    personas: DEFAULT_PERSONAS,
    isConfigured: false,
    isLoading: true,
  })

  useEffect(() => {
    const loadData = () => {
      if (isInstalled()) {
        const config = getConfig()
        if (config) {
          setData({
            profile: config.profile,
            personas: config.personas,
            isConfigured: true,
            isLoading: false,
          })
          return
        }
      }
      
      // Fallback para dados estáticos se não estiver configurado
      setData({
        profile: staticProfile,
        personas: staticPersonas.map((p) => ({
          ...p,
          certificates: p.certificates.map((c, i) => ({ ...c, id: `cert-${i}` })),
          projects: p.projects.map((proj, i) => ({ ...proj, id: `proj-${i}` })),
        })),
        isConfigured: false,
        isLoading: false,
      })
    }

    loadData()
    
    // Listener para mudanças no storage
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "portfolio_config") {
        loadData()
      }
    }
    
    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  return data
}
