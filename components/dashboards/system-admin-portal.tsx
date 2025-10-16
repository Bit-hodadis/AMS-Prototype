import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Settings, Users, Shield, Database, FileText, Activity, Lock, Sliders } from "lucide-react"

export function SystemAdminPortal() {
  const systemStats = [
    { label: "Total Users", value: "142", icon: Users },
    { label: "Active Sessions", value: "89", icon: Activity },
    { label: "System Uptime", value: "99.9%", icon: Shield },
    { label: "Data Records", value: "45.2K", icon: Database },
  ]

  const recentActivities = [
    { action: "User role updated", user: "admin@itb.gov", time: "5 min ago" },
    { action: "Policy configuration changed", user: "sysadmin@itb.gov", time: "23 min ago" },
    { action: "New department created", user: "admin@itb.gov", time: "1 hour ago" },
    { action: "Bulk user import completed", user: "sysadmin@itb.gov", time: "2 hours ago" },
  ]

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">System Administrator Portal</h1>
        <p className="text-muted-foreground">Complete system configuration and user management</p>
      </div>

      {/* System Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {systemStats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Primary Access Controls */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                User & Role Management
              </CardTitle>
              <CardDescription>Manage all user accounts and role assignments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start gap-3 h-auto py-4 bg-transparent">
                <Users className="h-5 w-5" />
                <div className="text-left flex-1">
                  <p className="font-semibold">Manage All User Accounts</p>
                  <p className="text-xs text-muted-foreground">Create, edit, and deactivate user accounts</p>
                </div>
                <Badge>142 users</Badge>
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3 h-auto py-4 bg-transparent">
                <Shield className="h-5 w-5" />
                <div className="text-left flex-1">
                  <p className="font-semibold">Role & Permission Management</p>
                  <p className="text-xs text-muted-foreground">Configure RBAC and access controls</p>
                </div>
                <Badge>5 roles</Badge>
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3 h-auto py-4 bg-transparent">
                <Lock className="h-5 w-5" />
                <div className="text-left flex-1">
                  <p className="font-semibold">Security Settings</p>
                  <p className="text-xs text-muted-foreground">Password policies and authentication</p>
                </div>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                System Configuration
              </CardTitle>
              <CardDescription>Configure attendance policies and system settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                  <Sliders className="h-5 w-5" />
                  <span className="font-semibold text-sm">Attendance Policies</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                  <Settings className="h-5 w-5" />
                  <span className="font-semibold text-sm">System Settings</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                  <Database className="h-5 w-5" />
                  <span className="font-semibold text-sm">Department Setup</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                  <Activity className="h-5 w-5" />
                  <span className="font-semibold text-sm">Integration Config</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Reporting & Activity */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Reporting
              </CardTitle>
              <CardDescription>Organization-wide reports</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <FileText className="h-4 w-4" />
                Generate System Report
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <Activity className="h-4 w-4" />
                User Activity Logs
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <Database className="h-4 w-4" />
                Data Export
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Activities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="pb-3 border-b last:border-0 last:pb-0">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.user}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
