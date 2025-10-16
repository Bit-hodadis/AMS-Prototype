"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, MapPin, TrendingUp, Building, Users } from "lucide-react"

export function SuperAdminReportsPage() {
  const regionalData = [
    {
      region: "Hong Kong Island",
      bureaus: 8,
      employees: 245,
      attendance: 96,
      avgHours: 8.5,
      compliance: 98,
    },
    {
      region: "Kowloon",
      bureaus: 12,
      employees: 387,
      attendance: 95,
      avgHours: 8.4,
      compliance: 97,
    },
    {
      region: "New Territories",
      bureaus: 15,
      employees: 456,
      attendance: 94,
      avgHours: 8.6,
      compliance: 96,
    },
  ]

  const bureauPerformance = [
    { bureau: "Innovation and Technology Bureau", employees: 52, attendance: 96, rating: "Excellent" },
    { bureau: "Financial Services Bureau", employees: 48, attendance: 97, rating: "Excellent" },
    { bureau: "Commerce and Economic Development", employees: 65, attendance: 95, rating: "Good" },
    { bureau: "Transport and Logistics Bureau", employees: 58, attendance: 94, rating: "Good" },
    { bureau: "Environment and Ecology Bureau", employees: 43, attendance: 98, rating: "Excellent" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Regional Reports</h1>
          <p className="text-muted-foreground">Generate regional reports across all bureaus and departments</p>
        </div>
        <Button className="gap-2">
          <Download className="h-4 w-4" />
          Export Regional Data
        </Button>
      </div>

      {/* Regional Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Employees</p>
                <p className="text-3xl font-bold">1,088</p>
                <p className="text-xs text-muted-foreground">across regions</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Bureaus</p>
                <p className="text-3xl font-bold">35</p>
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
                <p className="text-sm text-muted-foreground">Avg Attendance</p>
                <p className="text-3xl font-bold">95%</p>
                <p className="text-xs text-muted-foreground">regional</p>
              </div>
              <TrendingUp className="h-8 w-8 text-info" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Compliance</p>
                <p className="text-3xl font-bold">97%</p>
                <p className="text-xs text-muted-foreground">overall</p>
              </div>
              <MapPin className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Regional Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Regional Performance Overview</CardTitle>
          <CardDescription>Attendance and compliance metrics by region</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold">Region</th>
                  <th className="text-center py-3 px-4 font-semibold">Bureaus</th>
                  <th className="text-center py-3 px-4 font-semibold">Employees</th>
                  <th className="text-center py-3 px-4 font-semibold">Attendance</th>
                  <th className="text-center py-3 px-4 font-semibold">Avg Hours</th>
                  <th className="text-center py-3 px-4 font-semibold">Compliance</th>
                </tr>
              </thead>
              <tbody>
                {regionalData.map((region, index) => (
                  <tr key={index} className="border-b hover:bg-accent/50 transition-colors">
                    <td className="py-3 px-4 font-medium flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      {region.region}
                    </td>
                    <td className="text-center py-3 px-4">{region.bureaus}</td>
                    <td className="text-center py-3 px-4">{region.employees}</td>
                    <td className="text-center py-3 px-4">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${region.attendance}%` }} />
                        </div>
                        <span className="text-sm font-semibold">{region.attendance}%</span>
                      </div>
                    </td>
                    <td className="text-center py-3 px-4">{region.avgHours}h</td>
                    <td className="text-center py-3 px-4">
                      <Badge variant={region.compliance >= 97 ? "default" : "secondary"}>{region.compliance}%</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Top Performing Bureaus */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Bureaus</CardTitle>
          <CardDescription>Bureaus with highest attendance rates this month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {bureauPerformance.map((bureau, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg font-bold text-muted-foreground">#{index + 1}</span>
                    <p className="font-semibold">{bureau.bureau}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">{bureau.employees} employees</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-2xl font-bold">{bureau.attendance}%</p>
                    <p className="text-xs text-muted-foreground">attendance</p>
                  </div>
                  <Badge variant={bureau.rating === "Excellent" ? "default" : "secondary"}>{bureau.rating}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Regional Map Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Regional Distribution</CardTitle>
          <CardDescription>Geographic distribution of bureaus and employees</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">Interactive regional map visualization</p>
              <p className="text-sm text-muted-foreground">Showing bureau distribution across Hong Kong</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
