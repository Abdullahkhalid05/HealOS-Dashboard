"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { useAuth } from "@/src/context/AuthContex";
import { useRouter } from "next/navigation";
import { Doctor } from "@/data/mockData";
import { useEffect } from "react";

export default function DoctorPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const doctor = user?.data as Doctor;
  useEffect(() => {
     if (!doctor) {
      router.push("/");
    }
  }, [doctor, router]);

  if (!doctor) return null;

  const { name, specialization, stats, schedule, recentNotes } = doctor;

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Welcome, {name}</h1>
        <p className="text-muted-foreground">{specialization} Department</p>
      </div>
      <Button variant="destructive" onClick={logout}>
        Logout
      </Button>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">
              Patients Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{stats.patientsToday}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">
              Surgeries
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{stats.surgeriesScheduled}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">
              Pending Reports
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{stats.pendingReports}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">
              Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{stats.revenue}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {schedule.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between border-b pb-2"
              >
                <div>
                  <p className="font-medium">{item.patient}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.time} · {item.room}
                  </p>
                </div>
                <Badge
                  variant={
                    item.type === "Surgery" ? "destructive" : "secondary"
                  }
                >
                  {item.type}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Patient Notes</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {recentNotes.map((note, i) => (
              <div key={i} className="border-b pb-2">
                <p className="font-medium">{note.patient}</p>
                <p className="text-sm text-muted-foreground">{note.note}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {note.time}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
