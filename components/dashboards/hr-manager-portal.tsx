import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shield, Users, FileText, Calendar, TrendingUp, Database, CheckCircle } from "lucide-react"

export function HRManagerPortal() {
  const departments = [
    { name: "Engineering", pending: 5, employees: 45 },
    { name: "Marketing", pending: 3, employees: 22 },
    { name: "Sales", pending: 7, employees: 38 },
    { name: "Operations", pending: 2, employees: 31 },
  ]

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">HR Manager Portal</h1>
        <p className="text-muted-foreground">Organization-wide attendance and compliance management</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Employees</p>
                <p className="text-3xl font-bold">136</p>
              </div>
              <Users className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Approvals</p>
                <p className="text-3xl font-bold text-warning">17</p>
              </div>
              <Calendar className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">On Leave Today</p>
                <p className="text-3xl font-bold">8</p>
              </div>
              <CheckCircle className="h-8 w-8 text-info" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Compliance Rate</p>
                <p className="text-3xl font-bold text-success">98%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Leave Applications */}
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Pending Leave Applications
            </CardTitle>
            <CardDescription>Cross-departmental leave requests requiring approval</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {departments.map((dept) => (
                <div key={dept.name} className="flex items-center justify-between p-4 rounded-lg border bg-card">
                  <div>
                    <p className="font-semibold">{dept.name}</p>
                    <p className="text-sm text-muted-foreground">{dept.employees} employees</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary">{dept.pending} pending</Badge>
                    <Button size="sm">Review</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Access Controls */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Data Access & Management
            </CardTitle>
            <CardDescription>Organization-wide employee data and profiles</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start gap-3 h-auto py-4 bg-transparent">
              <Users className="h-5 w-5" />
              <div className="text-left">
                <p className="font-semibold">Access Employee Profiles</p>
                <p className="text-xs text-muted-foreground">View and manage all employee data</p>
              </div>
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3 h-auto py-4 bg-transparent">
              <FileText className="h-5 w-5" />
              <div className="text-left">
                <p className="font-semibold">Attendance Data (Organization-Wide)</p>
                <p className="text-xs text-muted-foreground">Access complete attendance records</p>
              </div>
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3 h-auto py-4 bg-transparent">
              <Calendar className="h-5 w-5" />
              <div className="text-left">
                <p className="font-semibold">Leave Management System</p>
                <p className="text-xs text-muted-foreground">Manage leave policies and balances</p>
              </div>
            </Button>
          </CardContent>
        </Card>

        {/* Reporting & Compliance */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Compliance & Reporting
            </CardTitle>
            <CardDescription>Generate payroll and compliance reports</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Button variant="outline" className="h-24 flex-col gap-2 bg-transparent">
                <FileText className="h-6 w-6" />
                <span className="font-semibold">Payroll Report</span>
                <span className="text-xs text-muted-foreground">Monthly summary</span>
              </Button>
              <Button variant="outline" className="h-24 flex-col gap-2 bg-transparent">
                <TrendingUp className="h-6 w-6" />
                <span className="font-semibold">Compliance Report</span>
                <span className="text-xs text-muted-foreground">Regulatory data</span>
              </Button>
              <Button variant="outline" className="h-24 flex-col gap-2 bg-transparent">
                <Calendar className="h-6 w-6" />
                <span className="font-semibold">Leave Analytics</span>
                <span className="text-xs text-muted-foreground">Usage patterns</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
