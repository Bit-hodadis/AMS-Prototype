"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BarChart3, Download, Calendar, TrendingUp, Users } from "lucide-react"

export function ManagerReportsPage() {
  const teamStats = [
    { name: "Sarah Chen", present: 18, late: 1, absent: 0, avgHours: "8.5h" },
    { name: "Michael Wong", present: 17, late: 2, absent: 1, avgHours: "8.2h" },
    { name: "Emily Tan", present: 19, late: 0, absent: 0, avgHours: "8.7h" },
    { name: "David Lee", present: 18, late: 1, absent: 0, avgHours: "8.4h" },
    { name: "Jessica Lim", present: 16, late: 0, absent: 2, avgHours: "8.6h" },
    { name: "Ryan Ng", present: 19, late: 0, absent: 0, avgHours: "8.8h" },
  ]

  const monthlyTrends = [
    { month: "July", attendance: 95, avgHours: 8.4 },
    { month: "August", attendance: 93, avgHours: 8.3 },
    { month: "September", attendance: 96, avgHours: 8.5 },
    { month: "October", attendance: 94, avgHours: 8.4 },
    { month: "November", attendance: 97, avgHours: 8.6 },
    { month: "December", attendance: 95, avgHours: 8.5 },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Team Reports</h1>
          <p className="text-muted-foreground">Generate and view team-specific attendance reports</p>
        </div>
        <Button className="gap-2">
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Team Size</p>
                <p className="text-3xl font-bold">6</p>
                <p className="text-xs text-muted-foreground">members</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Attendance</p>
                <p className="text-3xl font-bold">95%</p>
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
                <p className="text-sm text-muted-foreground">Avg Hours</p>
                <p className="text-3xl font-bold">8.5</p>
                <p className="text-xs text-muted-foreground">per day</p>
              </div>
              <BarChart3 className="h-8 w-8 text-info" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Late Arrivals</p>
                <p className="text-3xl font-bold">4</p>
                <p className="text-xs text-muted-foreground">this month</p>
              </div>
              <Calendar className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Team Performance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Team Performance - December 2024</CardTitle>
          <CardDescription>Individual attendance statistics for your team</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold">Employee</th>
                  <th className="text-center py-3 px-4 font-semibold">Present</th>
                  <th className="text-center py-3 px-4 font-semibold">Late</th>
                  <th className="text-center py-3 px-4 font-semibold">Absent</th>
                  <th className="text-center py-3 px-4 font-semibold">Avg Hours</th>
                  <th className="text-center py-3 px-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {teamStats.map((member, index) => (
                  <tr key={index} className="border-b hover:bg-accent/50 transition-colors">
                    <td className="py-3 px-4 font-medium">{member.name}</td>
                    <td className="text-center py-3 px-4">{member.present}</td>
                    <td className="text-center py-3 px-4">
                      <Badge variant={member.late > 1 ? "secondary" : "outline"}>{member.late}</Badge>
                    </td>
                    <td className="text-center py-3 px-4">
                      <Badge variant={member.absent > 0 ? "destructive" : "outline"}>{member.absent}</Badge>
                    </td>
                    <td className="text-center py-3 px-4">{member.avgHours}</td>
                    <td className="text-center py-3 px-4">
                      <Badge variant={member.absent === 0 && member.late <= 1 ? "default" : "secondary"}>
                        {member.absent === 0 && member.late <= 1 ? "Excellent" : "Good"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Trends */}
      <Card>
        <CardHeader>
          <CardTitle>6-Month Attendance Trend</CardTitle>
          <CardDescription>Team attendance rate and average hours over time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {monthlyTrends.map((trend, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-24 font-semibold">{trend.month}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-muted-foreground">Attendance</span>
                        <span className="text-sm font-semibold">{trend.attendance}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${trend.attendance}%` }}
                        />
                      </div>
                    </div>
                    <div className="w-20 text-right">
                      <Badge variant="outline">{trend.avgHours}h</Badge>
                    </div>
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
