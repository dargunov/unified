"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useApp } from "@/lib/app-context"
import { Wallet, Link2, HardDrive } from "lucide-react"

const walletOptions = [
  {
    id: 'metamask',
    name: 'MetaMask',
    icon: Wallet,
    description: 'Connect using browser wallet',
  },
  {
    id: 'walletconnect',
    name: 'WalletConnect',
    icon: Link2,
    description: 'Scan with mobile wallet',
  },
  {
    id: 'ledger',
    name: 'Ledger',
    icon: HardDrive,
    description: 'Connect hardware wallet',
  },
]

export function ConnectWallet() {
  const { connectWallet } = useApp()

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-card border-border">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-2">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-6 h-6 text-primary"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <CardTitle className="text-2xl font-semibold text-foreground">
            Connect your wallet
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Use your wallet to access Unified
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {walletOptions.map((wallet) => (
            <Button
              key={wallet.id}
              variant="outline"
              className="w-full h-auto py-4 px-4 justify-start gap-4 bg-secondary/50 border-border hover:bg-secondary hover:border-primary/50 transition-all"
              onClick={() => connectWallet(wallet.id)}
            >
              <div className="w-10 h-10 rounded-lg bg-background flex items-center justify-center">
                <wallet.icon className="w-5 h-5 text-foreground" />
              </div>
              <div className="text-left">
                <div className="font-medium text-foreground">{wallet.name}</div>
                <div className="text-sm text-muted-foreground">{wallet.description}</div>
              </div>
            </Button>
          ))}
          
          <p className="text-center text-xs text-muted-foreground pt-4">
            By connecting, you agree to our{' '}
            <a href="#" className="text-primary hover:underline">Terms of Service</a>
            {' '}and{' '}
            <a href="#" className="text-primary hover:underline">Privacy Policy</a>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
