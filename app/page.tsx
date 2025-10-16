"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { LoginPage } from "@/components/login-page"
import { SidebarNav } from "@/components/sidebar-nav"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"
import { Badge } from "@/components/ui/badge"

import { EmployeeDashboardPage } from "@/components/pages/employee/dashboard-page"
import { EmployeeStatusPage } from "@/components/pages/employee/status-page"
import { EmployeeLeavePage } from "@/components/pages/employee/leave-page"
import { EmployeeHistoryPage } from "@/components/pages/employee/history-page"
import { ManagerTeamOverviewPage } from "@/components/pages/manager/team-overview-page"
import { ManagerApprovalsPage } from "@/components/pages/manager/approvals-page"
import { ManagerNotificationsPage } from "@/components/pages/manager/notifications-page"
import { ManagerReportsPage } from "@/components/pages/manager/reports-page"
import { HRManagerPortal } from "@/components/dashboards/hr-manager-portal"
import { HRProfilesPage } from "@/components/pages/hr/profiles-page"
import { HRAttendancePage } from "@/components/pages/hr/attendance-page"
import { HRReportsPage } from "@/components/pages/hr/reports-page"
import { SystemAdminPortal } from "@/components/dashboards/system-admin-portal"
import { SysAdminConfigPage } from "@/components/pages/sysadmin/config-page"
import { SysAdminReportsPage } from "@/components/pages/sysadmin/reports-page"
import { SuperAdminPortal } from "@/components/dashboards/super-admin-portal"
import { SuperAdminSettingsPage } from "@/components/pages/superadmin/settings-page"
import { SuperAdminReportsPage } from "@/components/pages/superadmin/reports-page"
import { SuperAdminAuditPage } from "@/components/pages/superadmin/audit-page"

export type UserRole = "employee" | "team-lead" | "hr-manager" | "system-admin" | "super-admin"

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth()
  const [currentPath, setCurrentPath] = useState("/employee/dashboard")

  if (!isAuthenticated || !user) {
    return <LoginPage />
  }

  if (currentPath === "/employee/dashboard" && user.role !== "employee") {
    if (user.role === "team-lead") setCurrentPath("/manager/overview")
    else if (user.role === "hr-manager") setCurrentPath("/hr/approvals")
    else if (user.role === "system-admin") setCurrentPath("/sysadmin/users")
    else if (user.role === "super-admin") setCurrentPath("/superadmin/policies")
  }

  const renderPage = () => {
    // Employee routes
    if (currentPath === "/employee/dashboard") return <EmployeeDashboardPage />
    if (currentPath === "/employee/status") return <EmployeeStatusPage />
    if (currentPath === "/employee/leave") return <EmployeeLeavePage />
    if (currentPath === "/employee/history") return <EmployeeHistoryPage />

    // Manager routes
    if (currentPath === "/manager/overview") return <ManagerTeamOverviewPage />
    if (currentPath === "/manager/approvals") return <ManagerApprovalsPage />
    if (currentPath === "/manager/notifications") return <ManagerNotificationsPage />
    if (currentPath === "/manager/reports") return <ManagerReportsPage />

    // HR routes
    if (currentPath === "/hr/approvals") return <HRManagerPortal />
    if (currentPath === "/hr/profiles") return <HRProfilesPage />
    if (currentPath === "/hr/attendance") return <HRAttendancePage />
    if (currentPath === "/hr/reports") return <HRReportsPage />

    // System Admin routes
    if (currentPath === "/sysadmin/users") return <SystemAdminPortal />
    if (currentPath === "/sysadmin/config") return <SysAdminConfigPage />
    if (currentPath === "/sysadmin/reports") return <SysAdminReportsPage />

    // Super Admin routes
    if (currentPath === "/superadmin/policies") return <SuperAdminPortal />
    if (currentPath === "/superadmin/settings") return <SuperAdminSettingsPage />
    if (currentPath === "/superadmin/reports") return <SuperAdminReportsPage />
    if (currentPath === "/superadmin/audit") return <SuperAdminAuditPage />

    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">Page Not Found</h1>
      </div>
    )
  }

  const getHeaderTitle = () => {
    if (user.role === "hr-manager") return "HR Management"
    if (user.role === "system-admin") return "System Administration"
    if (user.role === "super-admin") return "Super Administration"
    return "Attendance Management System"
  }

  const getRoleBadgeVariant = () => {
    if (user.role === "super-admin") return "default"
    if (user.role === "system-admin") return "secondary"
    if (user.role === "hr-manager") return "outline"
    return "secondary"
  }

  return (
    <div className="min-h-screen bg-background flex">
      <SidebarNav role={user.role} currentPath={currentPath} onNavigate={setCurrentPath} />

      <div className="flex-1 flex flex-col min-w-0">
        <div className="border-b bg-gradient-to-r from-card via-card to-primary/5 sticky top-0 z-30 shadow-sm backdrop-blur-sm bg-card/95">
          <div className="px-4 lg:px-6 py-4 flex items-center justify-between">
            <div className="ml-12 lg:ml-0">
              <h1 className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                {getHeaderTitle()}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-sm text-muted-foreground">{user.name}</p>
                <Badge variant={getRoleBadgeVariant()} className="text-xs capitalize shadow-sm">
                  {user.role.replace(/-/g, " ")}
                </Badge>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              className="hover:bg-destructive hover:text-destructive-foreground transition-all duration-200 shadow-sm hover:shadow-md bg-transparent"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        <main className="flex-1 p-4 lg:p-6 overflow-auto bg-gradient-to-br from-background via-background to-muted/20">
          {renderPage()}
        </main>
      </div>
    </div>
  )
}
