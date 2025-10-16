import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Crown, Globe, Shield, Database, FileText, Settings, TrendingUp, MapPin } from "lucide-react"

export function SuperAdminPortal() {
  const regions = [
    { name: "Hong Kong Central", organizations: 12, users: 1456, status: "Active" },
    { name: "Kowloon District", organizations: 8, users: 892, status: "Active" },
    { name: "New Territories", organizations: 6, users: 634, status: "Active" },
    { name: "Outlying Islands", organizations: 3, users: 287, status: "Active" },
  ]

  const systemMetrics = [
    { label: "Total Organizations", value: "29", icon: Globe },
    { label: "Total Users", value: "3,269", icon: Shield },
    { label: "Active Regions", value: "4", icon: MapPin },
    { label: "System Health", value: "100%", icon: TrendingUp },
  ]

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6 flex items-center gap-3">
        <Crown className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold text-foreground">Super Administrator Portal</h1>
          <p className="text-muted-foreground">Regional system configuration and policy management</p>
        </div>
      </div>

      {/* System Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {systemMetrics.map((metric) => (
          <Card key={metric.label}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <p className="text-3xl font-bold">{metric.value}</p>
                </div>
                <metric.icon className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Regional Configuration */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Regional System Configuration
              </CardTitle>
              <CardDescription>Full access to regional policies and system management</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start gap-3 h-auto py-4 bg-transparent">
                <Settings className="h-5 w-5" />
                <div className="text-left flex-1">
                  <p className="font-semibold">Regional Policy Management</p>
                  <p className="text-xs text-muted-foreground">Configure policies across all regions</p>
                </div>
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3 h-auto py-4 bg-transparent">
                <Shield className="h-5 w-5" />
                <div className="text-left flex-1">
                  <p className="font-semibold">Global Security Settings</p>
                  <p className="text-xs text-muted-foreground">Manage security and compliance standards</p>
                </div>
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3 h-auto py-4 bg-transparent">
                <Database className="h-5 w-5" />
                <div className="text-left flex-1">
                  <p className="font-semibold">Master Data Management</p>
                  <p className="text-xs text-muted-foreground">Central data governance and control</p>
                </div>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Regional Overview
              </CardTitle>
              <CardDescription>Monitor all regional systems</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {regions.map((region) => (
                  <div key={region.name} className="flex items-center justify-between p-4 rounded-lg border bg-card">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold">{region.name}</p>
                        <Badge variant="secondary">{region.status}</Badge>
                      </div>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <span>{region.organizations} orgs</span>
                        <span>{region.users} users</span>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Manage
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Reporting & Analytics */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Regional Reporting
              </CardTitle>
              <CardDescription>Organization-wide analytics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <FileText className="h-4 w-4" />
                Regional Summary Report
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <TrendingUp className="h-4 w-4" />
                Performance Analytics
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <Shield className="h-4 w-4" />
                Compliance Dashboard
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <Database className="h-4 w-4" />
                Data Export (All Regions)
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">System Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">API Status</span>
                <Badge className="bg-success">Operational</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Database</span>
                <Badge className="bg-success">Healthy</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Backup Status</span>
                <Badge className="bg-success">Current</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Last Sync</span>
                <span className="text-sm font-medium">2 min ago</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
