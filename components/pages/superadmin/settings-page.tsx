"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Settings, Clock, Calendar, Shield, Save, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function SuperAdminSettingsPage() {
  const [workingHours, setWorkingHours] = useState("8")
  const [lateThreshold, setLateThreshold] = useState("15")
  const [enableRemoteWork, setEnableRemoteWork] = useState(true)
  const [enableBreakTracking, setEnableBreakTracking] = useState(true)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">System Settings & Policies</h1>
          <p className="text-muted-foreground">Configure attendance policies and system-wide settings</p>
        </div>
        <Button className="gap-2">
          <Save className="h-4 w-4" />
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <CardTitle>Working Hours Policy</CardTitle>
            </div>
            <CardDescription>Configure standard working hours and overtime rules</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="working-hours">Minimum Working Hours per Day</Label>
              <Input
                id="working-hours"
                type="number"
                value={workingHours}
                onChange={(e) => setWorkingHours(e.target.value)}
                min="1"
                max="24"
              />
              <p className="text-xs text-muted-foreground">Standard working hours required per day</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="start-time">Standard Start Time</Label>
              <Input id="start-time" type="time" defaultValue="09:00" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end-time">Standard End Time</Label>
              <Input id="end-time" type="time" defaultValue="17:00" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="late-threshold">Late Arrival Threshold (minutes)</Label>
              <Input
                id="late-threshold"
                type="number"
                value={lateThreshold}
                onChange={(e) => setLateThreshold(e.target.value)}
                min="0"
                max="60"
              />
              <p className="text-xs text-muted-foreground">Grace period before marking as late</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <CardTitle>Leave Policy</CardTitle>
            </div>
            <CardDescription>Configure leave entitlements and approval rules</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="annual-leave">Annual Leave Days per Year</Label>
              <Input id="annual-leave" type="number" defaultValue="15" min="0" max="365" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sick-leave">Sick Leave Days per Year</Label>
              <Input id="sick-leave" type="number" defaultValue="10" min="0" max="365" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="personal-leave">Personal Leave Days per Year</Label>
              <Input id="personal-leave" type="number" defaultValue="5" min="0" max="365" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Require Manager Approval</Label>
                <p className="text-xs text-muted-foreground">All leave requests need manager approval</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <CardTitle>Attendance Features</CardTitle>
            </div>
            <CardDescription>Enable or disable attendance tracking features</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Remote Work Tracking</Label>
                <p className="text-xs text-muted-foreground">Allow employees to mark remote work</p>
              </div>
              <Switch checked={enableRemoteWork} onCheckedChange={setEnableRemoteWork} />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Break Time Tracking</Label>
                <p className="text-xs text-muted-foreground">Track tea breaks and lunch breaks</p>
              </div>
              <Switch checked={enableBreakTracking} onCheckedChange={setEnableBreakTracking} />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Field Work Mode</Label>
                <p className="text-xs text-muted-foreground">Allow field work clock-ins</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Buddy Punching Prevention</Label>
                <p className="text-xs text-muted-foreground">Require authentication for clock-in</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-primary" />
              <CardTitle>Notification Settings</CardTitle>
            </div>
            <CardDescription>Configure system notifications and alerts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Late Arrival Notifications</Label>
                <p className="text-xs text-muted-foreground">Notify managers of late arrivals</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Absence Alerts</Label>
                <p className="text-xs text-muted-foreground">Alert managers of unplanned absences</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Leave Request Notifications</Label>
                <p className="text-xs text-muted-foreground">Notify on new leave requests</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Weekly Summary Reports</Label>
                <p className="text-xs text-muted-foreground">Send weekly attendance summaries</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-warning">
        <CardHeader>
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-warning" />
            <CardTitle>Regional Attendance Policy</CardTitle>
          </div>
          <CardDescription>Define attendance policies for different regions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="policy-name">Policy Name</Label>
            <Input id="policy-name" placeholder="e.g., Hong Kong Standard Policy" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="policy-description">Policy Description</Label>
            <Textarea
              id="policy-description"
              placeholder="Describe the attendance policy rules and regulations..."
              rows={4}
            />
          </div>
          <div className="flex items-center gap-2">
            <Badge>Active</Badge>
            <Badge variant="outline">6 Departments</Badge>
            <Badge variant="outline">160 Employees</Badge>
          </div>
          <Button variant="outline">Create New Policy</Button>
        </CardContent>
      </Card>
    </div>
  )
}
