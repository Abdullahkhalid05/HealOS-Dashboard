"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function Home() {
  const router = useRouter()
  const [selected, setSelected] = useState<"doctor" | "nurse" | null>(null)
  const handleEnter = ()=>{
    if(selected) router.push(`/login?role=${selected}`)
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle className="text-2xl">Welcome to HealOS</CardTitle>
          <CardDescription>Select your role to continue</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button
            variant={selected === "doctor" ? "default" : "outline"}
            className="w-full h-16 text-lg cursor-pointer border-blue-300"
            onClick={() => setSelected("doctor")}
          >
            🩺 Doctor
          </Button>
          <Button
            variant={selected === "nurse" ? "default" : "outline"}
            className="w-full h-16 text-lg cursor-pointer border-blue-300"
            onClick={() => setSelected("nurse")}
          >
            👩‍⚕️ Nurse
          </Button>
          <Button
            className="w-full mt-2"
            disabled={!selected}
            onClick={handleEnter}
          >
            Enter Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  )
} 