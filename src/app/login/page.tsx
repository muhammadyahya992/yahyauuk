"use client"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function LoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (username && password) router.push("/dashboard")
    else alert("Masukkan username dan password!")
  }

  return (
    <div className="flex justify-center items-center h-screen bg-blue-100">
      <Card className="w-96 p-6">
        <CardContent>
          <h2 className="text-2xl font-bold text-center mb-4">Login</h2>
          <form onSubmit={handleLogin} className="flex flex-col gap-3">
            <Input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
            <Input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
            <Button type="submit" className="mt-2">Masuk</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
