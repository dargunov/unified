"use client"

import { useEffect, useState } from "react"
import { MetricCard } from "@/components/metric-card"
import { HealthFactor } from "@/components/health-factor"
import { MarginCallBanner } from "@/components/margin-call-banner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardPositionCard, PositionRow } from "@/components/dashboard-position-card"
import { Button } from "@/components/ui/button"
import { useApp } from "@/lib/app-context"
import { Wallet, CreditCard, TrendingUp, ArrowUpRight, Plus, RefreshCw } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from "recharts"

const TARGET_TOTAL_ASSETS_USD = 300
const baseIbkrPositions = [
  { asset: "SPDR Gold Shares (GLD)", baseValueUsd: 55.4, baseShares: 0.25 },
  { asset: "Apollo Debt Solutions BDC (ADSX)", baseValueUsd: 40.1, baseShares: 2.1 },
] as const
const WSTETH_USD_PRICE = 2687.39

type MorphoLiveData = {
  marketId: string
  marketUrl: string
  discoveredUser: string | null
  loanToken: {
    symbol: string
  }
  collateralToken: {
    symbol: string
  }
  collateralUnderlying: {
    symbol: string
    amountFormatted: string
    source: "exchange_rate" | "convert_to_assets" | "preview_redeem" | "tx_replay" | "unavailable"
  } | null
  position: {
    supplyShares: string
    borrowShares: string
    collateralFormatted: string
    borrowAssetsFormatted: string
  } | null
  fetchedAt: string
}

function formatTokenAmount(value: string, maxFractionDigits = 4) {
  const num = Number(value)
  if (Number.isNaN(num)) return value
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: maxFractionDigits }).format(num)
}

function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value)
}

function parseNumber(value: string | undefined | null) {
  if (!value) return 0
  const num = Number(value)
  return Number.isFinite(num) ? num : 0
}

