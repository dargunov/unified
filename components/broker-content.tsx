"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, RefreshCw, CheckCircle, Link2 } from "lucide-react"

export function BrokerContent() {
  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Broker</h1>
          <p className="text-sm text-muted-foreground">Manage your connected brokerage account</p>
        </div>

        {/* Broker Account Card */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-foreground">Broker Account</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Connection Status */}
            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-background rounded-lg flex items-center justify-center">
                  <span className="text-lg font-bold text-foreground">IB</span>
                </div>
                <div>
                  <div className="font-medium text-foreground">Interactive Brokers</div>
                  <div className="flex items-center gap-2 text-sm text-[var(--success)]">
                    <CheckCircle className="w-4 h-4" />
                    Connected
                  </div>
                </div>
              </div>
              <Button variant="outline" size="sm">
                <Link2 className="w-4 h-4 mr-2" />
                Manage
              </Button>
            </div>

            {/* Account Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-secondary/50 rounded-lg p-4">
                <div className="text-sm text-muted-foreground mb-1">Account Balance</div>
                <div className="text-2xl font-semibold text-foreground">$12,000</div>
                <div className="text-xs text-muted-foreground">Available for trading</div>
              </div>
              <div className="bg-secondary/50 rounded-lg p-4">
                <div className="text-sm text-muted-foreground mb-1">Margin Used</div>
                <div className="text-2xl font-semibold text-foreground">$3,200</div>
                <div className="text-xs text-muted-foreground">26.7% utilization</div>
              </div>
            </div>

            {/* Positions Summary */}
            <div className="bg-secondary/50 rounded-lg p-4">
              <div className="text-sm text-muted-foreground mb-3">Position Summary</div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-lg font-semibold text-foreground">$6,950</div>
                  <div className="text-xs text-muted-foreground">Equities</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-foreground">$5,050</div>
                  <div className="text-xs text-muted-foreground">Fixed Income</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-[var(--success)]">+$475</div>
                  <div className="text-xs text-muted-foreground">Total PnL</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                <ExternalLink className="w-4 h-4 mr-2" />
                Open Broker Dashboard
              </Button>
              <Button variant="outline">
                <RefreshCw className="w-4 h-4 mr-2" />
                Sync Positions
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Integration Info */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-foreground">How It Works</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                <span className="text-sm font-medium text-primary">1</span>
              </div>
              <div>
                <div className="font-medium text-foreground">Connect Your Broker</div>
                <p className="text-sm text-muted-foreground">Link your existing brokerage account securely through our integration</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                <span className="text-sm font-medium text-primary">2</span>
              </div>
              <div>
                <div className="font-medium text-foreground">Unified Collateral</div>
                <p className="text-sm text-muted-foreground">Your broker positions contribute to your overall health factor</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                <span className="text-sm font-medium text-primary">3</span>
              </div>
              <div>
                <div className="font-medium text-foreground">Automated Protection</div>
                <p className="text-sm text-muted-foreground">In case of liquidation, broker positions can be sold to protect your crypto collateral</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
