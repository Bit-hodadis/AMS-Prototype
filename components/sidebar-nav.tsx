"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  Menu,
  X,
  CheckSquare,
  Bell,
  UserCheck,
  Shield,
  Globe,
  FileBarChart,
  Calendar,
  History,
  UserCircle,
  ChevronLeft,
  ChevronRight,
  Building2,
} from "lucide-react"
import type { UserRole } from "@/lib/auth-context"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface NavItem {
  label: string
  path: string
  icon: React.ReactNode
}

interface SidebarNavProps {
  role: UserRole
  currentPath: string
  onNavigate: (path: string) => void
}

const roleNavigation: Record<UserRole, NavItem[]> = {
  employee: [
    { label: "Dashboard", path: "/employee/dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: "My Status", path: "/employee/status", icon: <UserCircle className="h-4 w-4" /> },
    { label: "Leave Management", path: "/employee/leave", icon: <Calendar className="h-4 w-4" /> },
    { label: "History", path: "/employee/history", icon: <History className="h-4 w-4" /> },
  ],
  "team-lead": [
    { label: "Team Overview", path: "/manager/overview", icon: <Users className="h-4 w-4" /> },
    { label: "Approvals", path: "/manager/approvals", icon: <CheckSquare className="h-4 w-4" /> },
    { label: "Notifications", path: "/manager/notifications", icon: <Bell className="h-4 w-4" /> },
    { label: "Team Reports", path: "/manager/reports", icon: <FileText className="h-4 w-4" /> },
  ],
  "hr-manager": [
    { label: "Leave Approvals", path: "/hr/approvals", icon: <CheckSquare className="h-4 w-4" /> },
    { label: "Employee Profiles", path: "/hr/profiles", icon: <UserCheck className="h-4 w-4" /> },
    { label: "Attendance Data", path: "/hr/attendance", icon: <Building2 className="h-4 w-4" /> },
    { label: "Compliance Reports", path: "/hr/reports", icon: <FileBarChart className="h-4 w-4" /> },
  ],
  "system-admin": [
    { label: "User Management", path: "/sysadmin/users", icon: <Users className="h-4 w-4" /> },
    { label: "System Configuration", path: "/sysadmin/config", icon: <Settings className="h-4 w-4" /> },
    { label: "Org Reports", path: "/sysadmin/reports", icon: <FileText className="h-4 w-4" /> },
  ],
  "super-admin": [
    { label: "Regional Policies", path: "/superadmin/policies", icon: <Shield className="h-4 w-4" /> },
    { label: "System Settings", path: "/superadmin/settings", icon: <Settings className="h-4 w-4" /> },
    { label: "Regional Reports", path: "/superadmin/reports", icon: <Globe className="h-4 w-4" /> },
    { label: "System Audit", path: "/superadmin/audit", icon: <FileBarChart className="h-4 w-4" /> },
  ],
}

export function SidebarNav({ role, currentPath, onNavigate }: SidebarNavProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const navItems = roleNavigation[role] || []

  const NavContent = () => (
    <nav className="space-y-1">
      {navItems.map((item) => {
        const isActive = currentPath === item.path

        if (isCollapsed) {
          return (
            <TooltipProvider key={item.path}>
              <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    size="icon"
                    className={cn(
                      "w-full h-10",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "hover:bg-accent hover:shadow-sm transition-all duration-200",
                    )}
                    onClick={() => {
                      onNavigate(item.path)
                      setIsMobileMenuOpen(false)
                    }}
                  >
                    {item.icon}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right" className="font-medium">
                  {item.label}
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )
        }

        return (
          <Button
            key={item.path}
            variant={isActive ? "default" : "ghost"}
            className={cn(
              "w-full justify-start gap-3 font-normal transition-all duration-200",
              isActive
                ? "bg-primary text-primary-foreground shadow-md"
                : "hover:bg-accent hover:shadow-sm hover:translate-x-1",
            )}
            onClick={() => {
              onNavigate(item.path)
              setIsMobileMenuOpen(false)
            }}
          >
            {item.icon}
            {item.label}
          </Button>
        )
      })}
    </nav>
  )

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden fixed top-4 left-4 z-50 shadow-lg bg-card"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 h-full bg-gradient-to-b from-card to-card/95 border-r shadow-xl z-40 transition-all duration-300 ease-in-out",
          "lg:translate-x-0",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full",
          isCollapsed ? "lg:w-20" : "lg:w-64",
          isMobileMenuOpen ? "w-64" : "w-0",
        )}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b bg-gradient-to-r from-primary/10 to-primary/5 relative">
            {!isCollapsed && (
              <>
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
                    <LayoutDashboard className="h-4 w-4 text-primary" />
                  </div>
                  <h2 className="font-semibold text-lg">AMS</h2>
                </div>
                <p className="text-sm text-muted-foreground capitalize ml-10">{role.replace(/-/g, " ")}</p>
              </>
            )}
            {isCollapsed && (
              <div className="flex justify-center">
                <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
                  <LayoutDashboard className="h-4 w-4 text-primary" />
                </div>
              </div>
            )}
            <div className="hidden lg:block absolute top-4 right-4">
              <TooltipProvider>
                <Tooltip delayDuration={0}>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 hover:bg-primary/10"
                      onClick={() => setIsCollapsed(!isCollapsed)}
                    >
                      {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="right">{isCollapsed ? "Expand sidebar" : "Collapse sidebar"}</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <NavContent />
          </div>
        </div>
      </aside>

      <div className={cn("hidden lg:block flex-shrink-0 transition-all duration-300", isCollapsed ? "w-20" : "w-64")} />
    </>
  )
}
