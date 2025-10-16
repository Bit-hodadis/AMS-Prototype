"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Building, TrendingUp, Users, Clock } from "lucide-react"

export function SysAdminReportsPage() {
  const orgStats = [
    { department: "IT Department", employees: 15, attendance: 96, avgHours: 8.5, lateCount: 3 },
    { department: "HR Department", employees: 8, attendance: 98, avgHours: 8.4, lateCount: 1 },
    { department: "Operations", employees: 12, attendance: 94, avgHours: 8.6, lateCount: 5 },
    { department: "Finance", employees: 10, attendance: 97, avgHours: 8.3, lateCount: 2 },
    { department: "Marketing", employees: 7, attendance: 95, avgHours: 8.5, lateCount: 2 },
  ]

  const monthlyTrends = [
    { month: "July", totalHours: 4420, attendance: 95, employees: 52 },
    { month: "August", totalHours: 4380, attendance: 93, employees: 52 },
    { month: "September", totalHours: 4510, attendance: 96, employees: 52 },
    { month: "October", totalHours: 4450, attendance: 94, employees: 52 },
    { month: "November", totalHours: 4580, attendance: 97, employees: 52 },
    { month: "December", totalHours: 4490, attendance: 95, employees: 52 },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Organization Reports</h1>
          <p className="text-muted-foreground">Generate and view organization-wide attendance reports</p>
        </div>
        <Button className="gap-2">
          <Download className="h-4 w-4" />
          Export All Data
        </Button>
      </div>

      {/* Organization Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Employees</p>
                <p className="text-3xl font-bold">52</p>
                <p className="text-xs text-muted-foreground">across 5 depts</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Org Attendance</p>
                <p className="text-3xl font-bold">96%</p>
                <p className="text-xs text-muted-foreground">this month</p>
              </div>
              <TrendingUp className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Hours</p>
                <p className="text-3xl font-bold">4.5K</p>
                <p className="text-xs text-muted-foreground">this month</p>
              </div>
              <Clock className="h-8 w-8 text-info" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Departments</p>
                <p className="text-3xl font-bold">5</p>
                <p className="text-xs text-muted-foreground">active</p>
              </div>
              <Building className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Department Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Department Performance - December 2024</CardTitle>
          <CardDescription>Comparative analysis across all departments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold">Department</th>
                  <th className="text-center py-3 px-4 font-semibold">Employees</th>
                  <th className="text-center py-3 px-4 font-semibold">Attendance</th>
                  <th className="text-center py-3 px-4 font-semibold">Avg Hours</th>
                  <th className="text-center py-3 px-4 font-semibold">Late Arrivals</th>
                  <th className="text-center py-3 px-4 font-semibold">Rating</th>
                </tr>
              </thead>
              <tbody>
                {orgStats.map((dept, index) => (
                  <tr key={index} className="border-b hover:bg-accent/50 transition-colors">
                    <td className="py-3 px-4 font-medium">{dept.department}</td>
                    <td className="text-center py-3 px-4">{dept.employees}</td>
                    <td className="text-center py-3 px-4">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${dept.attendance}%` }} />
                        </div>
                        <span className="text-sm font-semibold">{dept.attendance}%</span>
                      </div>
                    </td>
                    <td className="text-center py-3 px-4">{dept.avgHours}h</td>
                    <td className="text-center py-3 px-4">
                      <Badge variant={dept.lateCount > 3 ? "secondary" : "outline"}>{dept.lateCount}</Badge>
                    </td>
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

      {/* 6-Month Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Organization-Wide Trends</CardTitle>
          <CardDescription>6-month attendance and productivity overview</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {monthlyTrends.map((trend, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-24 font-semibold">{trend.month}</div>
                <div className="flex-1 grid grid-cols-3 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-muted-foreground">Attendance</span>
                      <span className="text-sm font-semibold">{trend.attendance}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${trend.attendance}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-muted-foreground">Total Hours</span>
                      <span className="text-sm font-semibold">{trend.totalHours}h</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-success rounded-full"
                        style={{ width: `${(trend.totalHours / 5000) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-end">
                    <Badge variant="outline">{trend.employees} employees</Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
