'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Search, TrendingUp, Calendar, DollarSign } from 'lucide-react'
import Link from 'next/link'
import DividendChart from '@/components/dividend-chart'
import DividendTable from '@/components/dividend-table'

interface Dividend {
  id: string
  ticker: string
  cash_amount: number
  currency: string
  pay_date: string | Date
  ex_dividend_date: string | Date
  declaration_date: string | Date
  dividend_type: string
  frequency: number
  record_date: string | Date
}

export default function Dashboard() {
  const [dividends, setDividends] = useState<Dividend[]>([])
  const [filteredDividends, setFilteredDividends] = useState<Dividend[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    fetchDividends()
  }, [])

  useEffect(() => {
    if (searchTerm === '') {
      setFilteredDividends(dividends)
    } else {
      setFilteredDividends(
        dividends.filter(d => 
          d.ticker.toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    }
  }, [searchTerm, dividends])

  const fetchDividends = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/dividends')
      const result = await response.json()
      if (result.success) {
        setDividends(result.data)
        setFilteredDividends(result.data)
      }
    } catch (error) {
      console.error('Failed to fetch dividends:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!mounted) return null

  // Calculate statistics
  const totalDividends = filteredDividends.length
  const totalAmount = filteredDividends.reduce((sum, d) => sum + d.cash_amount, 0)
  const avgAmount = totalAmount / (totalDividends || 1)
  const uniqueStocks = new Set(filteredDividends.map(d => d.ticker)).size

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <ArrowLeft className="h-5 w-5" />
            <span className="text-lg font-semibold">Back to Home</span>
          </Link>
          <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            EquityPulse Dashboard
          </div>
          <div className="flex gap-2">
            <Link href="/stocks">
              <Button variant="outline">Stocks</Button>
            </Link>
            <Link href="/analytics">
              <Button variant="outline">Analytics</Button>
            </Link>
            <Button variant="outline" onClick={fetchDividends} disabled={loading}>
              {loading ? 'Refreshing...' : 'Refresh'}
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total Dividends', value: totalDividends.toString(), icon: TrendingUp, color: 'from-primary to-primary/50' },
            { label: 'Total Amount', value: `$${totalAmount.toFixed(2)}`, icon: DollarSign, color: 'from-accent to-accent/50' },
            { label: 'Average Payment', value: `$${avgAmount.toFixed(2)}`, icon: Calendar, color: 'from-secondary to-secondary/50' },
            { label: 'Unique Stocks', value: uniqueStocks.toString(), icon: TrendingUp, color: 'from-primary to-accent' }
          ].map((stat, idx) => {
            const Icon = stat.icon
            return (
              <div
                key={idx}
                className="animate-slide-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <Card className="p-6 bg-gradient-to-br from-card to-card/50 hover:shadow-lg hover:shadow-primary/10 transition-smooth overflow-hidden relative group">
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-5 group-hover:opacity-10 transition-opacity`} />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-foreground/60 text-sm">{stat.label}</p>
                      <Icon className="h-5 w-5 text-primary/60" />
                    </div>
                    <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  </div>
                </Card>
              </div>
            )
          })}
        </div>

        {/* Search Section */}
        <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="relative">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-foreground/40" />
            <Input
              placeholder="Search by stock ticker (e.g., AAPL, MSFT)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 py-6 text-base bg-white dark:bg-card border-border hover:border-primary/50 transition-colors"
            />
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          <div className="lg:col-span-2 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Dividend Distribution by Frequency</h3>
              <DividendChart dividends={filteredDividends} />
            </Card>
          </div>

          {/* Quick Stats */}
          <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5">
              <p className="text-sm text-foreground/60 mb-2">Highest Payment</p>
              <p className="text-2xl font-bold text-foreground">
                ${Math.max(...filteredDividends.map(d => d.cash_amount), 0).toFixed(2)}
              </p>
            </Card>
            <Card className="p-6 bg-gradient-to-br from-accent/10 to-accent/5">
              <p className="text-sm text-foreground/60 mb-2">Most Active Stock</p>
              <p className="text-2xl font-bold text-foreground">
                {filteredDividends.length > 0 
                  ? Object.entries(
                      filteredDividends.reduce((acc: any, d) => {
                        acc[d.ticker] = (acc[d.ticker] || 0) + 1
                        return acc
                      }, {})
                    ).sort((a, b) => (b[1] as number) - (a[1] as number))[0][0]
                  : 'N/A'
                }
              </p>
            </Card>
            <Card className="p-6 bg-gradient-to-br from-secondary/10 to-secondary/5">
              <p className="text-sm text-foreground/60 mb-2">Currency</p>
              <p className="text-2xl font-bold text-foreground">
                {filteredDividends[0]?.currency || 'USD'}
              </p>
            </Card>
          </div>
        </div>

        {/* Dividends Table */}
        <div className="animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-6">All Dividends</h3>
            {loading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-12 bg-muted rounded-lg animate-pulse" />
                ))}
              </div>
            ) : (
              <DividendTable dividends={filteredDividends} />
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
