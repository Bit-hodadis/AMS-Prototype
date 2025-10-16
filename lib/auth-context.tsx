"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type UserRole = "employee" | "team-lead" | "hr-manager" | "system-admin" | "super-admin"

interface User {
  username: string
  name: string
  role: UserRole
  employeeId: string
}

interface AuthContextType {
  user: User | null
  login: (username: string, password: string) => boolean
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const DEMO_USERS: Record<string, User & { password: string }> = {
  employee: {
    username: "employee",
    password: "emp123",
    name: "John Doe",
    role: "employee",
    employeeId: "EMP001",
  },
  manager: {
    username: "manager",
    password: "mgr123",
    name: "Sarah Chen",
    role: "team-lead",
    employeeId: "TL001",
  },
  hr: {
    username: "hr",
    password: "hr123",
    name: "Michael Wong",
    role: "hr-manager",
    employeeId: "HR001",
  },
  sysadmin: {
    username: "sysadmin",
    password: "sys123",
    name: "David Lee",
    role: "system-admin",
    employeeId: "SA001",
  },
  superadmin: {
    username: "superadmin",
    password: "super123",
    name: "Emily Zhang",
    role: "super-admin",
    employeeId: "SPA001",
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  // Check for stored session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("ams_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const login = (username: string, password: string): boolean => {
    const demoUser = DEMO_USERS[username]

    if (demoUser && demoUser.password === password) {
      const { password: _, ...userWithoutPassword } = demoUser
      setUser(userWithoutPassword)
      localStorage.setItem("ams_user", JSON.stringify(userWithoutPassword))
      return true
    }

    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("ams_user")
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export { DEMO_USERS }
