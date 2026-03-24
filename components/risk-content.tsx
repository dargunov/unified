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
import { HealthFactor } from "@/components/health-factor"
import { AlertTriangle, Plus, Minus, TrendingDown } from "lucide-react"

const riskBreakdown = [
  { component: 'BTC Collateral', value: '$21,500', contribution: '+', type: 'positive' },
  { component: 'ETH Collateral', value: '$18,200', contribution: '+', type: 'positive' },
  { component: 'Broker Positions', value: '$12,000', contribution: '+', type: 'positive' },
  { component: 'USDC Debt', value: '$15,000', contribution: '-', type: 'negative' },
]

const scenarios = [
  { scenario: 'BTC -20%', healthFactor: '1.7', status: 'warning' },
  { scenario: 'BTC -40%', healthFactor: '1.3', status: 'danger' },
  { scenario: 'ETH -30%', healthFactor: '1.6', status: 'warning' },
  { scenario: 'Broker -15%', healthFactor: '1.9', status: 'safe' },
  { scenario: 'Market Crash (-50%)', healthFactor: '0.9', status: 'liquidation' },
]

export function RiskContent() {
  const { setCurrentPage } = useApp()

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Risk Management</h1>
          <p className="text-sm text-muted-foreground">Monitor and manage your portfolio risk</p>
        </div>

        {/* Health Factor */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HealthFactor
            value={2.1}
            liquidationThreshold={1.2}
            className="h-full"
          />
          
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-lg font-medium text-foreground">Health Factor Formula</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-secondary/50 rounded-lg p-4 font-mono text-sm text-center">
                <span className="text-muted-foreground">HF = </span>
                <span className="text-foreground">(Collateral + Broker) / Debt</span>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-lg font-semibold text-foreground">$51,700</div>
                  <div className="text-xs text-muted-foreground">Total Collateral</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-foreground">$15,000</div>
                  <div className="text-xs text-muted-foreground">Total Debt</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-[var(--success)]">3.45x</div>
                  <div className="text-xs text-muted-foreground">Collateral Ratio</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Risk Breakdown */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-foreground">Risk Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground">Component</TableHead>
                  <TableHead className="text-muted-foreground">Value</TableHead>
                  <TableHead className="text-muted-foreground text-right">Contribution</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {riskBreakdown.map((item) => (
                  <TableRow key={item.component} className="border-border">
                    <TableCell className="font-medium text-foreground">{item.component}</TableCell>
                    <TableCell className="text-foreground">{item.value}</TableCell>
                    <TableCell className="text-right">
                      <span className={item.type === 'positive' ? 'text-[var(--success)]' : 'text-[var(--danger)]'}>
                        {item.contribution}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Scenario Simulation */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-foreground">Scenario Simulation</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground">Scenario</TableHead>
                  <TableHead className="text-muted-foreground">Health Factor</TableHead>
                  <TableHead className="text-muted-foreground text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {scenarios.map((item) => (
                  <TableRow key={item.scenario} className="border-border">
                    <TableCell className="font-medium text-foreground">
                      <div className="flex items-center gap-2">
                        <TrendingDown className="w-4 h-4 text-muted-foreground" />
                        {item.scenario}
                      </div>
                    </TableCell>
                    <TableCell className={
                      item.status === 'safe' ? 'text-[var(--success)]' :
                      item.status === 'warning' ? 'text-[var(--warning)]' :
                      'text-[var(--danger)]'
                    }>
                      {item.healthFactor}
                    </TableCell>
                    <TableCell className="text-right">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.status === 'safe' ? 'bg-[var(--success)]/10 text-[var(--success)]' :
                        item.status === 'warning' ? 'bg-[var(--warning)]/10 text-[var(--warning)]' :
                        item.status === 'danger' ? 'bg-[var(--danger)]/10 text-[var(--danger)]' :
                        'bg-[var(--danger)]/20 text-[var(--danger)]'
                      }`}>
                        {item.status === 'liquidation' ? 'Liquidation' : 
                         item.status === 'safe' ? 'Safe' :
                         item.status === 'warning' ? 'At Risk' : 'Danger'}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Actions */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-foreground">Risk Mitigation Actions</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => setCurrentPage('portfolio')}>
              <Plus className="w-4 h-4 mr-2" />
              Add Collateral
            </Button>
            <Button variant="outline" onClick={() => setCurrentPage('borrow')}>
              <Minus className="w-4 h-4 mr-2" />
              Repay Loan
            </Button>
            <Button variant="outline" onClick={() => setCurrentPage('broker')}>
              Close Broker Positions
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
