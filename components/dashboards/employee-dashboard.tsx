"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Coffee, Utensils, Wifi, LogIn, LogOut, Calendar, TrendingUp } from "lucide-react"

export function EmployeeDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [isClockedIn, setIsClockedIn] = useState(false)
  const [onTeaBreak, setOnTeaBreak] = useState(false)
  const [onLunchBreak, setOnLunchBreak] = useState(false)
  const [isRemoteWork, setIsRemoteWork] = useState(false)
  const [clockInTime, setClockInTime] = useState<Date | null>(null)

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const handleClockIn = () => {
    setIsClockedIn(true)
    setClockInTime(new Date())
  }

  const handleClockOut = () => {
    setIsClockedIn(false)
    setClockInTime(null)
    setOnTeaBreak(false)
    setOnLunchBreak(false)
  }

  const getHoursWorked = () => {
    if (!clockInTime) return "0h 0m"
    const diff = currentTime.getTime() - clockInTime.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    return `${hours}h ${minutes}m`
  }

  const colleagues = [
    { name: "Sarah Chen", status: "Available", color: "bg-success" },
    { name: "Michael Wong", status: "On Lunch", color: "bg-warning" },
    { name: "Emily Tan", status: "Remote Work", color: "bg-info" },
    { name: "David Lee", status: "Available", color: "bg-success" },
    { name: "Jessica Lim", status: "Tea Break", color: "bg-warning" },
  ]

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">My Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Alex Johnson</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Clocking Widget - Main Action Center */}
        <div className="lg:col-span-2">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Action Center
              </CardTitle>
              <CardDescription>Manage your attendance and work status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Current Time Display */}
              <div className="text-center py-6 bg-muted rounded-lg">
                <div className="text-4xl font-bold text-foreground mb-2">
                  {currentTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                </div>
                <div className="text-muted-foreground">
                  {currentTime.toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
              </div>

              {/* Primary Clock Actions */}
              <div className="grid grid-cols-2 gap-4">
                <Button size="lg" onClick={handleClockIn} disabled={isClockedIn} className="h-20 text-lg gap-2">
                  <LogIn className="h-6 w-6" />
                  Clock In
                </Button>
                <Button
                  size="lg"
                  variant="destructive"
                  onClick={handleClockOut}
                  disabled={!isClockedIn}
                  className="h-20 text-lg gap-2"
                >
                  <LogOut className="h-6 w-6" />
                  Clock Out
                </Button>
              </div>

              {/* Activity Logging Controls */}
              {isClockedIn && (
                <div className="space-y-3 pt-4 border-t">
                  <h4 className="font-semibold text-sm text-muted-foreground">Activity Controls</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <Button
                      variant={onTeaBreak ? "default" : "outline"}
                      onClick={() => setOnTeaBreak(!onTeaBreak)}
                      className="gap-2"
                    >
                      <Coffee className="h-4 w-4" />
                      {onTeaBreak ? "End" : "Start"} Tea Break
                    </Button>
                    <Button
                      variant={onLunchBreak ? "default" : "outline"}
                      onClick={() => setOnLunchBreak(!onLunchBreak)}
                      className="gap-2"
                    >
                      <Utensils className="h-4 w-4" />
                      {onLunchBreak ? "End" : "Start"} Lunch
                    </Button>
                    <Button
                      variant={isRemoteWork ? "default" : "outline"}
                      onClick={() => setIsRemoteWork(!isRemoteWork)}
                      className="gap-2"
                    >
                      <Wifi className="h-4 w-4" />
                      {isRemoteWork ? "In Office" : "Remote Work"}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Personal Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Today's Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Status</span>
                <Badge variant={isClockedIn ? "default" : "secondary"}>
                  {isClockedIn ? "Clocked In" : "Not Clocked In"}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Arrival Time</span>
                <span className="font-semibold">
                  {clockInTime
                    ? clockInTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
                    : "--:--"}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Hours Worked</span>
                <span className="font-semibold">{getHoursWorked()}</span>
              </div>
              <div className="pt-4 border-t">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-muted-foreground">Annual Leave</span>
                  <span className="font-semibold">12 days</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Sick Leave</span>
                  <span className="font-semibold">8 days</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <Calendar className="h-4 w-4" />
                Request Leave
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <Clock className="h-4 w-4" />
                View History
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Colleague Status Card */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Team Status</CardTitle>
              <CardDescription>Real-time status of your colleagues</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {colleagues.map((colleague) => (
                  <div key={colleague.name} className="flex items-center gap-3 p-3 rounded-lg border bg-card">
                    <div className={`h-3 w-3 rounded-full ${colleague.color}`} />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{colleague.name}</p>
                      <p className="text-xs text-muted-foreground">{colleague.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
