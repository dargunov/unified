"use client"

import { Button } from "@/components/ui/button"
import { useApp } from "@/lib/app-context"
import { AlertTriangle, AlertOctagon, X } from "lucide-react"
import { useState } from "react"

interface MarginCallBannerProps {
  type: 'warning' | 'critical'
  healthFactor: number
}

export function MarginCallBanner({ type, healthFactor }: MarginCallBannerProps) {
  const { setCurrentPage } = useApp()
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  const isWarning = type === 'warning'

  return (
    <div className={`sticky top-0 z-50 px-4 py-3 ${
      isWarning 
        ? 'bg-[var(--warning)]/10 border-b border-[var(--warning)]/20' 
        : 'bg-[var(--danger)]/10 border-b border-[var(--danger)]/20'
    }`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {isWarning ? (
            <AlertTriangle className="w-5 h-5 text-[var(--warning)]" />
          ) : (
            <AlertOctagon className="w-5 h-5 text-[var(--danger)]" />
          )}
          <span className={`font-medium ${isWarning ? 'text-[var(--warning)]' : 'text-[var(--danger)]'}`}>
            {isWarning 
              ? 'Your account is approaching liquidation' 
              : 'Liquidation risk - take action now'
            }
          </span>
          <span className="text-sm text-muted-foreground">
            Health Factor: {healthFactor.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            size="sm" 
            variant={isWarning ? "outline" : "default"}
            className={!isWarning ? "bg-[var(--danger)] hover:bg-[var(--danger)]/90 text-foreground" : ""}
            onClick={() => setCurrentPage('portfolio')}
          >
            Add Collateral
          </Button>
          <Button 
            size="sm" 
            variant="outline"
            onClick={() => setCurrentPage('borrow')}
          >
            Reduce Borrow
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8"
            onClick={() => setDismissed(true)}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
