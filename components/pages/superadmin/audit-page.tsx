"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Shield, AlertTriangle, CheckCircle, Clock, User } from "lucide-react"

export function SuperAdminAuditPage() {
  const securityEvents = [
    {
      id: 1,
      type: "login",
      user: "admin@itb.gov.hk",
      action: "Successful login from new device",
      timestamp: "2024-12-16 14:32:15",
      severity: "info",
      location: "Hong Kong",
    },
    {
      id: 2,
      type: "config",
      user: "sysadmin@itb.gov.hk",
      action: "Modified work hours policy",
      timestamp: "2024-12-16 11:20:45",
      severity: "warning",
      location: "Hong Kong",
    },
    {
      id: 3,
      type: "access",
      user: "hr@itb.gov.hk",
      action: "Accessed employee records (bulk export)",
      timestamp: "2024-12-16 09:15:30",
      severity: "info",
      location: "Hong Kong",
    },
    {
      id: 4,
      type: "failed",
      user: "unknown@external.com",
      action: "Failed login attempt (5 times)",
      timestamp: "2024-12-15 23:45:12",
      severity: "high",
      location: "Unknown",
    },
    {
      id: 5,
      type: "permission",
      user: "superadmin@gov.hk",
      action: "Granted system admin access to new user",
      timestamp: "2024-12-15 16:30:00",
      severity: "warning",
      location: "Hong Kong",
    },
  ]

  const systemHealth = [
    { metric: "System Uptime", value: "99.98%", status: "excellent", icon: CheckCircle },
    { metric: "Security Score", value: "A+", status: "excellent", icon: Shield },
    { metric: "Failed Logins", value: "12", status: "warning", icon: AlertTriangle },
    { metric: "Active Sessions", value: "156", status: "good", icon: User },
  ]

  const accessLogs = [
    { user: "System Admin", actions: 45, lastAccess: "2 hours ago", role: "system-admin" },
    { user: "HR Manager", actions: 32, lastAccess: "4 hours ago", role: "hr-manager" },
    { user: "Department Manager", actions: 28, lastAccess: "1 hour ago", role: "team-lead" },
    { user: "Super Admin", actions: 18, lastAccess: "30 minutes ago", role: "super-admin" },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive"
      case "warning":
        return "secondary"
      case "info":
        return "outline"
      default:
        return "outline"
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "high":
        return AlertTriangle
      case "warning":
        return Clock
      case "info":
        return CheckCircle
      default:
        return CheckCircle
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">System Audit</h1>
        <p className="text-muted-foreground">High-level security monitoring and access review</p>
      </div>

      {/* System Health */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {systemHealth.map((item, index) => {
          const Icon = item.icon
          return (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{item.metric}</p>
                    <p className="text-3xl font-bold">{item.value}</p>
                    <p className="text-xs text-muted-foreground capitalize">{item.status}</p>
                  </div>
                  <Icon
                    className={`h-8 w-8 ${item.status === "excellent" ? "text-success" : item.status === "warning" ? "text-warning" : "text-info"}`}
                  />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Security Events */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Security Events</CardTitle>
              <CardDescription>System-wide security and access logs</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              View All Logs
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {securityEvents.map((event) => {
              const Icon = getSeverityIcon(event.severity)
              return (
                <div
                  key={event.id}
                  className="flex items-start gap-4 p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                >
                  <div
                    className={`p-2 rounded-full ${event.severity === "high" ? "bg-destructive/20" : event.severity === "warning" ? "bg-warning/20" : "bg-info/20"}`}
                  >
                    <Icon
                      className={`h-5 w-5 ${event.severity === "high" ? "text-destructive" : event.severity === "warning" ? "text-warning" : "text-info"}`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <p className="font-semibold">{event.action}</p>
                        <p className="text-sm text-muted-foreground">
                          {event.user} • {event.location}
                        </p>
                      </div>
                      <Badge variant={getSeverityColor(event.severity)} className="shrink-0">
                        {event.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{event.timestamp}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Access Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Administrative Access Summary</CardTitle>
          <CardDescription>Recent activity from privileged users</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {accessLogs.map((log, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-full bg-primary/10">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">{log.user}</p>
                    <p className="text-sm text-muted-foreground">Last access: {log.lastAccess}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-2xl font-bold">{log.actions}</p>
                    <p className="text-xs text-muted-foreground">actions</p>
                  </div>
                  <Badge variant="outline" className="capitalize">
                    {log.role.replace(/-/g, " ")}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Compliance Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Compliance Status
          </CardTitle>
          <CardDescription>System compliance with security policies</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { policy: "Password Policy Compliance", status: 98, target: 95 },
              { policy: "Two-Factor Authentication", status: 87, target: 90 },
              { policy: "Session Timeout Enforcement", status: 100, target: 100 },
              { policy: "Access Log Retention", status: 100, target: 100 },
            ].map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{item.policy}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{item.status}%</span>
                    <Badge variant={item.status >= item.target ? "default" : "secondary"}>
                      {item.status >= item.target ? "Compliant" : "Action Needed"}
                    </Badge>
                  </div>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.status >= item.target ? "bg-success" : "bg-warning"}`}
                    style={{ width: `${item.status}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
