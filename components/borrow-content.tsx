"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { useApp } from "@/lib/app-context"
import { ArrowLeft, AlertTriangle, Check } from "lucide-react"

const MAX_BORROW = 25000
const CURRENT_BORROW = 15000

export function BorrowContent() {
  const { setCurrentPage } = useApp()
  const [step, setStep] = useState<'amount' | 'confirm' | 'success'>('amount')
  const [amount, setAmount] = useState(5000)
  const [isRepay, setIsRepay] = useState(false)

  const availableToBorrow = MAX_BORROW - CURRENT_BORROW
  const healthFactorAfter = isRepay 
    ? 2.1 + (amount / 10000) * 0.5
    : 2.1 - (amount / 10000) * 0.3
  const liquidationPriceAfter = isRepay 
    ? 28000 - (amount / 10000) * 2000
    : 28000 + (amount / 10000) * 2000

  const handleConfirm = () => {
    setStep('success')
    setTimeout(() => {
      setCurrentPage('dashboard')
    }, 2000)
  }

  if (step === 'success') {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <Card className="w-full max-w-md bg-card border-border">
          <CardContent className="pt-6 text-center space-y-4">
            <div className="w-16 h-16 bg-[var(--success)]/10 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 text-[var(--success)]" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">
              {isRepay ? 'Repayment Successful' : 'Borrow Successful'}
            </h2>
            <p className="text-muted-foreground">
              {isRepay 
                ? `You have repaid $${amount.toLocaleString()} USDC`
                : `You have borrowed $${amount.toLocaleString()} USDC`
              }
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (step === 'confirm') {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <Card className="w-full max-w-md bg-card border-border">
          <CardHeader>
            <Button
              variant="ghost"
              size="sm"
              className="w-fit mb-2"
              onClick={() => setStep('amount')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <CardTitle className="text-xl text-foreground">
              {isRepay ? 'Confirm Repayment' : 'Confirm Borrow'}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Review the details before confirming
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-secondary/50 rounded-lg p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{isRepay ? 'Repay' : 'Borrow'}</span>
                <span className="font-medium text-foreground">${amount.toLocaleString()} USDC</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Interest Rate</span>
                <span className="font-medium text-foreground">4.2% APR</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Source</span>
                <span className="font-medium text-foreground">Morpho</span>
              </div>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Health Factor After</span>
                <span className={`font-medium ${healthFactorAfter >= 2 ? 'text-[var(--success)]' : healthFactorAfter >= 1.5 ? 'text-[var(--warning)]' : 'text-[var(--danger)]'}`}>
                  {healthFactorAfter.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Borrowed After</span>
                <span className="font-medium text-foreground">
                  ${(isRepay ? CURRENT_BORROW - amount : CURRENT_BORROW + amount).toLocaleString()}
                </span>
              </div>
            </div>

            {healthFactorAfter < 1.5 && (
              <div className="flex items-start gap-3 p-3 bg-[var(--warning)]/10 rounded-lg border border-[var(--warning)]/20">
                <AlertTriangle className="w-5 h-5 text-[var(--warning)] shrink-0 mt-0.5" />
                <div className="text-sm text-[var(--warning)]">
                  This transaction will lower your health factor significantly. Consider borrowing less.
                </div>
              </div>
            )}

            <Button 
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={handleConfirm}
            >
              {isRepay ? 'Confirm Repayment' : 'Confirm Borrow'}
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <Card className="w-full max-w-md bg-card border-border">
        <CardHeader>
          <Button
            variant="ghost"
            size="sm"
            className="w-fit mb-2"
            onClick={() => setCurrentPage('dashboard')}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <CardTitle className="text-xl text-foreground">
            {isRepay ? 'Repay USDC' : 'Borrow USDC'}
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            {isRepay 
              ? `Current debt: $${CURRENT_BORROW.toLocaleString()}`
              : `Available to borrow: $${availableToBorrow.toLocaleString()}`
            }
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Toggle */}
          <div className="flex bg-secondary rounded-lg p-1">
            <button
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                !isRepay ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
              onClick={() => setIsRepay(false)}
            >
              Borrow
            </button>
            <button
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                isRepay ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
              onClick={() => setIsRepay(true)}
            >
              Repay
            </button>
          </div>

          {/* Amount Input */}
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Amount</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Math.min(Number(e.target.value), isRepay ? CURRENT_BORROW : availableToBorrow))}
                className="pl-7 bg-secondary border-border text-foreground"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">USDC</span>
            </div>
          </div>

          {/* Slider */}
          <div className="space-y-2">
            <Slider
              value={[amount]}
              onValueChange={([value]) => setAmount(value)}
              max={isRepay ? CURRENT_BORROW : availableToBorrow}
              step={100}
              className="py-4"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          {/* Impact Preview */}
          <div className="bg-secondary/50 rounded-lg p-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Health Factor After</span>
              <span className={`font-medium ${healthFactorAfter >= 2 ? 'text-[var(--success)]' : healthFactorAfter >= 1.5 ? 'text-[var(--warning)]' : 'text-[var(--danger)]'}`}>
                {healthFactorAfter.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Liquidation Price (BTC)</span>
              <span className="font-medium text-foreground">${liquidationPriceAfter.toLocaleString()}</span>
            </div>
          </div>

          <Button 
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => setStep('confirm')}
            disabled={amount === 0}
          >
            Continue
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
