"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface HealthFactorProps {
  value: number
  liquidationThreshold: number
  className?: string
}

export function HealthFactor({ value, liquidationThreshold, className }: HealthFactorProps) {
  const getStatus = () => {
    if (value >= 2) return { label: 'Safe', color: 'text-[var(--success)]', bg: 'bg-[var(--success)]' }
    if (value >= 1.5) return { label: 'Moderate', color: 'text-[var(--warning)]', bg: 'bg-[var(--warning)]' }
    return { label: 'At Risk', color: 'text-[var(--danger)]', bg: 'bg-[var(--danger)]' }
  }

  const status = getStatus()
  const progress = Math.min((value / 3) * 100, 100)

  return (
    <Card className={cn("bg-card border-border", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Health Factor
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-baseline gap-2">
          <span className={cn("text-3xl font-bold", status.color)}>{value.toFixed(1)}</span>
          <span className={cn("text-sm font-medium px-2 py-0.5 rounded-full", status.color, "bg-opacity-10", status.bg.replace('bg-', 'bg-') + '/10')}>
            {status.label}
          </span>
        </div>

        <div className="space-y-2">
          <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className={cn("absolute inset-y-0 left-0 rounded-full transition-all", status.bg)}
              style={{ width: `${progress}%` }}
            />
            {/* Liquidation threshold marker */}
            <div
              className="absolute top-0 w-0.5 h-full bg-destructive"
              style={{ left: `${(liquidationThreshold / 3) * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Liquidation at: {liquidationThreshold}</span>
            <span>Safe: 2.0+</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
