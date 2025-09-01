'use client'

import { motion } from 'framer-motion'
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  User, 
  Tag, 
  ArrowRight, 
  Search, 
  Filter,
  TrendingUp,
  Lightbulb,
  BarChart3,
  Users,
  Star,
  Eye,
  Heart,
  Share2,
  Bookmark,
  ChevronRight
} from 'lucide-react'

export default function BlogPage() {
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
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/20 backdrop-blur-sm border border-orange-500/30 rounded-full mb-8">
                <BookOpen className="w-4 h-4 text-orange-400" />
                <span className="text-sm text-orange-300">Restaurant AI Blog</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Restaurant
                <span className="block bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                  AI Insights
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed">
                Expert insights, industry trends, and practical tips to help you 
                transform your restaurant with artificial intelligence.
              </p>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto mb-8">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search articles, tips, and insights..."
                    className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg pl-12 pr-4 py-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  All Categories
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Latest Posts
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Popular
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Featured Article
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Our most popular and insightful content
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-colors cursor-pointer group"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="bg-gradient-to-br from-blue-600 to-green-600 p-12 flex items-center justify-center">
                <div className="text-center">
                  <TrendingUp className="w-24 h-24 text-white mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-white mb-4">Featured</h3>
                </div>
              </div>
              <div className="p-12">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-xs bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full">
                    AI Strategy
                  </span>
                  <span className="text-xs bg-green-500/20 text-green-300 px-3 py-1 rounded-full">
                    Featured
                  </span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                  The Complete Guide to Implementing AI in Your Restaurant
                </h3>
                <p className="text-white/70 leading-relaxed mb-6">
                  Discover the step-by-step process of integrating artificial intelligence into your restaurant operations. 
                  From initial planning to full implementation, learn how to maximize ROI and transform your business.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-white/50">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      Sarah Johnson
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      Dec 15, 2024
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      12 min read
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm text-white/50">
                      <Eye className="w-4 h-4" />
                      2.5k views
                    </div>
                    <div className="flex items-center gap-2 text-sm text-white/50">
                      <Heart className="w-4 h-4" />
                      156 likes
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Categories */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Browse by Category
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Find content that matches your interests and needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: TrendingUp,
                title: "AI Strategy",
                count: "24 articles",
                description: "Strategic insights for AI implementation",
                color: "from-blue-500 to-cyan-500"
              },
              {
                icon: BarChart3,
                title: "Analytics",
                count: "18 articles",
                description: "Data-driven insights and optimization",
                color: "from-green-500 to-emerald-500"
              },
              {
                icon: Users,
                title: "Customer Experience",
                count: "15 articles",
                description: "Enhancing guest satisfaction with AI",
                color: "from-purple-500 to-pink-500"
              },
              {
                icon: Lightbulb,
                title: "Tips & Tricks",
                count: "32 articles",
                description: "Practical advice and best practices",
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

      {/* Latest Articles */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Latest Articles
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Fresh insights and updates from our team
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "5 Ways AI is Revolutionizing Restaurant Inventory Management",
                excerpt: "Discover how artificial intelligence is transforming the way restaurants manage their inventory, reducing waste and increasing profits.",
                author: "Mike Chen",
                date: "Dec 12, 2024",
                readTime: "8 min read",
                category: "Analytics",
                views: "1.2k",
                likes: "89"
              },
              {
                title: "The Future of Restaurant Staff Scheduling with AI",
                excerpt: "Learn how AI-powered scheduling can optimize your workforce, reduce labor costs, and improve employee satisfaction.",
                author: "Lisa Rodriguez",
                date: "Dec 10, 2024",
                readTime: "10 min read",
                category: "AI Strategy",
                views: "980",
                likes: "67"
              },
              {
                title: "Customer Experience Optimization: A Complete Guide",
                excerpt: "Explore strategies for using AI to enhance customer experience and build lasting relationships with your guests.",
                author: "David Kim",
                date: "Dec 8, 2024",
                readTime: "15 min read",
                category: "Customer Experience",
                views: "1.5k",
                likes: "124"
              },
              {
                title: "Menu Engineering with AI: Boost Your Profits",
                excerpt: "How to use data-driven insights to optimize your menu pricing and increase your restaurant's profitability.",
                author: "Emma Wilson",
                date: "Dec 6, 2024",
                readTime: "12 min read",
                category: "Analytics",
                views: "1.1k",
                likes: "95"
              },
              {
                title: "AI-Powered Marketing Strategies for Restaurants",
                excerpt: "Leverage artificial intelligence to create targeted marketing campaigns that drive more customers to your restaurant.",
                author: "Alex Thompson",
                date: "Dec 4, 2024",
                readTime: "11 min read",
                category: "Tips & Tricks",
                views: "890",
                likes: "73"
              },
              {
                title: "Building a Data-Driven Restaurant Culture",
                excerpt: "Create a culture of data-driven decision making in your restaurant to improve operations and customer satisfaction.",
                author: "Rachel Green",
                date: "Dec 2, 2024",
                readTime: "9 min read",
                category: "AI Strategy",
                views: "750",
                likes: "58"
              }
            ].map((article, index) => (
              <motion.article
                key={article.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">
                    {article.category}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-blue-400 transition-colors leading-tight">
                  {article.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-white/50 mb-4">
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {article.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {article.date}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/50 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-white/50 flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {article.views}
                    </span>
                    <span className="text-xs text-white/50 flex items-center gap-1">
                      <Heart className="w-3 h-3" />
                      {article.likes}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center gap-2 mx-auto group">
              View All Articles
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Stay Updated with AI Insights
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Get the latest restaurant AI trends, tips, and insights delivered to your inbox every week.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg px-4 py-3 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition-colors">
              Subscribe
            </button>
          </div>
          <p className="text-sm text-white/70 mt-4">
            Join 5,000+ restaurant owners getting weekly AI insights
          </p>
        </div>
      </section>
    </div>
  )
}
