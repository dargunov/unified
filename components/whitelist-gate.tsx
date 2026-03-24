"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useApp } from "@/lib/app-context"
import { Lock, ArrowRight, RefreshCw } from "lucide-react"

export function WhitelistGate() {
  const { disconnectWallet } = useApp()
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-card border-border">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-2">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-8 h-8 text-primary"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <CardTitle className="text-2xl font-semibold text-foreground">
              Request Submitted
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {"We'll notify you when your access is approved."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="outline"
              className="w-full"
              onClick={disconnectWallet}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Another Wallet
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-card border-border">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-2">
            <Lock className="w-8 h-8 text-destructive" />
          </div>
          <CardTitle className="text-2xl font-semibold text-foreground">
            Access Restricted
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            This wallet is not approved to use Unified yet.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-center text-muted-foreground">
            Unified is currently in a private pilot with selected users.
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-3">
            <Input
              type="email"
              placeholder="Email or Telegram handle"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-secondary border-border"
              required
            />
            <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Request Access
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>
          
          <Button
            variant="ghost"
            className="w-full text-muted-foreground hover:text-foreground"
            onClick={disconnectWallet}
          >
            Switch Wallet
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
