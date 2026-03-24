"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ArrowDownLeft, ArrowUpRight, Percent, AlertTriangle, CheckCircle, Clock, XCircle } from "lucide-react"

const activityHistory = [
  {
    id: 1,
    date: '2024-01-15 14:32',
    event: 'Deposit BTC',
    amount: '+0.5 BTC',
    value: '+$21,500',
    status: 'completed',
    type: 'deposit',
  },
  {
    id: 2,
    date: '2024-01-14 10:15',
    event: 'Borrow USDC',
    amount: '+$10,000',
    value: '',
    status: 'completed',
    type: 'borrow',
  },
  {
    id: 3,
    date: '2024-01-13 16:45',
    event: 'Interest Payment',
    amount: '-$52.50',
    value: '',
    status: 'completed',
    type: 'interest',
  },
  {
    id: 4,
    date: '2024-01-12 09:20',
    event: 'Deposit ETH',
    amount: '+10 ETH',
    value: '+$18,200',
    status: 'completed',
    type: 'deposit',
  },
  {
    id: 5,
    date: '2024-01-10 11:30',
    event: 'Borrow USDC',
    amount: '+$5,000',
    value: '',
    status: 'completed',
    type: 'borrow',
  },
  {
    id: 6,
    date: '2024-01-08 08:15',
    event: 'Broker Sync',
    amount: '',
    value: '$12,000',
    status: 'completed',
    type: 'sync',
  },
  {
    id: 7,
    date: '2024-01-05 15:00',
    event: 'Interest Payment',
    amount: '-$35.00',
    value: '',
    status: 'completed',
    type: 'interest',
  },
  {
    id: 8,
    date: '2024-01-03 12:00',
    event: 'Repay USDC',
    amount: '-$2,000',
    value: '',
    status: 'completed',
    type: 'repay',
  },
]

const getEventIcon = (type: string) => {
  switch (type) {
    case 'deposit':
      return <ArrowDownLeft className="w-4 h-4 text-[var(--success)]" />
    case 'borrow':
      return <ArrowUpRight className="w-4 h-4 text-primary" />
    case 'interest':
      return <Percent className="w-4 h-4 text-[var(--warning)]" />
    case 'liquidation':
      return <AlertTriangle className="w-4 h-4 text-[var(--danger)]" />
    case 'repay':
      return <ArrowDownLeft className="w-4 h-4 text-primary" />
    default:
      return <CheckCircle className="w-4 h-4 text-muted-foreground" />
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return <CheckCircle className="w-4 h-4 text-[var(--success)]" />
    case 'pending':
      return <Clock className="w-4 h-4 text-[var(--warning)]" />
    case 'failed':
      return <XCircle className="w-4 h-4 text-[var(--danger)]" />
    default:
      return null
  }
}

export function ActivityContent() {
  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Activity</h1>
          <p className="text-sm text-muted-foreground">View your transaction history</p>
        </div>

        {/* Activity Table */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-foreground">Transaction History</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground">Date</TableHead>
                  <TableHead className="text-muted-foreground">Event</TableHead>
                  <TableHead className="text-muted-foreground">Amount</TableHead>
                  <TableHead className="text-muted-foreground text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activityHistory.map((activity) => (
                  <TableRow key={activity.id} className="border-border">
                    <TableCell className="text-muted-foreground font-mono text-sm">
                      {activity.date}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                          {getEventIcon(activity.type)}
                        </div>
                        <span className="font-medium text-foreground">{activity.event}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className={`font-medium ${
                          activity.amount.startsWith('+') ? 'text-[var(--success)]' :
                          activity.amount.startsWith('-') ? 'text-[var(--danger)]' :
                          'text-foreground'
                        }`}>
                          {activity.amount || '-'}
                        </span>
                        {activity.value && (
                          <span className="text-xs text-muted-foreground">{activity.value}</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        {getStatusIcon(activity.status)}
                        <span className="text-sm text-muted-foreground capitalize">
                          {activity.status}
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
