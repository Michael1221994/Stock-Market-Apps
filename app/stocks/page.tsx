'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, TrendingUp, TrendingDown, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import Link from 'next/link'

interface StockAnalytics {
  ticker: string
  dividendCount: number
  totalAmount: number
  averageAmount: number
  frequencies: Record<number, number>
  lastPayDate: string
  nextPayDate: string
}

export default function StocksPage() {
  const [dividends, setDividends] = useState<any[]>([])
  const [stocks, setStocks] = useState<StockAnalytics[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState<'ticker' | 'count' | 'amount'>('count')
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    fetchDividends()
  }, [])

  useEffect(() => {
    if (dividends.length > 0) {
      processStockData()
    }
  }, [dividends])

  const fetchDividends = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/dividends')
      const result = await response.json()
      if (result.success) {
        setDividends(result.data)
      }
    } catch (error) {
      console.error('Failed to fetch dividends:', error)
    } finally {
      setLoading(false)
    }
  }

  const processStockData = () => {
    const stockMap = new Map<string, any>()

    dividends.forEach(d => {
      if (!stockMap.has(d.ticker)) {
        stockMap.set(d.ticker, {
          ticker: d.ticker,
          dividendCount: 0,
          totalAmount: 0,
          averageAmount: 0,
          frequencies: {},
          payDates: [],
        })
      }

      const stock = stockMap.get(d.ticker)
      stock.dividendCount += 1
      stock.totalAmount += d.cash_amount
      stock.payDates.push(new Date(d.pay_date))
      stock.frequencies[d.frequency] = (stock.frequencies[d.frequency] || 0) + 1
    })

    const stocksArray = Array.from(stockMap.values()).map(stock => ({
      ...stock,
      averageAmount: stock.totalAmount / stock.dividendCount,
      lastPayDate: stock.payDates.length > 0 
        ? new Date(Math.max(...stock.payDates.map((d: Date) => d.getTime()))).toISOString()
        : '',
      nextPayDate: stock.payDates.length > 0
        ? new Date(Math.max(...stock.payDates.map((d: Date) => d.getTime()))).toISOString()
        : '',
    }))

    // Sort based on selection
    if (sortBy === 'ticker') {
      stocksArray.sort((a, b) => a.ticker.localeCompare(b.ticker))
    } else if (sortBy === 'count') {
      stocksArray.sort((a, b) => b.dividendCount - a.dividendCount)
    } else if (sortBy === 'amount') {
      stocksArray.sort((a, b) => b.totalAmount - a.totalAmount)
    }

    setStocks(stocksArray)
  }

  const filteredStocks = stocks.filter(s =>
    s.ticker.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <ArrowLeft className="h-5 w-5" />
            <span className="text-lg font-semibold">Back</span>
          </Link>
          <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Stock Analytics
          </div>
          <div className="w-32" />
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-4xl font-bold text-foreground mb-2">Stock Dividend Analytics</h1>
          <p className="text-foreground/60">Comprehensive dividend performance across all tracked stocks</p>
        </div>

        {/* Search and Sort */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="relative animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-foreground/40" />
            <Input
              placeholder="Search stocks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 py-6 text-base bg-white dark:bg-card"
            />
          </div>

          <div className="flex gap-2 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Button
              variant={sortBy === 'ticker' ? 'default' : 'outline'}
              onClick={() => setSortBy('ticker')}
              className="flex-1"
            >
              Ticker
            </Button>
            <Button
              variant={sortBy === 'count' ? 'default' : 'outline'}
              onClick={() => setSortBy('count')}
              className="flex-1"
            >
              Count
            </Button>
            <Button
              variant={sortBy === 'amount' ? 'default' : 'outline'}
              onClick={() => setSortBy('amount')}
              className="flex-1"
            >
              Amount
            </Button>
          </div>
        </div>

        {/* Stocks Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 bg-muted rounded-lg animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStocks.map((stock, idx) => (
              <Link key={stock.ticker} href={`/stock/${stock.ticker}`}>
              <Card
                className="p-6 hover:shadow-lg hover:shadow-primary/10 transition-smooth cursor-pointer group animate-scale-in h-full"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {stock.ticker}
                      </h3>
                      <p className="text-sm text-foreground/60">Equity Stock</p>
                    </div>
                    <TrendingUp className="h-6 w-6 text-primary/60 group-hover:text-primary transition-colors" />
                  </div>

                  {/* Stats */}
                  <div className="space-y-3 border-t border-border pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-foreground/60 text-sm">Dividends</span>
                      <span className="text-lg font-bold text-primary">{stock.dividendCount}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-foreground/60 text-sm">Total Amount</span>
                      <span className="text-lg font-bold text-accent">${stock.totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-foreground/60 text-sm">Avg Payment</span>
                      <span className="text-lg font-bold text-secondary">${stock.averageAmount.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Frequencies */}
                  <div className="border-t border-border pt-4">
                    <p className="text-sm text-foreground/60 mb-2">Payment Frequency</p>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(stock.frequencies).map(([freq, count]) => (
                        <span
                          key={freq}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold"
                        >
                          {freq}x/yr ({count})
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
              </Link>
            ))}
          </div>
        )}

        {filteredStocks.length === 0 && !loading && (
          <div className="text-center py-16">
            <p className="text-foreground/60 text-lg">No stocks found matching your search</p>
          </div>
        )}
      </div>
    </div>
  )
}
