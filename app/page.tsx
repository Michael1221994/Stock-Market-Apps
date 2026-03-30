'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, TrendingUp, BarChart3, Zap } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-accent/5">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border animate-slide-down">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-fade-in">
            EquityPulse
          </div>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#features" className="text-foreground/70 hover:text-foreground transition-smooth">Features</a>
            <a href="#dividends" className="text-foreground/70 hover:text-foreground transition-smooth">Dividends</a>
            <Link href="/dashboard" className="text-foreground/70 hover:text-foreground transition-smooth">Dashboard</Link>
            <Link href="/analytics" className="text-foreground/70 hover:text-foreground transition-smooth">Analytics</Link>
          </div>
          <Link href="/dashboard">
            <Button className="animate-scale-in" style={{ animationDelay: '0.2s' }}>
              Launch App <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4 animate-slide-up">
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground">
                Smart Stock Market Intelligence
              </h1>
              <p className="text-xl text-foreground/70 leading-relaxed">
                Real-time dividend tracking, advanced analytics, and intelligent portfolio management for the modern investor.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <Link href="/dashboard">
                <Button size="lg" className="w-full sm:w-auto">
                  Explore Dividends <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Learn More
              </Button>
            </div>

            <div className="flex gap-12 pt-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div>
                <div className="text-3xl font-bold text-primary">1M+</div>
                <div className="text-sm text-foreground/60">Dividends Tracked</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">50K+</div>
                <div className="text-sm text-foreground/60">Active Investors</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary">24/7</div>
                <div className="text-sm text-foreground/60">Real-time Updates</div>
              </div>
            </div>
          </div>

          {/* Hero Animation */}
          <div className="relative h-96 md:h-full hidden md:block">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-3xl animate-pulse" />
            <div className="relative h-full flex items-center justify-center">
              <div className="animate-float">
                <div className="relative w-64 h-64 bg-gradient-to-br from-primary/30 to-accent/30 rounded-2xl backdrop-blur-lg border border-primary/20 p-6 space-y-4">
                  <div className="h-8 bg-primary/20 rounded-lg animate-pulse" />
                  <div className="space-y-3">
                    <div className="h-3 bg-primary/20 rounded-lg w-3/4 animate-pulse" />
                    <div className="h-3 bg-primary/20 rounded-lg w-1/2 animate-pulse" />
                  </div>
                  <div className="pt-4 border-t border-primary/20">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-foreground">AAPL</span>
                      <span className="text-sm text-accent">+2.4%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4 animate-slide-up">Powerful Features</h2>
          <p className="text-xl text-foreground/60 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Everything you need to make intelligent investment decisions
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: TrendingUp,
              title: 'Real-time Tracking',
              description: 'Monitor dividend announcements as they happen with instant notifications'
            },
            {
              icon: BarChart3,
              title: 'Advanced Analytics',
              description: 'Deep insights into dividend trends, yields, and portfolio performance'
            },
            {
              icon: Zap,
              title: 'Smart Alerts',
              description: 'Customizable alerts for ex-dividend dates and payment updates'
            }
          ].map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="group relative p-8 bg-white dark:bg-card rounded-xl border border-border hover:border-primary/50 transition-smooth hover:shadow-lg hover:shadow-primary/10 animate-slide-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl opacity-0 group-hover:opacity-100 transition-smooth" />
                <div className="relative">
                  <Icon className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-foreground/60">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section id="dividends" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 p-12 md:p-16 text-center animate-scale-in">
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl font-bold text-foreground">Ready to Track Dividends Like a Pro?</h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Join thousands of investors using EquityPulse to maximize their dividend income
            </p>
            <Link href="/dashboard">
              <Button size="lg" className="mx-auto">
                Access Dashboard <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute -top-1/2 -right-1/2 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-20 py-12 bg-foreground/2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-foreground/60">
          <p>&copy; 2024 EquityPulse. Real-time stock intelligence platform.</p>
        </div>
      </footer>
    </div>
  )
}
