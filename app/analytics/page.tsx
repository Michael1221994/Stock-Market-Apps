'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter
} from 'recharts'

interface Dividend {
  id: string
  ticker: string
  cash_amount: number
  frequency: number
  pay_date: string
}

export default function AnalyticsPage() {
  const [dividends, setDividends] = useState<Dividend[]>([])
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    fetchDividends()
  }, [])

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

  if (!mounted) return null

  // Chart 1: Dividends by Ticker (Top 10)
  const tickerData = dividends
    .reduce((acc: any, d) => {
      const existing = acc.find((item: any) => item.ticker === d.ticker)
      if (existing) {
        existing.count += 1
        existing.amount += d.cash_amount
      } else {
        acc.push({ ticker: d.ticker, count: 1, amount: d.cash_amount })
      }
      return acc
    }, [])
    .sort((a: any, b: any) => b.amount - a.amount)
    .slice(0, 10)

  // Chart 2: Distribution by Frequency
  const frequencyData = dividends
    .reduce((acc: any, d) => {
      const existing = acc.find((item: any) => item.frequency === d.frequency)
      if (existing) {
        existing.count += 1
        existing.amount += d.cash_amount
      } else {
        acc.push({ frequency: d.frequency, count: 1, amount: d.cash_amount })
      }
      return acc
    }, [])
    .sort((a: any, b: any) => a.frequency - b.frequency)

  // Chart 3: Payment Distribution (Pie)
  const topStocks = dividends
    .reduce((acc: any, d) => {
      const existing = acc.find((item: any) => item.name === d.ticker)
      if (existing) {
        existing.value += d.cash_amount
      } else {
        acc.push({ name: d.ticker, value: d.cash_amount })
      }
      return acc
    }, [])
    .sort((a: any, b: any) => b.value - a.value)
    .slice(0, 8)

  // Chart 4: Payment Timeline (Last 30 records)
  const timelineData = dividends
    .sort((a, b) => new Date(b.pay_date).getTime() - new Date(a.pay_date).getTime())
    .slice(0, 30)
    .reverse()
    .map((d, idx) => ({
      date: new Date(d.pay_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      amount: d.cash_amount,
      index: idx,
    }))

  const COLORS = [
    'oklch(0.45 0.22 202)',
    'oklch(0.62 0.25 42)',
    'oklch(0.68 0.2 56)',
    'oklch(0.52 0.25 270)',
    'oklch(0.55 0.22 195)',
    'oklch(0.6 0.2 100)',
    'oklch(0.58 0.22 350)',
    'oklch(0.5 0.25 150)',
  ]

  // Stats
  const stats = {
    totalDividends: dividends.length,
    totalAmount: dividends.reduce((sum, d) => sum + d.cash_amount, 0),
    avgAmount: dividends.length > 0 ? dividends.reduce((sum, d) => sum + d.cash_amount, 0) / dividends.length : 0,
    maxAmount: Math.max(...dividends.map(d => d.cash_amount), 0),
    uniqueStocks: new Set(dividends.map(d => d.ticker)).size,
  }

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
            Market Analytics
          </div>
          <div className="w-32" />
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-4xl font-bold text-foreground mb-2">Market Analytics</h1>
          <p className="text-foreground/60">Deep insights into dividend distribution and market trends</p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-5 gap-4 mb-12">
          {[
            { label: 'Total Records', value: stats.totalDividends.toString() },
            { label: 'Total Amount', value: `$${stats.totalAmount.toFixed(0)}` },
            { label: 'Average', value: `$${stats.avgAmount.toFixed(2)}` },
            { label: 'Max Payment', value: `$${stats.maxAmount.toFixed(2)}` },
            { label: 'Unique Stocks', value: stats.uniqueStocks.toString() }
          ].map((metric, idx) => (
            <div
              key={idx}
              className="animate-slide-up"
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <Card className="p-4 bg-gradient-to-br from-card to-card/50 text-center hover:shadow-lg transition-smooth">
                <p className="text-foreground/60 text-sm mb-1">{metric.label}</p>
                <p className="text-2xl font-bold text-primary">{metric.value}</p>
              </Card>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-12">
          {/* Top Stocks by Amount */}
          <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Top 10 Stocks by Total Dividends</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={tickerData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 202)" />
                  <XAxis dataKey="ticker" stroke="oklch(0.55 0.05 202)" />
                  <YAxis stroke="oklch(0.55 0.05 202)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'oklch(1 0 0)',
                      border: '1px solid oklch(0.92 0.01 202)',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="amount" fill="oklch(0.45 0.22 202)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Dividend Distribution by Frequency */}
          <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Distribution by Frequency</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={frequencyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 202)" />
                  <XAxis dataKey="frequency" label={{ value: 'Times per Year', position: 'insideBottom', offset: -5 }} stroke="oklch(0.55 0.05 202)" />
                  <YAxis stroke="oklch(0.55 0.05 202)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'oklch(1 0 0)',
                      border: '1px solid oklch(0.92 0.01 202)',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="count" fill="oklch(0.45 0.22 202)" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="amount" fill="oklch(0.62 0.25 42)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Top Stocks Pie Chart */}
          <div className="animate-slide-up" style={{ animationDelay: '0.5s' }}>
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Portfolio Composition (Top 8)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={topStocks}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {topStocks.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'oklch(1 0 0)',
                      border: '1px solid oklch(0.92 0.01 202)',
                      borderRadius: '8px',
                    }}
                    formatter={(value: any) => `$${value.toFixed(2)}`}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Payment Timeline */}
          <div className="animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Recent Payment Timeline</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={timelineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 202)" />
                  <XAxis dataKey="date" stroke="oklch(0.55 0.05 202)" />
                  <YAxis stroke="oklch(0.55 0.05 202)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'oklch(1 0 0)',
                      border: '1px solid oklch(0.92 0.01 202)',
                      borderRadius: '8px',
                    }}
                    formatter={(value: any) => `$${value.toFixed(2)}`}
                  />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="oklch(0.45 0.22 202)"
                    dot={{ fill: 'oklch(0.45 0.22 202)', r: 4 }}
                    activeDot={{ r: 6 }}
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </div>

        {/* Insights Section */}
        <div className="grid md:grid-cols-3 gap-6 animate-slide-up" style={{ animationDelay: '0.7s' }}>
          {[
            {
              title: 'Most Active Stock',
              value: tickerData[0]?.ticker || 'N/A',
              subtitle: `${tickerData[0]?.count || 0} dividends`
            },
            {
              title: 'Highest Average Payout',
              value: (stats.maxAmount > 0 ? stats.maxAmount : 0).toFixed(2),
              subtitle: 'Per dividend'
            },
            {
              title: 'Market Diversity',
              value: stats.uniqueStocks.toString(),
              subtitle: 'Different stocks'
            }
          ].map((insight, idx) => (
            <Card key={idx} className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <p className="text-foreground/60 text-sm mb-2">{insight.title}</p>
              <p className="text-3xl font-bold text-foreground mb-1">{insight.value}</p>
              <p className="text-xs text-foreground/50">{insight.subtitle}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