export function DashboardContent() {
  const { setCurrentPage } = useApp()
  const [morphoData, setMorphoData] = useState<MorphoLiveData | null>(null)
  const [morphoLoading, setMorphoLoading] = useState(false)
  const [morphoError, setMorphoError] = useState<string | null>(null)

  const loadMorphoPosition = async () => {
    setMorphoLoading(true)
    setMorphoError(null)
    try {
      const response = await fetch("/api/morpho/position", { cache: "no-store" })
      const payload = await response.json()

      if (!response.ok) {
        const message = typeof payload?.error === "string" ? payload.error : "Failed to load Morpho position"
        throw new Error(message)
      }
      setMorphoData(payload as MorphoLiveData)
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to load Morpho position"
      setMorphoError(message)
      setMorphoData(null)
    } finally {
      setMorphoLoading(false)
    }
  }

  useEffect(() => {
    void loadMorphoPosition()
  }, [])

  const borrowedUsd = parseNumber(morphoData?.position?.borrowAssetsFormatted) // 1 USDC = 1 USD
  const borrowedMetricValue = formatUsd(borrowedUsd)
  const collateralAmount = morphoData?.collateralUnderlying
    ? Number(morphoData.collateralUnderlying.amountFormatted)
    : null
  const collateralUsdValue =
    morphoData?.collateralUnderlying?.symbol === "wstETH" && collateralAmount !== null && !Number.isNaN(collateralAmount)
      ? collateralAmount * WSTETH_USD_PRICE
      : null
  const baseIbkrTotalUsd = baseIbkrPositions.reduce((sum, item) => sum + item.baseValueUsd, 0)
  const targetIbkrPositionUsd = Math.max(TARGET_TOTAL_ASSETS_USD - (collateralUsdValue ?? 0), 0)
  const ibkrScale = baseIbkrTotalUsd > 0 ? targetIbkrPositionUsd / baseIbkrTotalUsd : 0
  const ibkrPositions = baseIbkrPositions.map((item) => ({
    asset: item.asset,
    valueUsd: item.baseValueUsd * ibkrScale,
    nativeLabel: `${formatTokenAmount(String(item.baseShares * ibkrScale), 2)} shares`,
  }))
  const ibkrPositionUsd = ibkrPositions.reduce((sum, item) => sum + item.valueUsd, 0)
  const totalAssetsValueUsd = (collateralUsdValue ?? 0) + ibkrPositionUsd
  const accountValueUsd = totalAssetsValueUsd - borrowedUsd
  const liveHealthFactor = borrowedUsd > 0 ? totalAssetsValueUsd / borrowedUsd : 0
  const portfolioData = [
    { date: "Nov", total: totalAssetsValueUsd * 0.68 },
    { date: "Dec", total: totalAssetsValueUsd * 0.79 },
    { date: "Jan", total: totalAssetsValueUsd * 0.72 },
    { date: "Feb", total: totalAssetsValueUsd * 0.86 },
    { date: "Mar", total: totalAssetsValueUsd },
  ]

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {liveHealthFactor < 1.5 ? (
          <MarginCallBanner type="critical" healthFactor={liveHealthFactor} />
        ) : liveHealthFactor < 2 ? (
          <MarginCallBanner type="warning" healthFactor={liveHealthFactor} />
        ) : null}

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Overview of your unified portfolio</p>
          </div>
          <Button variant="outline" size="sm" onClick={loadMorphoPosition} disabled={morphoLoading}>
            <RefreshCw className="w-4 h-4 mr-2" />
            {morphoLoading ? "Syncing..." : "Sync"}
          </Button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Total Assets Value"
            value={formatUsd(totalAssetsValueUsd)}
            icon={Wallet}
          />
          <MetricCard
            title="Borrowed"
            value={borrowedMetricValue}
            subtitle={morphoData?.position ? `${morphoData.loanToken.symbol} · Morpho live` : "Fallback"}
            icon={CreditCard}
          />
          <MetricCard
            title="Account Value"
            value={formatUsd(accountValueUsd)}
            icon={TrendingUp}
          />
          <HealthFactor
            value={liveHealthFactor}
            liquidationThreshold={1.2}
          />
        </div>

        {/* Portfolio Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Crypto Collateral */}
          <DashboardPositionCard
            title="Crypto Collateral"
            headerUsd={collateralUsdValue !== null ? formatUsd(collateralUsdValue) : "—"}
          >
            {morphoData?.position ? (
              morphoData.collateralUnderlying ? (
                <PositionRow
                  isLast
                  usdFormatted={
                    collateralUsdValue !== null ? formatUsd(collateralUsdValue) : "—"
                  }
                  nativeFormatted={`${formatTokenAmount(morphoData.collateralUnderlying.amountFormatted, 3)} ${morphoData.collateralUnderlying.symbol}`}
                />
              ) : (
                <PositionRow isLast usdFormatted="—" nativeFormatted="Underlying unavailable" />
              )
            ) : (
              <p className="text-sm text-muted-foreground py-2">Waiting for live collateral data...</p>
            )}
          </DashboardPositionCard>

          {/* Borrow */}
          <DashboardPositionCard title="Borrow" headerUsd={formatUsd(borrowedUsd)}>
            <PositionRow
              isLast
              label={morphoData?.loanToken.symbol ?? "USDC"}
              leading={
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                  <span className="text-xs font-medium text-foreground">
                    {morphoData?.loanToken.symbol ?? "USDC"}
                  </span>
                </div>
              }
              usdFormatted={formatUsd(borrowedUsd)}
              nativeFormatted={
                morphoData?.position
                  ? `${formatTokenAmount(morphoData.position.borrowAssetsFormatted, 2)} ${morphoData.loanToken.symbol}`
                  : "—"
              }
            />
          </DashboardPositionCard>

          {/* Broker Exposure */}
          <DashboardPositionCard title="IBRK position" headerUsd={formatUsd(ibkrPositionUsd)}>
            {ibkrPositions.map((item, index) => (
              <PositionRow
                key={item.asset}
                label={item.asset}
                usdFormatted={formatUsd(item.valueUsd)}
                nativeFormatted={item.nativeLabel}
                isLast={index === ibkrPositions.length - 1}
              />
            ))}
          </DashboardPositionCard>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => setCurrentPage('portfolio')}>
            <Plus className="w-4 h-4 mr-2" />
            Deposit Collateral
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => setCurrentPage('borrow')}>
            <CreditCard className="w-4 h-4 mr-2" />
            Borrow USDC
          </Button>
          <Button variant="outline" onClick={() => setCurrentPage('broker')}>
            <ArrowUpRight className="w-4 h-4 mr-2" />
            Go to Broker
          </Button>
          <Button variant="outline" onClick={() => setCurrentPage('borrow')}>
            Repay
          </Button>
        </div>

        {/* Portfolio Chart */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-foreground">Toal Assets Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={portfolioData}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} tickFormatter={(value) => `$${value / 1000}k`} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'var(--foreground)' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="total"
                    stroke="var(--chart-1)"
                    fillOpacity={1}
                    fill="url(#colorTotal)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
