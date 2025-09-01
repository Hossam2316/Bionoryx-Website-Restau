'use client'

import { motion } from 'framer-motion'
import { 
  Users, 
  Target, 
  Heart, 
  Zap, 
  Globe, 
  Award, 
  Star, 
  ArrowRight,
  Building,
  Lightbulb,
  Shield,
  TrendingUp,
  CheckCircle,
  Calendar,
  MapPin,
  Phone,
  Mail
} from 'lucide-react'

export default function AboutPage() {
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
                <Building className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-purple-300">About Bionoryx</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Revolutionizing
                <span className="block bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                  Restaurant Technology
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed">
                We&apos;re on a mission to transform the restaurant industry through cutting-edge AI technology, 
                making every restaurant more efficient, profitable, and sustainable.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center gap-2 group">
                  Join Our Mission
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Meet Our Team
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center mb-8">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-white mb-6">Our Mission</h2>
              <p className="text-xl text-white/70 leading-relaxed mb-6">
                To democratize AI technology for restaurants of all sizes, enabling them to operate more efficiently, 
                reduce waste, and provide better experiences for their customers and staff.
              </p>
              <p className="text-white/70 leading-relaxed">
                We believe that every restaurant deserves access to the same advanced technology that Fortune 500 
                companies use, regardless of their size or budget.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-8">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-white mb-6">Our Vision</h2>
              <p className="text-xl text-white/70 leading-relaxed mb-6">
                A world where every restaurant operates with the precision and efficiency of a well-oiled machine, 
                where food waste is eliminated, and where every customer receives a personalized, exceptional experience.
              </p>
              <p className="text-white/70 leading-relaxed">
                We envision a future where AI is as essential to restaurant operations as electricity and the internet.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our Values</h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Customer First",
                description: "Every decision we make starts with what's best for our restaurant partners and their customers.",
                color: "from-red-500 to-pink-500"
              },
              {
                icon: Zap,
                title: "Innovation",
                description: "We constantly push the boundaries of what's possible with AI and restaurant technology.",
                color: "from-yellow-500 to-orange-500"
              },
              {
                icon: Shield,
                title: "Trust & Security",
                description: "We build our platform with enterprise-grade security and maintain the highest standards of data protection.",
                color: "from-blue-500 to-cyan-500"
              },
              {
                icon: Globe,
                title: "Sustainability",
                description: "We're committed to helping restaurants reduce waste and operate more sustainably.",
                color: "from-green-500 to-emerald-500"
              },
              {
                icon: Users,
                title: "Community",
                description: "We believe in building a strong community of restaurant owners, operators, and technology enthusiasts.",
                color: "from-purple-500 to-pink-500"
              },
              {
                icon: Award,
                title: "Excellence",
                description: "We strive for excellence in everything we do, from our technology to our customer support.",
                color: "from-indigo-500 to-purple-500"
              }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-colors"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-lg flex items-center justify-center mb-6`}>
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{value.title}</h3>
                <p className="text-white/70 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Bionoryx by the Numbers</h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Our impact on the restaurant industry
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Restaurants Served", icon: Building },
              { number: "30%", label: "Average Cost Reduction", icon: TrendingUp },
              { number: "25%", label: "Average Profit Increase", icon: Star },
              { number: "99.9%", label: "Platform Uptime", icon: CheckCircle }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center mx-auto mb-6">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-white/60">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Meet Our Team</h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              The passionate people behind Bionoryx
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "CEO & Co-Founder",
                bio: "Former restaurant owner turned tech entrepreneur. Passionate about making AI accessible to small businesses.",
                image: "👩‍💼"
              },
              {
                name: "Michael Chen",
                role: "CTO & Co-Founder",
                bio: "AI researcher with 15+ years in machine learning. Previously at Google and OpenAI.",
                image: "👨‍💻"
              },
              {
                name: "Lisa Rodriguez",
                role: "Head of Product",
                bio: "Product leader with deep experience in restaurant technology and customer experience design.",
                image: "👩‍🎨"
              },
              {
                name: "David Kim",
                role: "Head of Engineering",
                bio: "Full-stack engineer specializing in scalable systems and real-time data processing.",
                image: "👨‍🔧"
              },
              {
                name: "Emma Wilson",
                role: "Head of Customer Success",
                bio: "Restaurant industry veteran dedicated to ensuring every customer achieves their goals.",
                image: "👩‍💼"
              },
              {
                name: "Alex Thompson",
                role: "Head of Marketing",
                bio: "Marketing strategist focused on helping restaurants understand and adopt AI technology.",
                image: "👨‍💼"
              }
            ].map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center hover:bg-white/10 transition-colors"
              >
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
                <p className="text-blue-400 mb-4">{member.role}</p>
                <p className="text-white/70 text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Join Us in Transforming the Restaurant Industry
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Whether you're a restaurant owner looking to optimize operations or a talented individual wanting to make a difference, we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Start Free Trial
            </button>
            <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              View Careers
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
