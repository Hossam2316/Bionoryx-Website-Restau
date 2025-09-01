'use client'

import { motion } from 'framer-motion'
import {
  Check,
  Star,
  Zap,
  Users,
  Building,
  Crown,
  ArrowRight,
  Sparkles,
  Shield,
  Headphones,
  TrendingUp
} from 'lucide-react'

export default function PricingPage() {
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
                <Star className="w-4 h-4 text-green-400" />
                <span className="text-sm text-green-300">Transparent Pricing</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Simple, Transparent
                <span className="block bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                  Pricing for Everyone
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed">
                Start free, scale as you grow. No hidden fees, no surprise charges.
                Choose the plan that's right for your restaurant.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="relative z-10 py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Starter Plan */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-colors"
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Starter</h3>
                <p className="text-white/60">Perfect for small restaurants</p>
              </div>

              <div className="text-center mb-8">
                <div className="text-4xl font-bold text-white mb-2">$29</div>
                <div className="text-white/60">per month</div>
              </div>

              <ul className="space-y-4 mb-8">
                {[
                  "Up to 3 restaurant locations",
                  "Basic AI analytics",
                  "Inventory tracking",
                  "Staff scheduling",
                  "Email support",
                  "Mobile app access"
                ].map((feature) => (
                  <li key={feature} className="flex items-center text-white/70">
                    <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="w-full bg-white/10 hover:bg-white/20 text-white py-3 rounded-lg transition-colors">
                Start Free Trial
              </button>
            </motion.div>

            {/* Professional Plan - Most Popular */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-b from-blue-500/20 to-green-500/20 backdrop-blur-sm border-2 border-blue-500/50 rounded-xl p-8 relative hover:border-blue-400/70 transition-colors"
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              </div>

              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Professional</h3>
                <p className="text-white/60">Best for growing restaurants</p>
              </div>

              <div className="text-center mb-8">
                <div className="text-4xl font-bold text-white mb-2">$99</div>
                <div className="text-white/60">per month</div>
              </div>

              <ul className="space-y-4 mb-8">
                {[
                  "Up to 10 restaurant locations",
                  "Advanced AI analytics",
                  "Predictive inventory",
                  "Smart staff scheduling",
                  "Priority email support",
                  "API access",
                  "Custom reports",
                  "Menu optimization",
                  "Customer insights"
                ].map((feature) => (
                  <li key={feature} className="flex items-center text-white/70">
                    <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="w-full bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white py-3 rounded-lg transition-all duration-300 font-semibold">
                Start Free Trial
              </button>
            </motion.div>

            {/* Enterprise Plan */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-colors"
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Crown className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Enterprise</h3>
                <p className="text-white/60">For restaurant chains & enterprises</p>
              </div>

              <div className="text-center mb-8">
                <div className="text-4xl font-bold text-white mb-2">Custom</div>
                <div className="text-white/60">Contact for pricing</div>
              </div>

              <ul className="space-y-4 mb-8">
                {[
                  "Unlimited restaurant locations",
                  "Enterprise AI features",
                  "Custom integrations",
                  "Dedicated account manager",
                  "24/7 phone support",
                  "White-label solution",
                  "Advanced security",
                  "SLA guarantees",
                  "Custom training"
                ].map((feature) => (
                  <li key={feature} className="flex items-center text-white/70">
                    <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="w-full bg-white/10 hover:bg-white/20 text-white py-3 rounded-lg transition-colors">
                Contact Sales
              </button>
            </motion.div>
          </div>

          {/* Free Trial Banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-16 bg-gradient-to-r from-blue-600 to-green-600 rounded-xl p-8 text-center max-w-4xl mx-auto"
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              14-Day Free Trial - No Credit Card Required
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Experience the full power of Bionoryx AI. Set up your account in minutes and see real results within days.
            </p>
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Start Your Free Trial
            </button>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative z-10 py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Everything you need to know about our pricing and plans
            </p>
          </div>

          <div className="space-y-8">
            {[
              {
                question: "Can I change plans anytime?",
                answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any charges."
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and ACH bank transfers for annual plans."
              },
              {
                question: "Is there a setup fee?",
                answer: "No setup fees! We believe in making it easy for restaurants to get started with our AI platform."
              },
              {
                question: "Do you offer discounts for annual plans?",
                answer: "Yes! Save 20% when you pay annually. We also offer special pricing for non-profits and educational institutions."
              },
              {
                question: "What happens to my data if I cancel?",
                answer: "Your data is yours. You can export all your data at any time, and we keep it securely stored for 30 days after cancellation."
              },
              {
                question: "Do you have a money-back guarantee?",
                answer: "Yes! We're confident in our platform. If you're not satisfied within the first 30 days, we'll refund your payment."
              }
            ].map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-white mb-3">{faq.question}</h3>
                <p className="text-white/70 leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Restaurant?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join hundreds of restaurants already using Bionoryx AI to optimize their operations and boost profits.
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