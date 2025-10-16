"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, TrendingUp, AlertCircle, CheckCircle } from "lucide-react"

export function HRReportsPage() {
  const complianceMetrics = [
    { metric: "Attendance Compliance", value: "98%", status: "excellent", trend: "+2%" },
    { metric: "Leave Policy Adherence", value: "95%", status: "good", trend: "+1%" },
    { metric: "Overtime Hours", value: "142h", status: "warning", trend: "+15h" },
    { metric: "Late Arrivals", value: "12", status: "good", trend: "-3" },
  ]

  const reports = [
    {
      id: 1,
      name: "Monthly Payroll Report",
      description: "Attendance data for payroll processing - December 2024",
      date: "2024-12-15",
      status: "Ready",
      type: "Payroll",
    },
    {
      id: 2,
      name: "Quarterly Compliance Report",
      description: "Q4 2024 compliance and policy adherence report",
      date: "2024-12-10",
      status: "Ready",
      type: "Compliance",
    },
    {
      id: 3,
      name: "Annual Leave Summary",
      description: "Year-end leave balance and utilization report",
      date: "2024-12-08",
      status: "Ready",
      type: "Leave",
    },
    {
      id: 4,
      name: "Department Attendance Analysis",
      description: "Cross-department attendance comparison - November 2024",
      date: "2024-12-01",
      status: "Ready",
      type: "Analytics",
    },
  ]

  const departmentStats = [
    { department: "IT Department", employees: 15, attendance: 96, avgHours: 8.5 },
    { department: "HR Department", employees: 8, attendance: 98, avgHours: 8.4 },
    { department: "Operations", employees: 12, attendance: 94, avgHours: 8.6 },
    { department: "Finance", employees: 10, attendance: 97, avgHours: 8.3 },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Compliance Reports</h1>
        <p className="text-muted-foreground">Generate payroll and compliance reports across the organization</p>
      </div>

      {/* Compliance Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {complianceMetrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="pt-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">{metric.metric}</p>
                  {metric.status === "excellent" ? (
                    <CheckCircle className="h-4 w-4 text-success" />
                  ) : metric.status === "warning" ? (
                    <AlertCircle className="h-4 w-4 text-warning" />
                  ) : (
                    <TrendingUp className="h-4 w-4 text-info" />
                  )}
                </div>
                <p className="text-2xl font-bold">{metric.value}</p>
                <Badge
                  variant={
                    metric.status === "excellent" ? "default" : metric.status === "warning" ? "secondary" : "outline"
                  }
                  className="text-xs"
                >
                  {metric.trend} vs last month
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Available Reports */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Available Reports</CardTitle>
              <CardDescription>Download ready-to-use compliance and payroll reports</CardDescription>
            </div>
            <Button variant="outline" className="gap-2 bg-transparent">
              <FileText className="h-4 w-4" />
              Generate New
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {reports.map((report) => (
              <div
                key={report.id}
                className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold">{report.name}</p>
                    <Badge variant="outline">{report.type}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{report.description}</p>
                  <p className="text-xs text-muted-foreground">Generated on {report.date}</p>
                </div>
                <Button size="sm" className="gap-2 ml-4">
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Department Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Department Overview</CardTitle>
          <CardDescription>Cross-department attendance and performance metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold">Department</th>
                  <th className="text-center py-3 px-4 font-semibold">Employees</th>
                  <th className="text-center py-3 px-4 font-semibold">Attendance Rate</th>
                  <th className="text-center py-3 px-4 font-semibold">Avg Hours/Day</th>
                  <th className="text-center py-3 px-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {departmentStats.map((dept, index) => (
                  <tr key={index} className="border-b hover:bg-accent/50 transition-colors">
                    <td className="py-3 px-4 font-medium">{dept.department}</td>
                    <td className="text-center py-3 px-4">{dept.employees}</td>
                    <td className="text-center py-3 px-4">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${dept.attendance}%` }} />
                        </div>
                        <span className="text-sm font-semibold">{dept.attendance}%</span>
                      </div>
                    </td>
                    <td className="text-center py-3 px-4">{dept.avgHours}h</td>
                    <td className="text-center py-3 px-4">
                      <Badge variant={dept.attendance >= 96 ? "default" : "secondary"}>
                        {dept.attendance >= 96 ? "Excellent" : "Good"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
