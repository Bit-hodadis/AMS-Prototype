"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, AlertCircle, Clock, Calendar, UserX } from "lucide-react"

export function ManagerNotificationsPage() {
  const notifications = [
    {
      id: 1,
      type: "late",
      employee: "Michael Wong",
      message: "Clocked in late at 9:45 AM",
      time: "15 minutes ago",
      severity: "warning",
      icon: Clock,
    },
    {
      id: 2,
      type: "absence",
      employee: "Sarah Chen",
      message: "Unplanned absence - No clock-in recorded",
      time: "2 hours ago",
      severity: "high",
      icon: UserX,
    },
    {
      id: 3,
      type: "leave",
      employee: "Emily Tan",
      message: "New leave request submitted for review",
      time: "3 hours ago",
      severity: "info",
      icon: Calendar,
    },
    {
      id: 4,
      type: "late",
      employee: "David Lee",
      message: "Clocked in late at 9:30 AM",
      time: "Yesterday",
      severity: "warning",
      icon: Clock,
    },
    {
      id: 5,
      type: "system",
      employee: "System",
      message: "Weekly team attendance report is ready",
      time: "Yesterday",
      severity: "info",
      icon: Bell,
    },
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

  const getSeverityBg = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-destructive/10"
      case "warning":
        return "bg-warning/10"
      case "info":
        return "bg-info/10"
      default:
        return "bg-muted"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Notifications</h1>
        <p className="text-muted-foreground">Team absence, late arrival alerts, and important updates</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Unread</p>
                <p className="text-3xl font-bold">5</p>
                <p className="text-xs text-muted-foreground">notifications</p>
              </div>
              <Bell className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">High Priority</p>
                <p className="text-3xl font-bold">1</p>
                <p className="text-xs text-muted-foreground">requires attention</p>
              </div>
              <AlertCircle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Today</p>
                <p className="text-3xl font-bold">3</p>
                <p className="text-xs text-muted-foreground">new alerts</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notifications List */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Notifications</CardTitle>
          <CardDescription>Latest alerts and updates from your team</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {notifications.map((notification) => {
              const Icon = notification.icon
              return (
                <div
                  key={notification.id}
                  className={`flex items-start gap-4 p-4 rounded-lg border ${getSeverityBg(notification.severity)} hover:bg-accent/50 transition-colors`}
                >
                  <div
                    className={`p-2 rounded-full ${notification.severity === "high" ? "bg-destructive/20" : notification.severity === "warning" ? "bg-warning/20" : "bg-info/20"}`}
                  >
                    <Icon
                      className={`h-5 w-5 ${notification.severity === "high" ? "text-destructive" : notification.severity === "warning" ? "text-warning" : "text-info"}`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="font-semibold">{notification.employee}</p>
                      <Badge variant={getSeverityColor(notification.severity)} className="shrink-0">
                        {notification.severity}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{notification.message}</p>
                    <p className="text-xs text-muted-foreground">{notification.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
