'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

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

interface DividendTableProps {
  dividends: Dividend[]
}

export default function DividendTable({ dividends }: DividendTableProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' }>({
    key: 'pay_date',
    direction: 'desc'
  })

  const sortedDividends = [...dividends].sort((a, b) => {
    const aValue = a[sortConfig.key as keyof Dividend]
    const bValue = b[sortConfig.key as keyof Dividend]

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortConfig.direction === 'asc' 
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue)
    }

    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortConfig.direction === 'asc'
        ? aValue - bValue
        : bValue - aValue
    }

    return 0
  })

  const handleSort = (key: string) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc'
    }))
  }

  const formatDate = (dateString: string | Date) => {
    if (!dateString) return 'N/A'
    const date = typeof dateString === 'string' ? new Date(dateString) : dateString
    if (isNaN(date.getTime())) return 'N/A'
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (dividends.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-foreground/60">No dividends found. Try adjusting your search filters.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 font-semibold text-foreground/80">
              <button
                onClick={() => handleSort('ticker')}
                className="flex items-center gap-2 hover:text-foreground transition-colors"
              >
                Ticker
                {sortConfig.key === 'ticker' && (
                  sortConfig.direction === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </th>
            <th className="text-right py-3 px-4 font-semibold text-foreground/80">
              <button
                onClick={() => handleSort('cash_amount')}
                className="flex items-center justify-end gap-2 hover:text-foreground transition-colors w-full"
              >
                Amount
                {sortConfig.key === 'cash_amount' && (
                  sortConfig.direction === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </th>
            <th className="text-right py-3 px-4 font-semibold text-foreground/80">
              <button
                onClick={() => handleSort('pay_date')}
                className="flex items-center justify-end gap-2 hover:text-foreground transition-colors w-full"
              >
                Pay Date
                {sortConfig.key === 'pay_date' && (
                  sortConfig.direction === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </th>
            <th className="text-right py-3 px-4 font-semibold text-foreground/80">
              <button
                onClick={() => handleSort('frequency')}
                className="flex items-center justify-end gap-2 hover:text-foreground transition-colors w-full"
              >
                Frequency
                {sortConfig.key === 'frequency' && (
                  sortConfig.direction === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </th>
            <th className="text-center py-3 px-4 font-semibold text-foreground/80">Type</th>
            <th className="text-center py-3 px-4 font-semibold text-foreground/80">Details</th>
          </tr>
        </thead>
        <tbody>
          {sortedDividends.map((dividend, idx) => (
            <>
              <tr key={dividend.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors animate-fade-in" style={{ animationDelay: `${idx * 0.05}s` }}>
                <td className="py-3 px-4">
                  <span className="font-semibold text-foreground">{dividend.ticker}</span>
                </td>
                <td className="text-right py-3 px-4">
                  <span className="text-foreground font-semibold">${dividend.cash_amount.toFixed(2)}</span>
                </td>
                <td className="text-right py-3 px-4 text-foreground/70">
                  {formatDate(dividend.pay_date)}
                </td>
                <td className="text-right py-3 px-4">
                  <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold">
                    {dividend.frequency}x/yr
                  </span>
                </td>
                <td className="text-center py-3 px-4">
                  <span className="px-2 py-1 bg-accent/10 text-accent rounded-full text-xs font-semibold">
                    {dividend.dividend_type}
                  </span>
                </td>
                <td className="text-center py-3 px-4">
                  <button
                    onClick={() => setExpandedId(expandedId === dividend.id ? null : dividend.id)}
                    className="text-primary hover:text-primary/80 transition-colors"
                  >
                    {expandedId === dividend.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                </td>
              </tr>
              {expandedId === dividend.id && (
                <tr className="bg-muted/20 border-b border-border/50 animate-slide-down">
                  <td colSpan={6} className="py-4 px-4">
                    <div className="grid md:grid-cols-3 gap-6">
                      <div>
                        <p className="text-xs text-foreground/60 mb-1">Ex-Dividend Date</p>
                        <p className="font-semibold text-foreground">{formatDate(dividend.ex_dividend_date)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-foreground/60 mb-1">Record Date</p>
                        <p className="font-semibold text-foreground">{formatDate(dividend.record_date)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-foreground/60 mb-1">Declaration Date</p>
                        <p className="font-semibold text-foreground">{formatDate(dividend.declaration_date)}</p>
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>
    </div>
  )
}
