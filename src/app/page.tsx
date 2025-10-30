'use client'

import { SignInButton, SignedIn, SignedOut } from '@clerk/nextjs'
import Link from 'next/link'
import {
  MessageCircle,
  Zap,
  Shield,
  Users,
  Video,
  Bell,
  ArrowRight,
  Sparkles,
  Check,
  Globe
} from 'lucide-react'

export default function Home() {
  const features = [
    {
      icon: MessageCircle,
      title: 'Real-time Messaging',
      description: 'Send and receive messages instantly with lightning-fast delivery',
      color: 'text-blue-500'
    },
    {
      icon: Video,
      title: 'Video & Voice Calls',
      description: 'Connect face-to-face with crystal-clear video and audio quality',
      color: 'text-purple-500'
    },
    {
      icon: Users,
      title: 'Group Chats',
      description: 'Create groups and collaborate with friends, family, or teams',
      color: 'text-green-500'
    },
    {
      icon: Shield,
      title: 'End-to-End Encryption',
      description: 'Your conversations are secure and private with advanced encryption',
      color: 'text-red-500'
    },
    {
      icon: Bell,
      title: 'Smart Notifications',
      description: 'Stay updated with customizable notifications that matter to you',
      color: 'text-yellow-500'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Optimized performance ensures smooth chatting experience',
      color: 'text-orange-500'
    }
  ]

  const stats = [
    { value: '10M+', label: 'Active Users' },
    { value: '50M+', label: 'Messages Daily' },
    { value: '150+', label: 'Countries' },
    { value: '99.9%', label: 'Uptime' }
  ]

  return (
    <main className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/30">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container relative mx-auto px-4 py-20 lg:py-32">
          <div className="mx-auto max-w-4xl text-center">
            {/* Badge */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary animate-in">
              <Sparkles className="h-4 w-4" />
              <span>Launching AaoMilo 2.0</span>
            </div>

            {/* Headline */}
            <h1 className="mb-6 text-5xl font-bold tracking-tight lg:text-7xl">
              Connect, Chat, and
              <span className="text-gradient block mt-2">Collaborate Seamlessly</span>
            </h1>

            {/* Subheadline */}
            <p className="mb-10 text-lg text-muted-foreground lg:text-xl max-w-2xl mx-auto">
              Experience the next generation of messaging. Fast, secure, and beautiful.
              Stay connected with the people who matter most.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <SignedOut>
                <SignInButton mode="modal">
                  <button className="btn group bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-xl hover:scale-105 active:scale-95 h-12 px-8 py-3 text-base shadow-lg transition-all duration-200">
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </button>
                </SignInButton>
              </SignedOut>
              <SignedIn>
                <Link href="/chat">
                  <button className="btn group bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-xl hover:scale-105 active:scale-95 h-12 px-8 py-3 text-base shadow-lg transition-all duration-200">
                    Open Chat
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </button>
                </Link>
              </SignedIn>
              <button className="btn bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:shadow-lg hover:scale-105 active:scale-95 h-12 px-8 py-3 text-base transition-all duration-200">
                Watch Demo
              </button>
            </div>

            {/* Social Proof */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                <span>Free forever plan</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="currentColor" className="text-background" />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="mb-2 text-4xl font-bold text-gradient lg:text-5xl">{stat.value}</div>
                <div className="text-sm text-muted-foreground lg:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/30 py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Globe className="h-4 w-4" />
              <span>Features</span>
            </div>
            <h2 className="mb-4 text-4xl font-bold tracking-tight lg:text-5xl">
              Everything you need to
              <span className="text-gradient block mt-2">stay connected</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Powerful features designed to make communication effortless and enjoyable
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="card group p-6 transition-all duration-300 hover:shadow-xl hover:scale-105 hover:-translate-y-1"
                >
                  <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 ${feature.color} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-t from-background via-background to-muted/30 py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="glass-strong mx-auto max-w-4xl rounded-2xl border p-12 text-center shadow-2xl">
            <h2 className="mb-4 text-4xl font-bold tracking-tight lg:text-5xl">
              Ready to start chatting?
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Join millions of users and experience the future of messaging today
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <SignedOut>
                <SignInButton mode="modal">
                  <button className="btn group bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-xl hover:scale-105 active:scale-95 h-12 px-8 py-3 text-base shadow-lg transition-all duration-200">
                    Get Started Now
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </button>
                </SignInButton>
              </SignedOut>
              <SignedIn>
                <Link href="/chat">
                  <button className="btn group bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-xl hover:scale-105 active:scale-95 h-12 px-8 py-3 text-base shadow-lg transition-all duration-200">
                    Start Chatting
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </button>
                </Link>
              </SignedIn>
              <Link href="/about">
                <button className="btn bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:shadow-lg hover:scale-105 active:scale-95 h-12 px-8 py-3 text-base transition-all duration-200">
                  Learn More
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <MessageCircle className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold">AaoMilo</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 AaoMilo. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-foreground transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">
                Terms
              </Link>
              <Link href="/contact" className="hover:text-foreground transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}