"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { useApp } from "@/lib/app-context"
import { Wallet, Link2, Bell, Mail, Smartphone, LogOut, ExternalLink } from "lucide-react"

export function SettingsContent() {
  const { wallet, disconnectWallet } = useApp()

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Settings</h1>
          <p className="text-sm text-muted-foreground">Manage your account and preferences</p>
        </div>

        {/* Wallet */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-foreground flex items-center gap-2">
              <Wallet className="w-5 h-5" />
              Wallet
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
              <div>
                <div className="text-sm text-muted-foreground">Connected Address</div>
                <div className="font-mono text-foreground">{wallet.address}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-[var(--success)]/10 text-[var(--success)]">
                  Connected
                </span>
              </div>
            </div>
            <Button 
              variant="destructive" 
              className="w-full"
              onClick={disconnectWallet}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Disconnect Wallet
            </Button>
          </CardContent>
        </Card>

        {/* Broker Connection */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-foreground flex items-center gap-2">
              <Link2 className="w-5 h-5" />
              Broker
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-background rounded-lg flex items-center justify-center">
                  <span className="text-sm font-bold text-foreground">IB</span>
                </div>
                <div>
                  <div className="font-medium text-foreground">Interactive Brokers</div>
                  <div className="text-sm text-muted-foreground">Connected since Jan 1, 2024</div>
                </div>
              </div>
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-[var(--success)]/10 text-[var(--success)]">
                Connected
              </span>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1">
                <ExternalLink className="w-4 h-4 mr-2" />
                Open Broker
              </Button>
              <Button variant="destructive" className="flex-1">
                Disconnect Broker
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-foreground flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Configure how you receive alerts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium text-foreground">Email Notifications</div>
                  <div className="text-sm text-muted-foreground">Receive alerts via email</div>
                </div>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium text-foreground">Push Notifications</div>
                  <div className="text-sm text-muted-foreground">Receive alerts on your device</div>
                </div>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium text-foreground">Health Factor Alerts</div>
                  <div className="text-sm text-muted-foreground">Get notified when HF drops below 1.5</div>
                </div>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="bg-card border-[var(--danger)]/30">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-[var(--danger)]">Danger Zone</CardTitle>
            <CardDescription className="text-muted-foreground">
              Irreversible actions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="destructive" className="w-full">
              Close Account
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
