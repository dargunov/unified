"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useApp } from "@/lib/app-context"
import { Plus, Minus, ArrowUpRight, TrendingUp, TrendingDown } from "lucide-react"

const cryptoCollateral = [
  { asset: 'BTC', amount: '0.5', value: '$21,500', ltv: '60%', liquidationPrice: '$28,000' },
  { asset: 'ETH', amount: '10', value: '$18,200', ltv: '65%', liquidationPrice: '$1,400' },
]

const borrowedAssets = {
  amount: '$15,000',
  asset: 'USDC',
  rate: '4.2%',
  accrued: '$52.50',
}

const brokerPositions = [
  { asset: 'TSLA', size: '10', value: '$2,450', pnl: '+$245', pnlPercent: '+11.1%', positive: true },
  { asset: 'AAPL', size: '25', value: '$4,500', pnl: '+$180', pnlPercent: '+4.2%', positive: true },
  { asset: 'T-Bill 3M', size: '$5,000', value: '$5,050', pnl: '+$50', pnlPercent: '+1.0%', positive: true },
]

export function PortfolioContent() {
  const { setCurrentPage } = useApp()

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Portfolio</h1>
          <p className="text-sm text-muted-foreground">Manage your collateral, loans, and broker positions</p>
        </div>

        {/* Crypto Collateral */}
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-medium text-foreground">Crypto Collateral</CardTitle>
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Add Collateral
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground">Asset</TableHead>
                  <TableHead className="text-muted-foreground">Amount</TableHead>
                  <TableHead className="text-muted-foreground">Value</TableHead>
                  <TableHead className="text-muted-foreground">LTV</TableHead>
                  <TableHead className="text-muted-foreground">Liquidation Price</TableHead>
                  <TableHead className="text-muted-foreground text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cryptoCollateral.map((item) => (
                  <TableRow key={item.asset} className="border-border">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                          <span className="text-xs font-medium text-foreground">{item.asset}</span>
                        </div>
                        <span className="font-medium text-foreground">{item.asset}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-foreground">{item.amount}</TableCell>
                    <TableCell className="text-foreground">{item.value}</TableCell>
                    <TableCell className="text-foreground">{item.ltv}</TableCell>
                    <TableCell className="text-foreground">{item.liquidationPrice}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm">
                          <Plus className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Minus className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Borrow */}
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-medium text-foreground">Borrow</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-secondary/50 rounded-lg p-4">
                <div className="text-sm text-muted-foreground mb-1">Borrowed</div>
                <div className="text-xl font-semibold text-foreground">{borrowedAssets.amount}</div>
                <div className="text-xs text-muted-foreground">{borrowedAssets.asset}</div>
              </div>
              <div className="bg-secondary/50 rounded-lg p-4">
                <div className="text-sm text-muted-foreground mb-1">Interest Rate</div>
                <div className="text-xl font-semibold text-foreground">{borrowedAssets.rate}</div>
                <div className="text-xs text-muted-foreground">APR</div>
              </div>
              <div className="bg-secondary/50 rounded-lg p-4">
                <div className="text-sm text-muted-foreground mb-1">Accrued Interest</div>
                <div className="text-xl font-semibold text-foreground">{borrowedAssets.accrued}</div>
                <div className="text-xs text-muted-foreground">This month</div>
              </div>
              <div className="bg-secondary/50 rounded-lg p-4">
                <div className="text-sm text-muted-foreground mb-1">Protocol</div>
                <div className="text-xl font-semibold text-foreground">Morpho</div>
                <div className="text-xs text-[var(--success)]">Connected</div>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setCurrentPage('borrow')}>
                Repay
              </Button>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => setCurrentPage('borrow')}>
                Increase Borrow
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Broker Exposure */}
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-medium text-foreground">Broker Exposure</CardTitle>
            <Button variant="outline" size="sm" onClick={() => setCurrentPage('broker')}>
              <ArrowUpRight className="w-4 h-4 mr-2" />
              Manage in Broker
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground">Asset</TableHead>
                  <TableHead className="text-muted-foreground">Size</TableHead>
                  <TableHead className="text-muted-foreground">Value</TableHead>
                  <TableHead className="text-muted-foreground text-right">PnL</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {brokerPositions.map((position) => (
                  <TableRow key={position.asset} className="border-border">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                          <span className="text-xs font-medium text-foreground">{position.asset.slice(0, 2)}</span>
                        </div>
                        <span className="font-medium text-foreground">{position.asset}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-foreground">{position.size}</TableCell>
                    <TableCell className="text-foreground">{position.value}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        {position.positive ? (
                          <TrendingUp className="w-4 h-4 text-[var(--success)]" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-[var(--danger)]" />
                        )}
                        <span className={position.positive ? "text-[var(--success)]" : "text-[var(--danger)]"}>
                          {position.pnl} ({position.pnlPercent})
                        </span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
