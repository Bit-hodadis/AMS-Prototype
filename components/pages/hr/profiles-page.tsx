"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Search, User, Mail, Phone, Building, Calendar } from "lucide-react"

export function HRProfilesPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const employees = [
    {
      id: 1,
      name: "Sarah Chen",
      email: "sarah.chen@itb.gov.hk",
      phone: "+852 9123 4567",
      department: "IT Department",
      position: "Senior Developer",
      joinDate: "2020-03-15",
      status: "Active",
      leaveBalance: { annual: 12, sick: 8 },
    },
    {
      id: 2,
      name: "Michael Wong",
      email: "michael.wong@itb.gov.hk",
      phone: "+852 9234 5678",
      department: "IT Department",
      position: "System Analyst",
      joinDate: "2019-07-22",
      status: "Active",
      leaveBalance: { annual: 10, sick: 7 },
    },
    {
      id: 3,
      name: "Emily Tan",
      email: "emily.tan@itb.gov.hk",
      phone: "+852 9345 6789",
      department: "IT Department",
      position: "UI/UX Designer",
      joinDate: "2021-01-10",
      status: "Active",
      leaveBalance: { annual: 14, sick: 10 },
    },
    {
      id: 4,
      name: "David Lee",
      email: "david.lee@itb.gov.hk",
      phone: "+852 9456 7890",
      department: "Operations",
      position: "Operations Manager",
      joinDate: "2018-05-30",
      status: "Active",
      leaveBalance: { annual: 15, sick: 9 },
    },
    {
      id: 5,
      name: "Jessica Lim",
      email: "jessica.lim@itb.gov.hk",
      phone: "+852 9567 8901",
      department: "HR Department",
      position: "HR Specialist",
      joinDate: "2020-09-12",
      status: "Active",
      leaveBalance: { annual: 11, sick: 8 },
    },
  ]

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.position.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Employee Profiles</h1>
        <p className="text-muted-foreground">Access and manage employee profiles across all departments</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Employees</p>
                <p className="text-3xl font-bold">{employees.length}</p>
                <p className="text-xs text-muted-foreground">active</p>
              </div>
              <User className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Departments</p>
                <p className="text-3xl font-bold">3</p>
                <p className="text-xs text-muted-foreground">total</p>
              </div>
              <Building className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">New Hires</p>
                <p className="text-3xl font-bold">2</p>
                <p className="text-xs text-muted-foreground">this quarter</p>
              </div>
              <Calendar className="h-8 w-8 text-info" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Tenure</p>
                <p className="text-3xl font-bold">3.2</p>
                <p className="text-xs text-muted-foreground">years</p>
              </div>
              <User className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardHeader>
          <CardTitle>Search Employees</CardTitle>
          <CardDescription>Find employees by name, department, or position</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, department, or position..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Employee List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredEmployees.map((employee) => (
          <Card key={employee.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{employee.name}</CardTitle>
                  <CardDescription>{employee.position}</CardDescription>
                </div>
                <Badge>{employee.status}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-1 gap-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Building className="h-4 w-4" />
                  {employee.department}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  {employee.email}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  {employee.phone}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Joined {employee.joinDate}
                </div>
              </div>
              <div className="pt-3 border-t">
                <p className="text-xs text-muted-foreground mb-2">Leave Balance</p>
                <div className="flex gap-2">
                  <Badge variant="outline">Annual: {employee.leaveBalance.annual} days</Badge>
                  <Badge variant="outline">Sick: {employee.leaveBalance.sick} days</Badge>
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-2 bg-transparent">
                View Full Profile
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
