'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

interface Dividend {
  id: string
  ticker: string
  cash_amount: number
  currency: string
  frequency: number
  pay_date?: string | Date
  ex_dividend_date?: string | Date
  declaration_date?: string | Date
  dividend_type?: string
  record_date?: string | Date
}

interface DividendChartProps {
  dividends: Dividend[]
}

export default function DividendChart({ dividends }: DividendChartProps) {
  // Process data for frequency distribution
  const frequencyData = dividends.reduce((acc: any, d) => {
    const existing = acc.find((item: any) => item.frequency === d.frequency)
    if (existing) {
      existing.count += 1
      existing.amount += d.cash_amount
    } else {
      acc.push({
        frequency: d.frequency,
        count: 1,
        amount: d.cash_amount,
        name: `${d.frequency}x/Year`
      })
    }
    return acc
  }, []).sort((a: any, b: any) => a.frequency - b.frequency)

  const COLORS = [
    'oklch(0.45 0.22 202)',   // primary
    'oklch(0.62 0.25 42)',    // accent
    'oklch(0.68 0.2 56)',     // secondary
    'oklch(0.52 0.25 270)',   // other1
    'oklch(0.55 0.22 195)',   // other2
  ]

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={frequencyData}>
        <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 202)" />
        <XAxis dataKey="name" stroke="oklch(0.55 0.05 202)" />
        <YAxis stroke="oklch(0.55 0.05 202)" />
        <Tooltip 
          contentStyle={{
            backgroundColor: 'oklch(1 0 0)',
            border: '1px solid oklch(0.92 0.01 202)',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
          }}
          formatter={(value: any) => value.toFixed(2)}
        />
        <Legend />
        <Bar dataKey="count" fill="oklch(0.45 0.22 202)" radius={[8, 8, 0, 0]} />
        <Bar dataKey="amount" fill="oklch(0.62 0.25 42)" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
