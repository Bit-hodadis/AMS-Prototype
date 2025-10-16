"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import type { UserRole } from "@/app/page"
import { Users, UserCog, Shield, Settings, Crown } from "lucide-react"

interface RoleSwitcherProps {
  currentRole: UserRole
  onRoleChange: (role: UserRole) => void
}

export function RoleSwitcher({ currentRole, onRoleChange }: RoleSwitcherProps) {
  const roles: { value: UserRole; label: string; icon: React.ReactNode }[] = [
    { value: "employee", label: "Employee", icon: <Users className="h-4 w-4" /> },
    { value: "team-lead", label: "Team Lead", icon: <UserCog className="h-4 w-4" /> },
    { value: "hr-manager", label: "HR Manager", icon: <Shield className="h-4 w-4" /> },
    { value: "system-admin", label: "System Admin", icon: <Settings className="h-4 w-4" /> },
    { value: "super-admin", label: "Super Admin", icon: <Crown className="h-4 w-4" /> },
  ]

  return (
    <div className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
              AMS
            </div>
            <span className="font-semibold text-foreground">Attendance Management System</span>
          </div>
          <div className="flex gap-2">
            {roles.map((role) => (
              <Button
                key={role.value}
                variant={currentRole === role.value ? "default" : "ghost"}
                size="sm"
                onClick={() => onRoleChange(role.value)}
                className="gap-2"
              >
                {role.icon}
                <span className="hidden sm:inline">{role.label}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
