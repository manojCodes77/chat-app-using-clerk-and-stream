'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { SignInButton, SignedIn, SignedOut } from '@clerk/nextjs'
import {
  MessageSquare,
  TrendingUp,
  Users,
  Clock,
  Search,
  Plus,
  Filter,
  Pin,
  Lock,
  CheckCircle2,
  Eye,
  MessageCircleMore,
  Flame,
  Star,
  Award,
  ArrowUpRight,
  Calendar,
  Tag,
  MoreVertical
} from 'lucide-react'

export default function Forums() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Topics', icon: MessageSquare, count: 1247, color: 'text-blue-500' },
    { id: 'general', name: 'General Chat', icon: MessageCircleMore, count: 523, color: 'text-purple-500' },
    { id: 'help', name: 'Help & Support', icon: CheckCircle2, count: 189, color: 'text-green-500' },
    { id: 'features', name: 'Feature Requests', icon: Star, count: 98, color: 'text-yellow-500' },
    { id: 'announcements', name: 'Announcements', icon: Award, count: 34, color: 'text-red-500' },
    { id: 'feedback', name: 'Feedback', icon: MessageSquare, count: 156, color: 'text-orange-500' }
  ]

  const trendingTopics = [
    {
      id: 1,
      title: 'New Video Calling Feature Released! 🎉',
      author: 'Sarah Johnson',
      authorAvatar: 'SJ',
      category: 'announcements',
      isPinned: true,
      isLocked: false,
      replies: 248,
      views: 5234,
      likes: 892,
      lastActivity: '2 hours ago',
      tags: ['announcement', 'feature', 'video']
    },
    {
      id: 2,
      title: 'How to set up end-to-end encryption?',
      author: 'Mike Chen',
      authorAvatar: 'MC',
      category: 'help',
      isPinned: false,
      isLocked: false,
      replies: 45,
      views: 1289,
      likes: 123,
      lastActivity: '5 hours ago',
      tags: ['security', 'encryption', 'help']
    },
    {
      id: 3,
      title: 'Feature Request: Dark Mode Customization',
      author: 'Emily Davis',
      authorAvatar: 'ED',
      category: 'features',
      isPinned: false,
      isLocked: false,
      replies: 167,
      views: 3421,
      likes: 456,
      lastActivity: '1 day ago',
      tags: ['feature-request', 'ui', 'dark-mode']
    },
    {
      id: 4,
      title: 'Best practices for group chat management',
      author: 'Alex Kumar',
      authorAvatar: 'AK',
      category: 'general',
      isPinned: false,
      isLocked: false,
      replies: 89,
      views: 2145,
      likes: 234,
      lastActivity: '2 days ago',
      tags: ['groups', 'tips', 'management']
    },
    {
      id: 5,
      title: 'App crashing on iOS - Need Help!',
      author: 'Jessica Lee',
      authorAvatar: 'JL',
      category: 'help',
      isPinned: false,
      isLocked: false,
      replies: 23,
      views: 567,
      likes: 34,
      lastActivity: '3 hours ago',
      tags: ['bug', 'ios', 'help']
    },
    {
      id: 6,
      title: 'Community Guidelines Update',
      author: 'Admin Team',
      authorAvatar: 'AT',
      category: 'announcements',
      isPinned: true,
      isLocked: true,
      replies: 12,
      views: 8934,
      likes: 567,
      lastActivity: '1 week ago',
      tags: ['announcement', 'guidelines']
    },
    {
      id: 7,
      title: 'Share your favorite chat customizations!',
      author: 'Tom Anderson',
      authorAvatar: 'TA',
      category: 'general',
      isPinned: false,
      isLocked: false,
      replies: 312,
      views: 4567,
      likes: 678,
      lastActivity: '4 hours ago',
      tags: ['customization', 'themes', 'community']
    },
    {
      id: 8,
      title: 'Feedback on the new notification system',
      author: 'Rachel Green',
      authorAvatar: 'RG',
      category: 'feedback',
      isPinned: false,
      isLocked: false,
      replies: 78,
      views: 1823,
      likes: 145,
      lastActivity: '6 hours ago',
      tags: ['feedback', 'notifications']
    }
  ]

  const stats = [
    { label: 'Total Topics', value: '1,247', icon: MessageSquare, color: 'text-blue-500' },
    { label: 'Active Users', value: '8,942', icon: Users, color: 'text-green-500' },
    { label: 'Today\'s Posts', value: '234', icon: TrendingUp, color: 'text-orange-500' },
    { label: 'Total Views', value: '2.4M', icon: Eye, color: 'text-purple-500' }
  ]

  const filteredTopics = trendingTopics.filter(topic => {
    const matchesCategory = selectedCategory === 'all' || topic.category === selectedCategory
    const matchesSearch = topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         topic.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
      {/* Header Section */}
      <section className="border-b bg-background/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8 lg:py-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="mb-2 text-4xl font-bold tracking-tight lg:text-5xl">
                Community <span className="text-gradient">Forums</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Connect, discuss, and share with the AaoMilo community
              </p>
            </div>
            
            <SignedIn>
              <Link href="/forums/new">
                <button className="btn group bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:scale-105 active:scale-95 h-11 px-6 py-2 shadow-md transition-all duration-200">
                  <Plus className="mr-2 h-5 w-5" />
                  New Topic
                  <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </Link>
            </SignedIn>
            
            <SignedOut>
              <SignInButton mode="modal">
                <button className="btn bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:scale-105 active:scale-95 h-11 px-6 py-2 shadow-md transition-all duration-200">
                  Sign In to Post
                </button>
              </SignInButton>
            </SignedOut>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b bg-background/30">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="card group p-4 transition-all duration-300 hover:shadow-lg hover:scale-105">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ${stat.color} transition-transform group-hover:scale-110`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-xs text-muted-foreground">{stat.label}</div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Sidebar - Categories */}
          <aside className="lg:col-span-3">
            <div className="card sticky top-20 p-6">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                <Filter className="h-5 w-5" />
                Categories
              </h2>
              <div className="space-y-2">
                {categories.map((category) => {
                  const Icon = category.icon
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                        selectedCategory === category.id
                          ? 'bg-accent text-accent-foreground shadow-sm'
                          : 'text-muted-foreground hover:bg-accent/50 hover:text-accent-foreground'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className={`h-4 w-4 ${category.color}`} />
                        <span>{category.name}</span>
                      </div>
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs">
                        {category.count}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Popular Tags */}
              <div className="mt-6 pt-6 border-t">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <Tag className="h-4 w-4" />
                  Popular Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['help', 'feature', 'bug', 'ui', 'security', 'mobile'].map((tag) => (
                    <button
                      key={tag}
                      className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground hover:scale-105"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content - Forum Topics */}
          <div className="lg:col-span-9">
            {/* Search Bar */}
            <div className="card mb-6 p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search topics, tags, or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input w-full pl-10"
                />
              </div>
            </div>

            {/* Topics List */}
            <div className="space-y-4">
              {filteredTopics.length > 0 ? (
                filteredTopics.map((topic) => (
                  <div
                    key={topic.id}
                    className="card group p-6 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
                  >
                    <div className="flex gap-4">
                      {/* Avatar */}
                      <div className="flex-shrink-0">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/60 text-sm font-semibold text-primary-foreground shadow-md">
                          {topic.authorAvatar}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        {/* Title and Badges */}
                        <div className="mb-2">
                          <div className="flex items-start gap-2 flex-wrap">
                            <Link
                              href={`/forum/${topic.id}`}
                              
                              className="text-xl font-semibold hover:text-primary transition-colors group-hover:underline"
                            >
                              {topic.title}
                            </Link>
                            {topic.isPinned && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-yellow-500/10 px-2 py-0.5 text-xs font-medium text-yellow-600 dark:text-yellow-500">
                                <Pin className="h-3 w-3" />
                                Pinned
                              </span>
                            )}
                            {topic.isLocked && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-red-500/10 px-2 py-0.5 text-xs font-medium text-red-600 dark:text-red-500">
                                <Lock className="h-3 w-3" />
                                Locked
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Meta Info */}
                        <div className="mb-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {topic.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {topic.lastActivity}
                          </span>
                          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                            {categories.find(c => c.id === topic.category)?.name}
                          </span>
                        </div>

                        {/* Tags */}
                        <div className="mb-3 flex flex-wrap gap-2">
                          {topic.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>

                        {/* Stats */}
                        <div className="flex items-center gap-6 text-sm">
                          <span className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                            <MessageSquare className="h-4 w-4" />
                            {topic.replies} replies
                          </span>
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <Eye className="h-4 w-4" />
                            {topic.views.toLocaleString()} views
                          </span>
                          <span className="flex items-center gap-1 text-muted-foreground hover:text-red-500 transition-colors cursor-pointer">
                            <Flame className="h-4 w-4" />
                            {topic.likes} likes
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex-shrink-0">
                        <button className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
                          <MoreVertical className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="card p-12 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                    <Search className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">No topics found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search or filters
                  </p>
                </div>
              )}
            </div>

            {/* Pagination */}
            {filteredTopics.length > 0 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <button className="btn bg-secondary text-secondary-foreground hover:bg-secondary/80 h-9 px-4 py-2 text-sm transition-all duration-200">
                  Previous
                </button>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((page) => (
                    <button
                      key={page}
                      className={`h-9 w-9 rounded-lg text-sm font-medium transition-all duration-200 ${
                        page === 1
                          ? 'bg-primary text-primary-foreground shadow-md'
                          : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button className="btn bg-secondary text-secondary-foreground hover:bg-secondary/80 h-9 px-4 py-2 text-sm transition-all duration-200">
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
