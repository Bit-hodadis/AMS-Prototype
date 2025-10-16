"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Coffee, Utensils, Wifi, LogIn, LogOut, Calendar, TrendingUp, MapPin, Video } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function EmployeeDashboardPage() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [isClockedIn, setIsClockedIn] = useState(false)
  const [onTeaBreak, setOnTeaBreak] = useState(false)
  const [onLunchBreak, setOnLunchBreak] = useState(false)
  const [isRemoteWork, setIsRemoteWork] = useState(false)
  const [clockInTime, setClockInTime] = useState<Date | null>(null)
  const [currentStatus, setCurrentStatus] = useState<string>("available")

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

  const getStatusBadgeVariant = () => {
    if (!isClockedIn) return "secondary"
    if (onTeaBreak || onLunchBreak) return "outline"
    return "default"
  }

  const getCurrentActivity = () => {
    if (!isClockedIn) return "Not Clocked In"
    if (onLunchBreak) return "On Lunch Break"
    if (onTeaBreak) return "On Tea Break"
    if (isRemoteWork) return "Working Remotely"
    return "Working"
  }

  return (
    <div className="space-y-6">
      <div>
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

          {isClockedIn && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Status Visibility</CardTitle>
                <CardDescription>Let your team know what you're working on</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Current Status</label>
                    <Select value={currentStatus} onValueChange={setCurrentStatus}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select your status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="available">
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-green-500" />
                            Available
                          </div>
                        </SelectItem>
                        <SelectItem value="meeting">
                          <div className="flex items-center gap-2">
                            <Video className="h-4 w-4" />
                            In a Meeting
                          </div>
                        </SelectItem>
                        <SelectItem value="field-work">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            Field Work
                          </div>
                        </SelectItem>
                        <SelectItem value="remote">
                          <div className="flex items-center gap-2">
                            <Wifi className="h-4 w-4" />
                            Working Remotely
                          </div>
                        </SelectItem>
                        <SelectItem value="away">
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-gray-400" />
                            Away
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Visible to team as:</p>
                    <p className="font-semibold">
                      {currentStatus === "available" && "Available"}
                      {currentStatus === "meeting" && "In a Meeting"}
                      {currentStatus === "field-work" && "Field Work"}
                      {currentStatus === "remote" && "Working Remotely"}
                      {currentStatus === "away" && "Away"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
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
                <Badge variant={getStatusBadgeVariant()}>{getCurrentActivity()}</Badge>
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
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Expected Departure</span>
                <span className="font-semibold">
                  {clockInTime
                    ? new Date(clockInTime.getTime() + 8 * 60 * 60 * 1000).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "--:--"}
                </span>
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
      </div>
    </div>
  )
}
