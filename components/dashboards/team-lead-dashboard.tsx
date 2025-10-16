"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, AlertCircle, CheckCircle, Clock, FileText, UserCheck } from "lucide-react"

export function TeamLeadDashboard() {
  const teamMembers = [
    { name: "Sarah Chen", clockIn: "08:45 AM", status: "Working", statusColor: "bg-success", late: false },
    { name: "Michael Wong", clockIn: "12:30 PM", status: "On Lunch Break", statusColor: "bg-warning", late: false },
    { name: "Emily Tan", clockIn: "09:00 AM", status: "Working Remotely", statusColor: "bg-info", late: false },
    { name: "David Lee", clockIn: "09:15 AM", status: "Working", statusColor: "bg-success", late: true },
    { name: "Jessica Lim", clockIn: "--:--", status: "Absent", statusColor: "bg-destructive", late: false },
    { name: "Ryan Ng", clockIn: "08:30 AM", status: "Working", statusColor: "bg-success", late: false },
    { name: "Amanda Koh", clockIn: "10:45 AM", status: "Tea Break", statusColor: "bg-warning", late: false },
    { name: "Benjamin Teo", clockIn: "08:50 AM", status: "Working Remotely", statusColor: "bg-info", late: false },
  ]

  const pendingApprovals = [
    { type: "Leave Request", employee: "Sarah Chen", date: "Dec 20-22, 2024", reason: "Annual Leave" },
    { type: "Field Work", employee: "Emily Tan", date: "Dec 18, 2024", reason: "Client Meeting" },
    { type: "Leave Request", employee: "Ryan Ng", date: "Dec 25, 2024", reason: "Personal" },
  ]

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">Team Overview</h1>
        <p className="text-muted-foreground">Department Manager Dashboard</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Team</p>
                <p className="text-3xl font-bold">8</p>
              </div>
              <Users className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Present</p>
                <p className="text-3xl font-bold text-success">7</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Absent</p>
                <p className="text-3xl font-bold text-destructive">1</p>
              </div>
              <AlertCircle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Late Arrivals</p>
                <p className="text-3xl font-bold text-warning">1</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Team Status Grid */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Real-Time Team Status</CardTitle>
              <CardDescription>Live attendance and activity tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {teamMembers.map((member) => (
                  <div
                    key={member.name}
                    className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`h-3 w-3 rounded-full ${member.statusColor}`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{member.name}</p>
                          {member.late && (
                            <Badge variant="outline" className="text-xs border-warning text-warning">
                              Late
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{member.status}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{member.clockIn}</p>
                      <p className="text-xs text-muted-foreground">Clock In</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Center & Notifications */}
        <div className="space-y-6">
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-primary" />
                Pending Approvals
              </CardTitle>
              <CardDescription>{pendingApprovals.length} items require your attention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {pendingApprovals.map((approval, index) => (
                <div key={index} className="p-3 rounded-lg border bg-card space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <Badge variant="secondary" className="mb-2">
                        {approval.type}
                      </Badge>
                      <p className="font-semibold text-sm">{approval.employee}</p>
                      <p className="text-xs text-muted-foreground">{approval.date}</p>
                      <p className="text-xs text-muted-foreground mt-1">{approval.reason}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button size="sm" className="flex-1">
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <FileText className="h-4 w-4" />
                Generate Team Report
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <UserCheck className="h-4 w-4" />
                View Leave Calendar
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <Clock className="h-4 w-4" />
                Attendance History
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
