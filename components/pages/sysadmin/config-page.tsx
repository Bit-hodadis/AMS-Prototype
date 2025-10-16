"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Settings, Clock, Calendar, Shield, Bell } from "lucide-react"

export function SysAdminConfigPage() {
  const systemSettings = [
    {
      category: "Work Hours",
      icon: Clock,
      settings: [
        { name: "Standard Work Hours", value: "9:00 AM - 5:30 PM", editable: true },
        { name: "Grace Period (Late)", value: "15 minutes", editable: true },
        { name: "Minimum Work Hours", value: "8 hours", editable: true },
      ],
    },
    {
      category: "Leave Policies",
      icon: Calendar,
      settings: [
        { name: "Annual Leave Quota", value: "14 days/year", editable: true },
        { name: "Sick Leave Quota", value: "10 days/year", editable: true },
        { name: "Advance Notice Required", value: "3 days", editable: true },
      ],
    },
    {
      category: "Security",
      icon: Shield,
      settings: [
        { name: "Session Timeout", value: "30 minutes", editable: true },
        { name: "Password Expiry", value: "90 days", editable: true },
        { name: "Failed Login Attempts", value: "5 attempts", editable: true },
      ],
    },
  ]

  const featureToggles = [
    { name: "Geolocation Verification", description: "Require location verification for clock-in", enabled: true },
    { name: "Facial Recognition", description: "Enable facial recognition for authentication", enabled: false },
    { name: "Auto Clock-Out", description: "Automatically clock out after work hours", enabled: true },
    { name: "Email Notifications", description: "Send email alerts for important events", enabled: true },
    { name: "SMS Notifications", description: "Send SMS alerts for critical events", enabled: false },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">System Configuration</h1>
        <p className="text-muted-foreground">Configure system settings, policies, and feature toggles</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Policies</p>
                <p className="text-3xl font-bold">12</p>
                <p className="text-xs text-muted-foreground">configured</p>
              </div>
              <Settings className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Features</p>
                <p className="text-3xl font-bold">3/5</p>
                <p className="text-xs text-muted-foreground">enabled</p>
              </div>
              <Bell className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Last Updated</p>
                <p className="text-xl font-bold">2 days</p>
                <p className="text-xs text-muted-foreground">ago</p>
              </div>
              <Clock className="h-8 w-8 text-info" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Security</p>
                <p className="text-3xl font-bold">A+</p>
                <p className="text-xs text-muted-foreground">rating</p>
              </div>
              <Shield className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Settings */}
      {systemSettings.map((section, index) => {
        const Icon = section.icon
        return (
          <Card key={index}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Icon className="h-5 w-5" />
                {section.category}
              </CardTitle>
              <CardDescription>Configure {section.category.toLowerCase()} settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {section.settings.map((setting, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 rounded-lg border bg-card">
                    <div className="flex-1">
                      <p className="font-semibold mb-1">{setting.name}</p>
                      <p className="text-sm text-muted-foreground">{setting.value}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )
      })}

      {/* Feature Toggles */}
      <Card>
        <CardHeader>
          <CardTitle>Feature Toggles</CardTitle>
          <CardDescription>Enable or disable system features</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {featureToggles.map((feature, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg border bg-card">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold">{feature.name}</p>
                    <Badge variant={feature.enabled ? "default" : "secondary"}>
                      {feature.enabled ? "Enabled" : "Disabled"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
                <Switch checked={feature.enabled} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end gap-2">
        <Button variant="outline">Reset to Defaults</Button>
        <Button>Save Changes</Button>
      </div>
    </div>
  )
}
