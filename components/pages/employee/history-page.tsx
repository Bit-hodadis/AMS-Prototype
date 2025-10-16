"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Clock, Search, Download } from "lucide-react"

export function EmployeeHistoryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dateRange, setDateRange] = useState("all")

  const attendanceHistory = [
    {
      date: "2024-12-16",
      clockIn: "08:45 AM",
      clockOut: "05:30 PM",
      hours: "8h 45m",
      status: "Present",
      breaks: "Tea: 15m, Lunch: 45m",
    },
    {
      date: "2024-12-15",
      clockIn: "09:00 AM",
      clockOut: "05:45 PM",
      hours: "8h 45m",
      status: "Present",
      breaks: "Tea: 10m, Lunch: 50m",
    },
    {
      date: "2024-12-14",
      clockIn: "08:30 AM",
      clockOut: "05:15 PM",
      hours: "8h 45m",
      status: "Present",
      breaks: "Tea: 15m, Lunch: 45m",
    },
    {
      date: "2024-12-13",
      clockIn: "09:15 AM",
      clockOut: "05:30 PM",
      hours: "8h 15m",
      status: "Late",
      breaks: "Tea: 20m, Lunch: 40m",
    },
    {
      date: "2024-12-12",
      clockIn: "--:--",
      clockOut: "--:--",
      hours: "0h 0m",
      status: "Leave",
      breaks: "Annual Leave",
    },
    {
      date: "2024-12-11",
      clockIn: "08:50 AM",
      clockOut: "05:20 PM",
      hours: "8h 30m",
      status: "Present",
      breaks: "Tea: 15m, Lunch: 45m",
    },
    {
      date: "2024-12-10",
      clockIn: "08:45 AM",
      clockOut: "05:35 PM",
      hours: "8h 50m",
      status: "Present",
      breaks: "Tea: 10m, Lunch: 50m",
    },
    {
      date: "2024-12-09",
      clockIn: "08:55 AM",
      clockOut: "05:25 PM",
      hours: "8h 30m",
      status: "Present",
      breaks: "Tea: 15m, Lunch: 45m",
    },
    {
      date: "2024-12-06",
      clockIn: "09:10 AM",
      clockOut: "05:40 PM",
      hours: "8h 30m",
      status: "Late",
      breaks: "Tea: 10m, Lunch: 50m",
    },
    {
      date: "2024-12-05",
      clockIn: "--:--",
      clockOut: "--:--",
      hours: "0h 0m",
      status: "Leave",
      breaks: "Sick Leave",
    },
  ]

  const filteredHistory = attendanceHistory.filter((record) => {
    const matchesSearch =
      record.date.includes(searchQuery) ||
      record.status.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.breaks.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || record.status.toLowerCase() === statusFilter.toLowerCase()

    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Present":
        return "default"
      case "Late":
        return "secondary"
      case "Leave":
        return "outline"
      default:
        return "secondary"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Attendance History</h1>
        <p className="text-muted-foreground">View your complete attendance records</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">This Month</p>
                <p className="text-3xl font-bold">18</p>
                <p className="text-xs text-muted-foreground">days present</p>
              </div>
              <Calendar className="h-8 w-8 text-primary" />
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
              <Clock className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Late Arrivals</p>
                <p className="text-3xl font-bold">1</p>
                <p className="text-xs text-muted-foreground">this month</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Leave Taken</p>
                <p className="text-3xl font-bold">1</p>
                <p className="text-xs text-muted-foreground">day</p>
              </div>
              <Calendar className="h-8 w-8 text-info" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Search & Filter</CardTitle>
          <CardDescription>Find specific attendance records</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by date, status..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="present">Present</SelectItem>
                <SelectItem value="late">Late</SelectItem>
                <SelectItem value="leave">Leave</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export History
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Records */}
      <Card>
        <CardHeader>
          <CardTitle>Attendance Records</CardTitle>
          <CardDescription>
            Showing {filteredHistory.length} of {attendanceHistory.length} records
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredHistory.map((record, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg border bg-card gap-3"
              >
                <div className="flex items-center gap-4">
                  <div className="text-center min-w-[80px]">
                    <p className="font-semibold">
                      {new Date(record.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(record.date).toLocaleDateString("en-US", { weekday: "short" })}
                    </p>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant={getStatusColor(record.status)}>{record.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{record.breaks}</p>
                  </div>
                </div>
                <div className="flex gap-6 text-sm">
                  <div>
                    <p className="text-muted-foreground">Clock In</p>
                    <p className="font-semibold">{record.clockIn}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Clock Out</p>
                    <p className="font-semibold">{record.clockOut}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Total</p>
                    <p className="font-semibold">{record.hours}</p>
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
