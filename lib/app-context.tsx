"use client"

import { createContext, useContext, useState, ReactNode } from 'react'

type WalletState = {
  connected: boolean
  address: string | null
  isWhitelisted: boolean
}

type AppContextType = {
  wallet: WalletState
  connectWallet: (provider: string) => void
  disconnectWallet: () => void
  currentPage: string
  setCurrentPage: (page: string) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [wallet, setWallet] = useState<WalletState>({
    connected: false,
    address: null,
    isWhitelisted: false,
  })
  const [currentPage, setCurrentPage] = useState('dashboard')

  const connectWallet = (provider: string) => {
    // Simulate wallet connection
    const mockAddress = `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`
    
    setWallet({
      connected: true,
      address: mockAddress,
      isWhitelisted: true,
    })
  }

  const disconnectWallet = () => {
    setWallet({
      connected: false,
      address: null,
      isWhitelisted: false,
    })
    setCurrentPage('dashboard')
  }

  return (
    <AppContext.Provider value={{ 
      wallet, 
      connectWallet, 
      disconnectWallet, 
      currentPage, 
      setCurrentPage 
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
