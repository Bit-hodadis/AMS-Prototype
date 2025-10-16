"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { UserCircle, Users } from "lucide-react"

export function EmployeeStatusPage() {
  const [myStatus, setMyStatus] = useState("available")

  const statusOptions = [
    { value: "available", label: "Available", color: "bg-success" },
    { value: "meeting", label: "In a Meeting", color: "bg-warning" },
    { value: "remote", label: "Working Remotely", color: "bg-info" },
    { value: "field", label: "Field Work", color: "bg-purple-500" },
    { value: "break", label: "On Break", color: "bg-warning" },
  ]

  const colleagues = [
    { name: "Sarah Chen", status: "Available", color: "bg-success", department: "IT" },
    { name: "Michael Wong", status: "On Lunch", color: "bg-warning", department: "IT" },
    { name: "Emily Tan", status: "Working Remotely", color: "bg-info", department: "IT" },
    { name: "David Lee", status: "Available", color: "bg-success", department: "IT" },
    { name: "Jessica Lim", status: "In a Meeting", color: "bg-warning", department: "HR" },
    { name: "Ryan Ng", status: "Available", color: "bg-success", department: "IT" },
    { name: "Amanda Koh", status: "Field Work", color: "bg-purple-500", department: "Operations" },
    { name: "Benjamin Teo", status: "Working Remotely", color: "bg-info", department: "IT" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">My Status</h1>
        <p className="text-muted-foreground">Update your current work status and view colleague availability</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Status Control */}
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserCircle className="h-5 w-5" />
              Status Visibility
            </CardTitle>
            <CardDescription>Set your current work status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Current Status</label>
              <Select value={myStatus} onValueChange={setMyStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      <div className="flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full ${option.color}`} />
                        {option.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="pt-4 border-t">
              <p className="text-sm text-muted-foreground mb-2">Your current status:</p>
              <Badge className="text-sm">{statusOptions.find((s) => s.value === myStatus)?.label || "Available"}</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Colleague Status List */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Colleague Status
            </CardTitle>
            <CardDescription>Real-time status of your colleagues</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {colleagues.map((colleague) => (
                <div
                  key={colleague.name}
                  className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`h-3 w-3 rounded-full ${colleague.color}`} />
                    <div>
                      <p className="font-semibold">{colleague.name}</p>
                      <p className="text-sm text-muted-foreground">{colleague.department}</p>
                    </div>
                  </div>
                  <Badge variant="outline">{colleague.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
