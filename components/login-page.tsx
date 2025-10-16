"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/lib/auth-context"
import { Building2 } from "lucide-react"

export function LoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [selectedRole, setSelectedRole] = useState("employee")
  const [error, setError] = useState("")
  const { login } = useAuth()

  const roleCredentials = {
    employee: { username: "employee", password: "emp123" },
    "team-lead": { username: "manager", password: "mgr123" },
    "hr-manager": { username: "hr", password: "hr123" },
    "system-admin": { username: "sysadmin", password: "sys123" },
    "super-admin": { username: "superadmin", password: "super123" },
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    const success = login(username, password)
    if (!success) {
      setError("Invalid username or password")
    }
  }

  const handleRoleChange = (role: string) => {
    setSelectedRole(role)
    const credentials = roleCredentials[role as keyof typeof roleCredentials]
    if (credentials) {
      setUsername(credentials.username)
      setPassword(credentials.password)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl border-0 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600" />

        <CardHeader className="text-center space-y-4 pt-8">
          <div className="flex justify-center">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30 ring-4 ring-blue-100">
              <Building2 className="h-8 w-8 text-white" />
            </div>
          </div>
          <div>
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Attendance Management System
            </CardTitle>
            <CardDescription className="text-amber-700 mt-2 font-medium">
              Prototype Demo - Sign in to continue
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-sm font-semibold">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="h-11 transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-semibold">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="role" className="text-sm font-semibold">
                Role (for demo purposes)
              </Label>
              <Select value={selectedRole} onValueChange={handleRoleChange}>
                <SelectTrigger id="role" className="h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="employee">Employee</SelectItem>
                  <SelectItem value="team-lead">Dept Manager</SelectItem>
                  <SelectItem value="hr-manager">HR Manager</SelectItem>
                  <SelectItem value="system-admin">System Admin</SelectItem>
                  <SelectItem value="super-admin">Super Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {error && (
              <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200 animate-in fade-in slide-in-from-top-1 duration-300">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full h-11 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-600/30 transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/40 font-semibold"
            >
              Sign In
            </Button>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="text-sm font-semibold mb-3 text-slate-700">Demo Credentials:</div>
              <div className="space-y-2 text-sm bg-gradient-to-br from-slate-50 to-blue-50 p-4 rounded-lg border border-slate-200">
                <div className="text-slate-700 flex justify-between items-center hover:bg-white/50 p-1.5 rounded transition-colors">
                  <span className="font-medium">Super Admin:</span>
                  <span className="text-amber-700 font-mono text-xs">superadmin / super123</span>
                </div>
                <div className="text-slate-700 flex justify-between items-center hover:bg-white/50 p-1.5 rounded transition-colors">
                  <span className="font-medium">System Admin:</span>
                  <span className="text-amber-700 font-mono text-xs">sysadmin / sys123</span>
                </div>
                <div className="text-slate-700 flex justify-between items-center hover:bg-white/50 p-1.5 rounded transition-colors">
                  <span className="font-medium">HR Manager:</span>
                  <span className="text-amber-700 font-mono text-xs">hr / hr123</span>
                </div>
                <div className="text-slate-700 flex justify-between items-center hover:bg-white/50 p-1.5 rounded transition-colors">
                  <span className="font-medium">Dept Manager:</span>
                  <span className="text-amber-700 font-mono text-xs">manager / mgr123</span>
                </div>
                <div className="text-slate-700 flex justify-between items-center hover:bg-white/50 p-1.5 rounded transition-colors">
                  <span className="font-medium">Employee:</span>
                  <span className="text-amber-700 font-mono text-xs">employee / emp123</span>
                </div>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
