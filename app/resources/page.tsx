'use client'

import { motion } from 'framer-motion'
import { 
  BookOpen, 
  FileText, 
  Play, 
  Users, 
  TrendingUp, 
  Lightbulb, 
  Download, 
  ExternalLink,
  ArrowRight,
  Calendar,
  Clock,
  Star,
  CheckCircle,
  Search,
  Filter,
  Book,
  Video,
  FileCode,
  Award
} from 'lucide-react'

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full mb-8">
                <BookOpen className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-purple-300">Knowledge Center</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Resources &
                <span className="block bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                  Documentation
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed">
                Everything you need to succeed with Bionoryx AI. From getting started guides 
                to advanced optimization strategies.
              </p>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto mb-8">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search resources, guides, and documentation..."
                    className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg pl-12 pr-4 py-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Filter by Type
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Sort by Date
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Resource Categories */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Browse by Category
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Find the resources you need to maximize your restaurant's potential
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Book,
                title: "Getting Started",
                count: "12 guides",
                description: "Quick start guides and tutorials for new users",
                color: "from-blue-500 to-cyan-500"
              },
              {
                icon: FileText,
                title: "Documentation",
                count: "50+ articles",
                description: "Comprehensive API docs and technical guides",
                color: "from-green-500 to-emerald-500"
              },
              {
                icon: Video,
                title: "Video Tutorials",
                count: "25 videos",
                description: "Step-by-step video guides and walkthroughs",
                color: "from-purple-500 to-pink-500"
              },
              {
                icon: TrendingUp,
                title: "Case Studies",
                count: "15 stories",
                description: "Real success stories from restaurant owners",
                color: "from-orange-500 to-red-500"
              }
            ].map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-colors cursor-pointer group"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{category.title}</h3>
                <p className="text-sm text-blue-400 mb-4">{category.count}</p>
                <p className="text-white/70 text-sm leading-relaxed">{category.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Resources */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Featured Resources
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Most popular and essential resources for restaurant success
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              {
                type: "Guide",
                title: "Complete Restaurant AI Implementation Guide",
                description: "Step-by-step guide to implementing AI solutions in your restaurant, from setup to optimization.",
                author: "Bionoryx Team",
                readTime: "15 min read",
                views: "2.5k views",
                rating: 4.9,
                icon: BookOpen,
                color: "from-blue-500 to-green-500"
              },
              {
                type: "Case Study",
                title: "How Pizza Palace Increased Profits by 40%",
                description: "Real case study showing how a pizza chain used Bionoryx AI to optimize operations and boost revenue.",
                author: "Sarah Johnson",
                readTime: "8 min read",
                views: "1.8k views",
                rating: 4.8,
                icon: TrendingUp,
                color: "from-green-500 to-blue-500"
              },
              {
                type: "Video",
                title: "AI-Powered Inventory Management Tutorial",
                description: "Comprehensive video tutorial showing how to set up and optimize inventory management with AI.",
                author: "Mike Chen",
                readTime: "12 min video",
                views: "3.2k views",
                rating: 4.7,
                icon: Play,
                color: "from-purple-500 to-pink-500"
              },
              {
                type: "Documentation",
                title: "API Reference & Integration Guide",
                description: "Complete API documentation with code examples for integrating Bionoryx AI into your systems.",
                author: "Dev Team",
                readTime: "25 min read",
                views: "1.2k views",
                rating: 4.9,
                icon: FileCode,
                color: "from-orange-500 to-red-500"
              }
            ].map((resource, index) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-colors cursor-pointer group"
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${resource.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <resource.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">
                        {resource.type}
                      </span>
                      <div className="flex items-center text-yellow-400">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm text-white/70 ml-1">{resource.rating}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">
                      {resource.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed mb-4">{resource.description}</p>
                    <div className="flex items-center justify-between text-xs text-white/50">
                      <span>By {resource.author}</span>
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {resource.readTime}
                        </span>
                        <span>{resource.views}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Join Our Community
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Connect with other restaurant owners and share best practices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Community Forum",
                description: "Ask questions, share experiences, and learn from other restaurant owners.",
                members: "5,000+ members",
                icon: Users
              },
              {
                title: "Expert Webinars",
                description: "Monthly webinars with industry experts and Bionoryx specialists.",
                members: "Live sessions",
                icon: Video
              },
              {
                title: "Success Stories",
                description: "Read inspiring stories from restaurants that transformed their business.",
                members: "100+ stories",
                icon: Award
              }
            ].map((community, index) => (
              <motion.div
                key={community.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center hover:bg-white/10 transition-colors cursor-pointer"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center mx-auto mb-6">
                  <community.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{community.title}</h3>
                <p className="text-white/70 leading-relaxed mb-4">{community.description}</p>
                <p className="text-sm text-blue-400">{community.members}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Our support team is here to help you find the right resources and get the most out of Bionoryx AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Contact Support
            </button>
            <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Request Resource
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
