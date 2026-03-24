"use client"

import type { ReactNode } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type DashboardPositionCardProps = {
  title: string
  headerUsd: string
  children: React.ReactNode
  className?: string
}

export function DashboardPositionCard({
  title,
  headerUsd,
  children,
  className,
}: DashboardPositionCardProps) {
  return (
    <Card className={cn("bg-card border-border", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <span className="text-xs text-primary">{headerUsd}</span>
      </CardHeader>
      <CardContent className="space-y-3">{children}</CardContent>
    </Card>
  )
}

type PositionRowProps = {
  label?: string
  usdFormatted: string
  nativeFormatted: string
  isLast?: boolean
  /** e.g. token icon for Borrow row */
  leading?: ReactNode
}

export function PositionRow({ label, usdFormatted, nativeFormatted, isLast, leading }: PositionRowProps) {
  const body = (
    <div className="min-w-0 flex-1">
      {label ? (
        <div className="text-xs font-medium text-muted-foreground mb-1">{label}</div>
      ) : null}
      <div className="font-medium text-foreground">{usdFormatted}</div>
      <div className="text-xs text-muted-foreground">{nativeFormatted}</div>
    </div>
  )

  return (
    <div
      className={cn(
        "py-2 flex items-start gap-3",
        !isLast && "border-b border-border"
      )}
    >
      {leading ? <div className="shrink-0 pt-0.5">{leading}</div> : null}
      {body}
    </div>
  )
}
