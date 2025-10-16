"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, XCircle, Clock, Calendar, MapPin } from "lucide-react"

export function ManagerApprovalsPage() {
  const [requests, setRequests] = useState([
    {
      id: 1,
      employee: "Sarah Chen",
      type: "Annual Leave",
      startDate: "2024-12-20",
      endDate: "2024-12-22",
      days: 3,
      reason: "Family vacation",
      status: "pending",
      submittedDate: "2024-12-10",
    },
    {
      id: 2,
      employee: "Michael Wong",
      type: "Field Work",
      startDate: "2024-12-18",
      endDate: "2024-12-18",
      days: 1,
      reason: "Client site visit - ABC Corporation",
      status: "pending",
      submittedDate: "2024-12-12",
    },
    {
      id: 3,
      employee: "Emily Tan",
      type: "Sick Leave",
      startDate: "2024-12-17",
      endDate: "2024-12-17",
      days: 1,
      reason: "Medical appointment",
      status: "pending",
      submittedDate: "2024-12-15",
    },
  ])

  const approvedRequests = [
    {
      id: 4,
      employee: "David Lee",
      type: "Annual Leave",
      startDate: "2024-12-10",
      endDate: "2024-12-12",
      days: 3,
      reason: "Personal matters",
      status: "approved",
      approvedDate: "2024-12-05",
    },
    {
      id: 5,
      employee: "Jessica Lim",
      type: "Field Work",
      startDate: "2024-12-08",
      endDate: "2024-12-08",
      days: 1,
      reason: "Site inspection",
      status: "approved",
      approvedDate: "2024-12-03",
    },
  ]

  const handleApprove = (id: number) => {
    setRequests(requests.filter((r) => r.id !== id))
  }

  const handleReject = (id: number) => {
    setRequests(requests.filter((r) => r.id !== id))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Approvals</h1>
        <p className="text-muted-foreground">Review and approve leave and field work requests from your team</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-3xl font-bold">{requests.length}</p>
                <p className="text-xs text-muted-foreground">requests</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Approved</p>
                <p className="text-3xl font-bold">{approvedRequests.length}</p>
                <p className="text-xs text-muted-foreground">this week</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Response</p>
                <p className="text-3xl font-bold">2.5</p>
                <p className="text-xs text-muted-foreground">days</p>
              </div>
              <Clock className="h-8 w-8 text-info" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Approval Tabs */}
      <Tabs defaultValue="pending" className="w-full">
        <TabsList>
          <TabsTrigger value="pending">Pending ({requests.length})</TabsTrigger>
          <TabsTrigger value="approved">Approved ({approvedRequests.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4 mt-4">
          {requests.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center py-12">
                <CheckCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No pending requests</p>
              </CardContent>
            </Card>
          ) : (
            requests.map((request) => (
              <Card key={request.id} className="border-l-4 border-l-warning">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{request.employee}</CardTitle>
                      <CardDescription>Submitted on {request.submittedDate}</CardDescription>
                    </div>
                    <Badge variant="secondary" className="gap-1">
                      {request.type === "Field Work" ? (
                        <MapPin className="h-3 w-3" />
                      ) : (
                        <Calendar className="h-3 w-3" />
                      )}
                      {request.type}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Start Date</p>
                      <p className="font-semibold">{request.startDate}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">End Date</p>
                      <p className="font-semibold">{request.endDate}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Duration</p>
                      <p className="font-semibold">
                        {request.days} {request.days === 1 ? "day" : "days"}
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Reason</p>
                    <p className="text-sm">{request.reason}</p>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button onClick={() => handleApprove(request.id)} className="gap-2">
                      <CheckCircle className="h-4 w-4" />
                      Approve
                    </Button>
                    <Button variant="outline" onClick={() => handleReject(request.id)} className="gap-2">
                      <XCircle className="h-4 w-4" />
                      Reject
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="approved" className="space-y-4 mt-4">
          {approvedRequests.map((request) => (
            <Card key={request.id} className="border-l-4 border-l-success">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{request.employee}</CardTitle>
                    <CardDescription>Approved on {request.approvedDate}</CardDescription>
                  </div>
                  <Badge className="gap-1">
                    <CheckCircle className="h-3 w-3" />
                    Approved
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Type</p>
                    <p className="font-semibold">{request.type}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Date Range</p>
                    <p className="font-semibold">
                      {request.startDate} to {request.endDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Duration</p>
                    <p className="font-semibold">
                      {request.days} {request.days === 1 ? "day" : "days"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
