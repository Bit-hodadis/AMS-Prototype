"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, AlertCircle, CheckCircle, Clock, Download } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ManagerTeamOverviewPage() {
  const [filterStatus, setFilterStatus] = useState<string>("all")

  const teamMembers = [
    {
      id: 1,
      name: "Sarah Chen",
      clockIn: "08:45 AM",
      status: "Available",
      statusColor: "bg-green-500",
      activity: "Working",
      late: false,
      location: "Office",
    },
    {
      id: 2,
      name: "Michael Wong",
      clockIn: "12:30 PM",
      status: "On Lunch Break",
      statusColor: "bg-yellow-500",
      activity: "Lunch",
      late: false,
      location: "Office",
    },
    {
      id: 3,
      name: "Emily Tan",
      clockIn: "09:00 AM",
      status: "Working Remotely",
      statusColor: "bg-blue-500",
      activity: "Remote Work",
      late: false,
      location: "Remote",
    },
    {
      id: 4,
      name: "David Lee",
      clockIn: "09:15 AM",
      status: "In a Meeting",
      statusColor: "bg-purple-500",
      activity: "Meeting",
      late: true,
      location: "Office",
    },
    {
      id: 5,
      name: "Jessica Lim",
      clockIn: "--:--",
      status: "Absent",
      statusColor: "bg-red-500",
      activity: "Absent",
      late: false,
      location: "N/A",
    },
    {
      id: 6,
      name: "Ryan Ng",
      clockIn: "08:30 AM",
      status: "Available",
      statusColor: "bg-green-500",
      activity: "Working",
      late: false,
      location: "Office",
    },
    {
      id: 7,
      name: "Amanda Koh",
      clockIn: "10:45 AM",
      status: "On Tea Break",
      statusColor: "bg-yellow-500",
      activity: "Tea Break",
      late: false,
      location: "Office",
    },
    {
      id: 8,
      name: "Benjamin Teo",
      clockIn: "08:50 AM",
      status: "Field Work",
      statusColor: "bg-blue-500",
      activity: "Field Work",
      late: false,
      location: "Field",
    },
  ]

  const filteredMembers = teamMembers.filter((member) => {
    if (filterStatus === "all") return true
    if (filterStatus === "present") return member.status !== "Absent"
    if (filterStatus === "absent") return member.status === "Absent"
    if (filterStatus === "late") return member.late
    if (filterStatus === "remote") return member.location === "Remote" || member.location === "Field"
    return true
  })

  const presentCount = teamMembers.filter((m) => m.status !== "Absent").length
  const absentCount = teamMembers.filter((m) => m.status === "Absent").length
  const lateCount = teamMembers.filter((m) => m.late).length

  const handleExportPDF = () => {
    alert("Exporting team status report as PDF...")
  }

  const handleExportExcel = () => {
    alert("Exporting team status report as Excel...")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Team Overview</h1>
          <p className="text-muted-foreground">Real-time attendance and status tracking</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportPDF} className="gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
          <Button variant="outline" onClick={handleExportExcel} className="gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Export Excel
          </Button>
        </div>
      </div>

      {/* Summary Cards with color-coded indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Team</p>
                <p className="text-3xl font-bold">{teamMembers.length}</p>
              </div>
              <Users className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-green-200 bg-green-50/50 dark:bg-green-950/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Present</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">{presentCount}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-red-200 bg-red-50/50 dark:bg-red-950/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Absent</p>
                <p className="text-3xl font-bold text-red-600 dark:text-red-400">{absentCount}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-yellow-200 bg-yellow-50/50 dark:bg-yellow-950/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Late Arrivals</p>
                <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{lateCount}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Real-Time Team Status Grid */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Real-Time Team Status</CardTitle>
              <CardDescription>Live attendance and activity tracking for your team</CardDescription>
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Members</SelectItem>
                <SelectItem value="present">Present Only</SelectItem>
                <SelectItem value="absent">Absent Only</SelectItem>
                <SelectItem value="late">Late Arrivals</SelectItem>
                <SelectItem value="remote">Remote/Field</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredMembers.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div
                    className={`h-3 w-3 rounded-full ${member.statusColor} ring-2 ring-offset-2 ring-offset-background ring-${member.statusColor.replace("bg-", "")}/20`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold">{member.name}</p>
                      {member.late && (
                        <Badge
                          variant="outline"
                          className="text-xs border-yellow-500 text-yellow-600 dark:text-yellow-400"
                        >
                          Late
                        </Badge>
                      )}
                      <Badge variant="secondary" className="text-xs">
                        {member.location}
                      </Badge>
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

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">On Break</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{teamMembers.filter((m) => m.status.includes("Break")).length}</p>
            <p className="text-xs text-muted-foreground mt-1">Currently on tea/lunch break</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Remote Workers</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {teamMembers.filter((m) => m.location === "Remote" || m.location === "Field").length}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Working remotely or in field</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">In Meetings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{teamMembers.filter((m) => m.status.includes("Meeting")).length}</p>
            <p className="text-xs text-muted-foreground mt-1">Currently in meetings</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
