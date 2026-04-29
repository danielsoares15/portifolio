"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { validateLogin, isInstalled } from "./storage"

interface AuthContextType {
  isAuthenticated: boolean
  isLoading: boolean
  login: (username: string, password: string) => boolean
  logout: () => void
  checkInstalled: () => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const AUTH_KEY = "portfolio_auth"

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Verificar se há sessão ativa
    const session = sessionStorage.getItem(AUTH_KEY)
    if (session === "authenticated") {
      setIsAuthenticated(true)
    }
    setIsLoading(false)
  }, [])

  const login = (username: string, password: string): boolean => {
    const isValid = validateLogin(username, password)
    if (isValid) {
      setIsAuthenticated(true)
      sessionStorage.setItem(AUTH_KEY, "authenticated")
      return true
    }
    return false
  }

  const logout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem(AUTH_KEY)
  }

  const checkInstalled = (): boolean => {
    return isInstalled()
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, login, logout, checkInstalled }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
