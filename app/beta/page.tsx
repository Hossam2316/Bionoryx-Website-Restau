'use client'

import { useState } from 'react'
import { CheckCircle, Star, Users, TrendingUp, Zap, Shield, Clock, ArrowRight } from 'lucide-react'

export default function BetaProgramPage() {
  const [formData, setFormData] = useState({
    restaurantName: '',
    ownerName: '',
    email: '',
    phone: '',
    restaurantType: '',
    location: '',
    currentSystems: '',
    challenges: '',
    goals: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    alert('Thank you for your interest! We\'ll be in touch within 24 hours.')
  }

  const betaBenefits = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Early Access",
      description: "Be among the first to experience AI-powered restaurant management"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Exclusive Features",
      description: "Access to premium features not available to regular users"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Direct Support",
      description: "Personal onboarding and priority customer support"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Shape the Product",
      description: "Your feedback directly influences product development"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Free Access",
      description: "Full access to all features during the beta period"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Flexible Commitment",
      description: "No long-term contracts, cancel anytime during beta"
    }
  ]

  const testimonials = [
    {
      name: "Carlos Mendez",
      restaurant: "Taco Fiesta",
      content: "The inventory predictions saved us $2,000 in the first month alone!",
      savings: "$2,000/month"
    },
    {
      name: "Jennifer Liu",
      restaurant: "Golden Dragon",
      content: "Staff scheduling is now effortless. No more overstaffing or understaffing.",
      savings: "30% labor costs"
    },
    {
      name: "Mike Thompson",
      restaurant: "Mike's Burgers",
      content: "The AI insights are incredible. I can finally see what's working and what's not.",
      savings: "25% profit increase"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="inline-flex items-center bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Star className="w-4 h-4 mr-2" />
              Exclusive Beta Program
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Join Our
              <span className="block text-yellow-400">Beta Program</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Be among the first restaurants to experience AI-powered management. Get free access to all features and help shape the future of restaurant operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => document.getElementById('beta-form')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-4 px-8 rounded-lg text-lg transition-colors"
              >
                Apply for Beta Access
              </button>
              <div className="text-center">
                <div className="text-2xl font-bold">50</div>
                <div className="text-sm text-primary-200">Restaurants Selected</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beta Benefits */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Join Our Beta Program?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get exclusive access to cutting-edge AI technology and help us build the perfect restaurant management platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {betaBenefits.map((benefit, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 text-center">
                <div className="bg-primary-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <div className="text-primary-600">
                    {benefit.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beta User Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Beta Users Are Saying</h2>
            <p className="text-xl text-gray-600">Real results from restaurants in our beta program</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-lg p-8 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    {testimonial.savings}
                  </div>
                </div>
                <p className="text-gray-700 mb-6 italic">&ldquo;{testimonial.content}&rdquo;</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600">{testimonial.restaurant}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beta Application Form */}
      <section id="beta-form" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Apply for Beta Access</h2>
            <p className="text-xl text-gray-600">
              Fill out this quick form to join our exclusive beta program
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Restaurant Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.restaurantName}
                    onChange={(e) => setFormData({...formData, restaurantName: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Your Restaurant Name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Owner/Manager Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.ownerName}
                    onChange={(e) => setFormData({...formData, ownerName: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Your Full Name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Restaurant Type *
                  </label>
                  <select
                    required
                    value={formData.restaurantType}
                    onChange={(e) => setFormData({...formData, restaurantType: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">Select restaurant type</option>
                    <option value="italian">Italian</option>
                    <option value="american">American</option>
                    <option value="mexican">Mexican</option>
                    <option value="asian">Asian</option>
                    <option value="fast-casual">Fast Casual</option>
                    <option value="fine-dining">Fine Dining</option>
                    <option value="cafe">Cafe/Bakery</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="City, State"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Systems (POS, inventory, etc.)
                </label>
                <input
                  type="text"
                  value={formData.currentSystems}
                  onChange={(e) => setFormData({...formData, currentSystems: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Toast, Square, Excel, etc."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Biggest Challenges
                </label>
                <textarea
                  rows={3}
                  value={formData.challenges}
                  onChange={(e) => setFormData({...formData, challenges: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="What are your biggest operational challenges?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Goals for Using Restaurant AI
                </label>
                <textarea
                  rows={3}
                  value={formData.goals}
                  onChange={(e) => setFormData({...formData, goals: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="What do you hope to achieve?"
                />
              </div>

              <div className="flex items-center">
                <input
                  id="terms"
                  type="checkbox"
                  required
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="terms" className="ml-2 text-sm text-gray-700">
                  I agree to participate in the beta program and provide feedback on the platform
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 px-8 rounded-lg transition-colors flex items-center justify-center"
              >
                Apply for Beta Access
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">How long is the beta program?</h3>
              <p className="text-gray-700">The beta program runs for 3-6 months, depending on when you join. You&apos;ll have full access to all features during this period.</p>
            </div>

            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Is there any cost to join the beta?</h3>
              <p className="text-gray-700">No, beta access is completely free. You&apos;ll get access to all features at no cost during the beta period.</p>
            </div>

            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">What kind of commitment is required?</h3>
              <p className="text-gray-700">We ask for about 2-3 hours per week to test features and provide feedback. This can be done at your convenience.</p>
            </div>

            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Will my data be safe?</h3>
              <p className="text-gray-700">Absolutely. We use enterprise-grade security and your data is encrypted. You can export or delete your data at any time.</p>
            </div>

            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">What happens after the beta?</h3>
              <p className="text-gray-700">Beta users get priority access to the full launch and special pricing. You&apos;ll also have input on future features.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
