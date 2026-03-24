"use client"

import { AppProvider, useApp } from "@/lib/app-context"
import { ConnectWallet } from "@/components/connect-wallet"
import { WhitelistGate } from "@/components/whitelist-gate"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardContent } from "@/components/dashboard-content"
import { PortfolioContent } from "@/components/portfolio-content"
import { BorrowContent } from "@/components/borrow-content"
import { BrokerContent } from "@/components/broker-content"
import { RiskContent } from "@/components/risk-content"
import { ActivityContent } from "@/components/activity-content"
import { SettingsContent } from "@/components/settings-content"

function AppContent() {
  const { wallet, currentPage } = useApp()

  // Not connected - show connect wallet
  if (!wallet.connected) {
    return <ConnectWallet />
  }

  // Connected but not whitelisted - show whitelist gate
  if (!wallet.isWhitelisted) {
    return <WhitelistGate />
  }

  // Connected and whitelisted - show dashboard
  const renderContent = () => {
    switch (currentPage) {
      case 'portfolio':
        return <PortfolioContent />
      case 'borrow':
        return <BorrowContent />
      case 'broker':
        return <BrokerContent />
      case 'risk':
        return <RiskContent />
      case 'activity':
        return <ActivityContent />
      case 'settings':
        return <SettingsContent />
      default:
        return <DashboardContent />
    }
  }

  return (
    <div className="flex h-screen">
      <DashboardSidebar />
      {renderContent()}
    </div>
  )
}

export default function Page() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
