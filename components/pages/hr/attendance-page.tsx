"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Building2, Users, Clock, TrendingUp, Download, FileSpreadsheet } from "lucide-react"

export function HRAttendancePage() {
  const [selectedDepartment, setSelectedDepartment] = useState("all")

  const departmentData = [
    {
      name: "Engineering",
      totalEmployees: 45,
      present: 42,
      absent: 2,
      late: 1,
      avgHours: 8.5,
      attendanceRate: 93.3,
    },
    {
      name: "Marketing",
      totalEmployees: 28,
      present: 26,
      absent: 1,
      late: 1,
      avgHours: 8.2,
      attendanceRate: 92.9,
    },
    {
      name: "Sales",
      totalEmployees: 35,
      present: 33,
      absent: 2,
      late: 0,
      avgHours: 8.7,
      attendanceRate: 94.3,
    },
    {
      name: "HR",
      totalEmployees: 12,
      present: 12,
      absent: 0,
      late: 0,
      avgHours: 8.3,
      attendanceRate: 100,
    },
    {
      name: "Finance",
      totalEmployees: 18,
      present: 17,
      absent: 1,
      late: 0,
      avgHours: 8.4,
      attendanceRate: 94.4,
    },
    {
      name: "Operations",
      totalEmployees: 22,
      present: 20,
      absent: 1,
      late: 1,
      avgHours: 8.6,
      attendanceRate: 90.9,
    },
  ]

  const filteredData =
    selectedDepartment === "all"
      ? departmentData
      : departmentData.filter((dept) => dept.name.toLowerCase() === selectedDepartment.toLowerCase())

  const totalStats = {
    totalEmployees: departmentData.reduce((sum, dept) => sum + dept.totalEmployees, 0),
    present: departmentData.reduce((sum, dept) => sum + dept.present, 0),
    absent: departmentData.reduce((sum, dept) => sum + dept.absent, 0),
    late: departmentData.reduce((sum, dept) => sum + dept.late, 0),
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Cross-Department Attendance</h1>
          <p className="text-muted-foreground">View and analyze attendance data across all departments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <FileSpreadsheet className="h-4 w-4" />
            Export Excel
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Employees</p>
                <p className="text-3xl font-bold">{totalStats.totalEmployees}</p>
                <p className="text-xs text-muted-foreground">across all departments</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Present Today</p>
                <p className="text-3xl font-bold text-success">{totalStats.present}</p>
                <p className="text-xs text-muted-foreground">
                  {((totalStats.present / totalStats.totalEmployees) * 100).toFixed(1)}% attendance
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Absent</p>
                <p className="text-3xl font-bold text-destructive">{totalStats.absent}</p>
                <p className="text-xs text-muted-foreground">employees</p>
              </div>
              <Clock className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Late Arrivals</p>
                <p className="text-3xl font-bold text-warning">{totalStats.late}</p>
                <p className="text-xs text-muted-foreground">today</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Department-wise Attendance</CardTitle>
              <CardDescription>Real-time attendance data across departments</CardDescription>
            </div>
            <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="engineering">Engineering</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="sales">Sales</SelectItem>
                <SelectItem value="hr">HR</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="operations">Operations</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredData.map((dept, index) => (
              <div key={index} className="p-4 rounded-lg border bg-card">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Building2 className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{dept.name}</h3>
                      <p className="text-sm text-muted-foreground">{dept.totalEmployees} employees</p>
                    </div>
                  </div>
                  <Badge variant={dept.attendanceRate >= 95 ? "default" : "secondary"}>
                    {dept.attendanceRate}% attendance
                  </Badge>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Present</p>
                    <p className="text-xl font-bold text-success">{dept.present}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Absent</p>
                    <p className="text-xl font-bold text-destructive">{dept.absent}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Late</p>
                    <p className="text-xl font-bold text-warning">{dept.late}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Avg Hours</p>
                    <p className="text-xl font-bold">{dept.avgHours}h</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Rate</p>
                    <p className="text-xl font-bold">{dept.attendanceRate}%</p>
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
