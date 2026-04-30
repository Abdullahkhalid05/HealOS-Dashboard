"use client"

import { useAuth } from "@/src/context/AuthContex"
import { useRouter } from "next/navigation"
import { Nurse } from "@/data/mockData"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useEffect } from "react"

export default function NursePage() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const nurse = user?.data as Nurse

  useEffect(()=>{
    if (!nurse) {
      router.push("/")
    }

  },[nurse , router])
   if(!nurse)  return null
   
  const { name, ward, stats, tasks, alerts } = nurse

  return (
    <div className="min-h-screen bg-black p-8">
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Welcome, {name}</h1>
        <p className="text-muted-foreground">{ward}</p>
      </div>
      <Button variant="destructive" onClick={logout}>
        Logout
      </Button>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader><CardTitle className="text-sm text-muted-foreground">Patients Assigned</CardTitle></CardHeader>
          <CardContent><p className="text-4xl font-bold">{stats.patientsAssigned}</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-sm text-muted-foreground">Tasks Completed</CardTitle></CardHeader>
          <CardContent><p className="text-4xl font-bold">{stats.tasksCompleted}</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-sm text-muted-foreground">Pending Tasks</CardTitle></CardHeader>
          <CardContent><p className="text-4xl font-bold">{stats.pendingTasks}</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-sm text-muted-foreground">Alerts</CardTitle></CardHeader>
          <CardContent><p className="text-4xl font-bold">{stats.alerts}</p></CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader><CardTitle>Today's Tasks</CardTitle></CardHeader>
          <CardContent className="flex flex-col gap-3">
            {tasks.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b pb-2">
                <div>
                  <p className="font-medium">{item.task}</p>
                  <Badge variant={item.done ? "default" : "outline"}>
                    {item.done ? "Completed" : "Pending"}
                  </Badge>
                </div>
                <Badge variant={item.priority === "High" ? "destructive" : "secondary"}>
                  {item.priority}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Alerts</CardTitle></CardHeader>
          <CardContent className="flex flex-col gap-3">
            {alerts.map((alert, i) => (
              <div key={i} className="border-b pb-2">
                <p className="font-medium">{alert.patient}</p>
                <p className="text-sm text-muted-foreground">{alert.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}