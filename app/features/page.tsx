'use client'

import { motion } from 'framer-motion'
import {
  Brain,
  Zap,
  BarChart3,
  Users,
  Package,
  Clock,
  TrendingUp,
  ChefHat,
  Calculator,
  Target,
  ShoppingCart,
  Calendar,
  ArrowRight,
  CheckCircle,
  Star,
  Sparkles,
  Shield,
  Database,
  Bot
} from 'lucide-react'

export default function FeaturesPage() {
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
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 backdrop-blur-sm border border-blue-500/30 rounded-full mb-8">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-blue-300">AI-Powered Features</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Powerful AI Features
                <span className="block bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                  for Every Restaurant
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed">
                Discover the comprehensive suite of AI-powered tools designed to transform every aspect
                of your restaurant operations, from inventory to customer experience.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center gap-2 group">
                  Explore All Features
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors flex items-center gap-2">
                  <Bot className="w-5 h-5" />
                  Watch Demo
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="relative z-10 py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Core AI Features
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Every tool you need to optimize your restaurant operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Package,
                title: "Smart Inventory Management",
                description: "AI-powered inventory tracking with automatic reordering, waste prediction, and supplier optimization.",
                features: ["Auto-reordering", "Waste reduction", "Supplier analytics", "Stock forecasting"],
                color: "from-blue-500 to-cyan-500",
                benefits: "Reduce waste by 40%"
              },
              {
                icon: Clock,
                title: "Intelligent Staff Scheduling",
                description: "AI-driven scheduling that optimizes labor costs, predicts staffing needs, and improves employee satisfaction.",
                features: ["Cost optimization", "Demand prediction", "Shift planning", "Compliance tracking"],
                color: "from-green-500 to-emerald-500",
                benefits: "Save 25% on labor costs"
              },
              {
                icon: Calculator,
                title: "Dynamic Menu Engineering",
                description: "AI-powered menu optimization with pricing strategies, profitability analysis, and customer preference insights.",
                features: ["Price optimization", "Menu analysis", "Profit tracking", "Customer insights"],
                color: "from-purple-500 to-pink-500",
                benefits: "Increase profits by 35%"
              },
              {
                icon: TrendingUp,
                title: "Advanced Analytics Dashboard",
                description: "Real-time business intelligence with predictive analytics, trend analysis, and actionable insights.",
                features: ["Real-time metrics", "Predictive insights", "Custom reports", "Performance tracking"],
                color: "from-orange-500 to-red-500",
                benefits: "Data-driven decisions"
              },
              {
                icon: Users,
                title: "Customer Experience AI",
                description: "Personalized customer experiences with AI-powered recommendations, loyalty programs, and feedback analysis.",
                features: ["Personalization", "Loyalty optimization", "Feedback analysis", "Recommendation engine"],
                color: "from-indigo-500 to-purple-500",
                benefits: "Boost satisfaction by 50%"
              },
              {
                icon: BarChart3,
                title: "Financial Intelligence",
                description: "AI-powered financial analysis with cash flow optimization, budget forecasting, and profitability insights.",
                features: ["Cash flow analysis", "Budget forecasting", "Profit optimization", "Financial reporting"],
                color: "from-yellow-500 to-orange-500",
                benefits: "Optimize finances"
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-colors group"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{feature.title}</h3>
                <p className="text-white/70 leading-relaxed mb-6">{feature.description}</p>

                <div className="mb-6">
                  <div className="text-sm font-semibold text-green-400 mb-3">{feature.benefits}</div>
                  <ul className="space-y-2">
                    {feature.features.map((item) => (
                      <li key={item} className="flex items-center text-sm text-white/60">
                        <CheckCircle className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full bg-white/10 hover:bg-white/20 text-white py-3 rounded-lg transition-colors text-sm font-medium">
                  Learn More
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Features */}
      <section className="relative z-10 py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Advanced AI Capabilities
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Cutting-edge AI technology for the most sophisticated restaurant operations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {[
              {
                title: "Predictive Demand Forecasting",
                description: "Machine learning algorithms analyze historical data, weather patterns, local events, and market trends to predict demand with 95% accuracy.",
                icon: Target,
                features: [
                  "Weather-based predictions",
                  "Event impact analysis",
                  "Seasonal trend detection",
                  "Real-time adjustments"
                ]
              },
              {
                title: "Natural Language Processing",
                description: "Advanced NLP for customer feedback analysis, menu recommendations, and automated customer service interactions.",
                icon: Bot,
                features: [
                  "Sentiment analysis",
                  "Automated responses",
                  "Menu recommendations",
                  "Voice ordering"
                ]
              },
              {
                title: "Computer Vision Technology",
                description: "AI-powered image recognition for inventory counting, quality control, and automated food waste assessment.",
                icon: Eye,
                features: [
                  "Automated inventory counts",
                  "Quality assessment",
                  "Waste tracking",
                  "Shelf monitoring"
                ]
              },
              {
                title: "Real-time Optimization Engine",
                description: "Continuous optimization algorithms that adapt to changing conditions and provide instant recommendations.",
                icon: Zap,
                features: [
                  "Dynamic pricing",
                  "Real-time alerts",
                  "Automated adjustments",
                  "Performance optimization"
                ]
              }
            ].map((advanced, index) => (
              <motion.div
                key={advanced.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <advanced.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-3">{advanced.title}</h3>
                    <p className="text-white/70 leading-relaxed mb-4">{advanced.description}</p>
                    <div className="grid grid-cols-1 gap-2">
                      {advanced.features.map((feature) => (
                        <div key={feature} className="flex items-center text-sm text-white/60">
                          <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Features */}
      <section className="relative z-10 py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Seamless Integrations
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Connect with your existing tools and systems
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "POS Systems", count: "50+ integrations" },
              { name: "Payment Processors", count: "20+ integrations" },
              { name: "Accounting Software", count: "30+ integrations" },
              { name: "Delivery Platforms", count: "25+ integrations" }
            ].map((integration, index) => (
              <motion.div
                key={integration.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Database className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{integration.name}</h3>
                <p className="text-blue-400 text-sm">{integration.count}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="relative z-10 py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Feature Comparison
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              See how Bionoryx compares to traditional restaurant management
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left p-6 text-white font-semibold">Feature</th>
                  <th className="text-center p-6 text-white font-semibold">Traditional</th>
                  <th className="text-center p-6 text-white font-semibold">Bionoryx AI</th>
                  <th className="text-center p-6 text-white font-semibold">Improvement</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Inventory Management", traditional: "Manual tracking", ai: "AI-powered forecasting", improvement: "40% waste reduction" },
                  { feature: "Staff Scheduling", traditional: "Spreadsheet-based", ai: "Intelligent optimization", improvement: "25% cost savings" },
                  { feature: "Menu Optimization", traditional: "Gut feeling", ai: "Data-driven pricing", improvement: "35% profit increase" },
                  { feature: "Customer Insights", traditional: "Basic surveys", ai: "Advanced analytics", improvement: "50% satisfaction boost" },
                  { feature: "Financial Planning", traditional: "Monthly reviews", ai: "Real-time optimization", improvement: "Real-time decisions" }
                ].map((row, index) => (
                  <tr key={row.feature} className="border-b border-white/5">
                    <td className="p-6 text-white font-medium">{row.feature}</td>
                    <td className="p-6 text-center text-white/60">{row.traditional}</td>
                    <td className="p-6 text-center text-green-400 font-semibold">{row.ai}</td>
                    <td className="p-6 text-center text-blue-400">{row.improvement}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Experience All Features?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Start your free trial and unlock the full power of Bionoryx AI features.
            No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Start Free Trial
            </button>
            <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Schedule Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
