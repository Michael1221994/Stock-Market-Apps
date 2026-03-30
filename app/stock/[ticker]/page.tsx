'use client'

import { useParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, TrendingUp, Calendar, DollarSign, BarChart3 } from 'lucide-react'
import Link from 'next/link'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface DividendRecord {
  id: string
  cash_amount: number
  pay_date: string
  ex_dividend_date: string
  declaration_date: string
  frequency: number
  dividend_type: string
  record_date: string
}

export default function StockDetailPage() {
  const params = useParams()
  const ticker = (params.ticker as string).toUpperCase()

  const [dividends, setDividends] = useState<DividendRecord[]>([])
  const [allDividends, setAllDividends] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    fetchStockData()
  }, [ticker])

  const fetchStockData = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/dividends')
      const result = await response.json()
      if (result.success) {
        const stockDividends = result.data.filter(
          (d: DividendRecord) => d.ticker === ticker
        )
        setDividends(stockDividends)
        setAllDividends(result.data)
      }
    } catch (error) {
      console.error('Failed to fetch data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!mounted) return null

  // Calculate statistics
  const stats = {
    totalDividends: dividends.length,
    totalAmount: dividends.reduce((sum, d) => sum + d.cash_amount, 0),
    avgAmount: dividends.length > 0 ? dividends.reduce((sum, d) => sum + d.cash_amount, 0) / dividends.length : 0,
    lastPayment: dividends.length > 0 ? new Date(dividends[0].pay_date) : null,
    frequency: dividends.length > 0 ? dividends[0].frequency : 0,
  }

  // Chart data
  const chartData = dividends
    .sort((a, b) => new Date(a.pay_date).getTime() - new Date(b.pay_date).getTime())
    .map(d => ({
      date: new Date(d.pay_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      amount: d.cash_amount,
      fullDate: d.pay_date,
    }))

  // Industry stats
  const industryAvg = allDividends.length > 0
    ? allDividends.reduce((sum, d) => sum + d.cash_amount, 0) / allDividends.length
    : 0

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/stocks" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <ArrowLeft className="h-5 w-5" />
            <span className="text-lg font-semibold">Back to Stocks</span>
          </Link>
          <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {ticker}
          </div>
          <div className="w-32" />
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12 animate-slide-up">
          <h1 className="text-5xl font-bold text-foreground mb-2">{ticker}</h1>
          <p className="text-xl text-foreground/60">Comprehensive Dividend Analysis</p>
        </div>

        {/* Key Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            {
              label: 'Total Dividends',
              value: stats.totalDividends.toString(),
              icon: TrendingUp,
              color: 'from-primary to-primary/50'
            },
            {
              label: 'Total Amount',
              value: `$${stats.totalAmount.toFixed(2)}`,
              icon: DollarSign,
              color: 'from-accent to-accent/50'
            },
            {
              label: 'Average Payment',
              value: `$${stats.avgAmount.toFixed(2)}`,
              icon: Calendar,
              color: 'from-secondary to-secondary/50'
            },
            {
              label: 'Annual Frequency',
              value: `${stats.frequency}x`,
              icon: BarChart3,
              color: 'from-primary to-accent'
            }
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

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {/* Chart */}
          <div className="lg:col-span-2 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Dividend Payment History</h3>
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 202)" />
                    <XAxis dataKey="date" stroke="oklch(0.55 0.05 202)" />
                    <YAxis stroke="oklch(0.55 0.05 202)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'oklch(1 0 0)',
                        border: '1px solid oklch(0.92 0.01 202)',
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                      }}
                      formatter={(value: any) => `$${value.toFixed(2)}`}
                    />
                    <Line
                      type="monotone"
                      dataKey="amount"
                      stroke="oklch(0.45 0.22 202)"
                      dot={{ fill: 'oklch(0.45 0.22 202)', r: 5 }}
                      activeDot={{ r: 7 }}
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-64 flex items-center justify-center text-foreground/60">
                  No dividend data available
                </div>
              )}
            </Card>
          </div>

          {/* Quick Stats */}
          <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.5s' }}>
            <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5">
              <p className="text-sm text-foreground/60 mb-2">Last Payment</p>
              <p className="text-xl font-bold text-foreground">
                {stats.lastPayment ? formatDate(stats.lastPayment.toISOString()) : 'N/A'}
              </p>
            </Card>
            <Card className="p-6 bg-gradient-to-br from-accent/10 to-accent/5">
              <p className="text-sm text-foreground/60 mb-2">vs Market Average</p>
              <p className="text-xl font-bold text-foreground">
                ${(stats.avgAmount - industryAvg).toFixed(2)}
              </p>
              <p className="text-xs text-foreground/60 mt-1">
                {stats.avgAmount > industryAvg ? '📈 Above average' : '📉 Below average'}
              </p>
            </Card>
            <Card className="p-6 bg-gradient-to-br from-secondary/10 to-secondary/5">
              <p className="text-sm text-foreground/60 mb-2">Dividend Type</p>
              <p className="text-lg font-bold text-foreground">
                {dividends[0]?.dividend_type || 'N/A'}
              </p>
            </Card>
          </div>
        </div>

        {/* Recent Dividends Table */}
        {dividends.length > 0 && (
          <div className="animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Recent Dividend Records</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-foreground/80">Payment Date</th>
                      <th className="text-right py-3 px-4 font-semibold text-foreground/80">Amount</th>
                      <th className="text-center py-3 px-4 font-semibold text-foreground/80">Ex-Date</th>
                      <th className="text-center py-3 px-4 font-semibold text-foreground/80">Record Date</th>
                      <th className="text-center py-3 px-4 font-semibold text-foreground/80">Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dividends.map((div, idx) => (
                      <tr key={div.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors animate-fade-in" style={{ animationDelay: `${idx * 0.05}s` }}>
                        <td className="py-3 px-4 font-semibold">{formatDate(div.pay_date)}</td>
                        <td className="text-right py-3 px-4 font-bold text-primary">${div.cash_amount.toFixed(2)}</td>
                        <td className="text-center py-3 px-4">{formatDate(div.ex_dividend_date)}</td>
                        <td className="text-center py-3 px-4">{formatDate(div.record_date)}</td>
                        <td className="text-center py-3 px-4">
                          <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold">
                            {div.dividend_type}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {/* No Data Message */}
        {dividends.length === 0 && !loading && (
          <div className="text-center py-16">
            <p className="text-foreground/60 text-lg">No dividend records found for {ticker}</p>
          </div>
        )}
      </div>
    </div>
  )
}
