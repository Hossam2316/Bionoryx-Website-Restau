'use client'

import { motion } from 'framer-motion'
import { 
  Utensils, 
  Coffee, 
  Pizza, 
  Sandwich, 
  Fish, 
  Wine, 
  ChefHat, 
  Store,
  TrendingUp,
  Users,
  BarChart3,
  Zap,
  CheckCircle,
  ArrowRight,
  Star,
  Building,
  Globe,
  Shield
} from 'lucide-react'

export default function SolutionsPage() {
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
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 backdrop-blur-sm border border-green-500/30 rounded-full mb-8">
                <Utensils className="w-4 h-4 text-green-400" />
                <span className="text-sm text-green-300">Industry Solutions</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Solutions for
                <span className="block bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                  Every Restaurant
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed">
                Tailored AI solutions designed specifically for your restaurant type and business model.
                From quick-service to fine dining, we have you covered.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center gap-2 group">
                  Find Your Solution
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Compare Solutions
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Restaurant Types */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Solutions by Restaurant Type
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Specialized features and workflows for your specific restaurant category
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Coffee,
                title: "Quick Service",
                description: "Fast-casual restaurants, coffee shops, and grab-and-go operations.",
                features: ["Order Optimization", "Speed Analytics", "Drive-thru AI"],
                color: "from-orange-500 to-red-500"
              },
              {
                icon: Pizza,
                title: "Pizza & Delivery",
                description: "Pizza chains, delivery-focused restaurants, and takeout operations.",
                features: ["Delivery Route Optimization", "Real-time Tracking", "Order Prediction"],
                color: "from-red-500 to-orange-500"
              },
              {
                icon: Fish,
                title: "Fine Dining",
                description: "Upscale restaurants, sushi bars, and premium dining experiences.",
                features: ["Reservation Management", "Wine Pairing AI", "Guest Experience"],
                color: "from-purple-500 to-pink-500"
              },
              {
                icon: Burger,
                title: "Casual Dining",
                description: "Family restaurants, burger joints, and casual dining chains.",
                features: ["Family-friendly Analytics", "Menu Optimization", "Staff Scheduling"],
                color: "from-yellow-500 to-orange-500"
              },
              {
                icon: Wine,
                title: "Bars & Lounges",
                description: "Bars, lounges, and entertainment venues with food service.",
                features: ["Inventory Management", "Happy Hour Optimization", "Event Planning"],
                color: "from-purple-500 to-blue-500"
              },
              {
                icon: Store,
                title: "Food Trucks",
                description: "Mobile food operations, food trucks, and pop-up restaurants.",
                features: ["Location Analytics", "Weather Integration", "Mobile POS"],
                color: "from-green-500 to-blue-500"
              }
            ].map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-colors group cursor-pointer"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${solution.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <solution.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{solution.title}</h3>
                <p className="text-white/70 leading-relaxed mb-6">{solution.description}</p>
                <ul className="space-y-2">
                  {solution.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-white/60">
                      <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Common Use Cases
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Real-world applications that drive results
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {[
              {
                title: "Inventory Optimization",
                description: "Reduce waste by 40% with AI-powered demand forecasting and automated reordering.",
                metrics: ["40% waste reduction", "30% cost savings", "Real-time alerts"],
                icon: TrendingUp
              },
              {
                title: "Staff Scheduling",
                description: "Optimize labor costs by 25% with intelligent scheduling based on historical data and predictions.",
                metrics: ["25% labor cost reduction", "Improved employee satisfaction", "Compliance automation"],
                icon: Users
              },
              {
                title: "Menu Engineering",
                description: "Increase profitability by 35% with data-driven menu optimization and pricing strategies.",
                metrics: ["35% profit increase", "Popular item identification", "Dynamic pricing"],
                icon: BarChart3
              },
              {
                title: "Customer Experience",
                description: "Boost customer satisfaction scores by 50% with personalized service and predictive insights.",
                metrics: ["50% satisfaction increase", "Personalized recommendations", "Loyalty optimization"],
                icon: Star
              }
            ].map((useCase, index) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <useCase.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-3">{useCase.title}</h3>
                    <p className="text-white/70 leading-relaxed mb-4">{useCase.description}</p>
                    <div className="grid grid-cols-1 gap-2">
                      {useCase.metrics.map((metric) => (
                        <div key={metric} className="flex items-center text-sm text-white/60">
                          <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                          {metric}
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Restaurant?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Get started with a free consultation to find the perfect solution for your restaurant.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Get Free Consultation
            </button>
            <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              View Case Studies
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
