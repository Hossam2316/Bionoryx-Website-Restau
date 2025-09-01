'use client'

import './globals.css'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Spline from '@splinetool/react-spline/next'
import {
  MessageCircle,
  Send,
  X,
  Bot,
  Sparkles,
  Zap,
  Brain,
  ArrowRight,
  Play,
  Star,
  CheckCircle,
  ChevronDown,
  Menu,
  X as Close,
  Mail,
  Phone,
  MapPin,
  Twitter,
  Github,
  Linkedin,
  Instagram,
  Youtube,
  Heart,
  Shield,
  Lock,
  Eye,
  Server,
  TrendingUp,
  Award,
  Users,
  Clock,
  Target,
  BarChart3
} from 'lucide-react'

interface Message {
  id: string
  text: string
  sender: 'user' | 'ai'
  timestamp: Date
}

export default function HomePage() {
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm Bionoryx AI, your intelligent restaurant management assistant. How can I help you optimize your operations today?",
      sender: 'ai',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isSplineLoaded, setIsSplineLoaded] = useState(false)
  const [activeTab, setActiveTab] = useState('home')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const chatContainerRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponses = [
        "I can help you optimize your inventory management and reduce waste by up to 30%.",
        "Based on your sales data, I recommend adjusting your staff schedule for peak hours.",
        "Your menu analysis shows opportunities to increase profit margins by 15-25%.",
        "I've detected patterns that could help you reduce operational costs significantly.",
        "Let me analyze your customer data to provide personalized recommendations."
      ]
      
      const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)]
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: randomResponse,
        sender: 'ai',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)
    }, 1500)
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  };

  return (
    <>
      <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        {/* Primary gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-black to-slate-900"></div>

        {/* Subtle animated mesh */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:100px_100px]"></div>

        {/* Floating elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-10 w-2 h-2 bg-blue-400 rounded-full animate-float opacity-60"></div>
          <div className="absolute top-1/3 right-20 w-3 h-3 bg-green-400 rounded-full animate-float opacity-60" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/4 left-1/4 w-1 h-1 bg-purple-400 rounded-full animate-float opacity-60" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-3/4 right-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-float opacity-60" style={{ animationDelay: '3s' }}></div>
          <div className="absolute top-1/6 right-1/3 w-1.5 h-1.5 bg-pink-400 rounded-full animate-float opacity-40" style={{ animationDelay: '4s' }}></div>
          <div className="absolute bottom-1/3 left-1/6 w-2.5 h-2.5 bg-indigo-400 rounded-full animate-float opacity-50" style={{ animationDelay: '5s' }}></div>
        </div>

        {/* Scroll progress indicator */}
        <div className="fixed top-0 left-0 w-full h-1 bg-white/10 z-50">
          <div className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 transition-all duration-300 ease-out"
               style={{ width: '0%' }}
               id="scroll-progress"></div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-white/5 backdrop-blur-xl bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <button onClick={() => setActiveTab('home')} className="flex items-center space-x-3 hover:scale-105 transition-all duration-300 group">
              <div className="w-11 h-11 bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:shadow-blue-500/40 transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
                <Brain className="w-6 h-6 text-white relative z-10 group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent group-hover:from-blue-300 group-hover:to-purple-300 transition-all duration-300">Bionoryx</span>
            </button>
            
            <div className="hidden md:flex items-center space-x-1">
              {/* Main Product Tabs */}
              <button
                onClick={() => setActiveTab('solutions')}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeTab === 'solutions'
                    ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white shadow-lg shadow-blue-500/25 backdrop-blur-sm border border-blue-500/30'
                    : 'text-white/80 hover:text-white hover:bg-white/5 backdrop-blur-sm'
                }`}
              >
                Solutions
              </button>
              <button
                onClick={() => setActiveTab('features')}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeTab === 'features'
                    ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white shadow-lg shadow-blue-500/25 backdrop-blur-sm border border-blue-500/30'
                    : 'text-white/80 hover:text-white hover:bg-white/5 backdrop-blur-sm'
                }`}
              >
                Features
              </button>
              <button
                onClick={() => setActiveTab('pricing')}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeTab === 'pricing'
                    ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white shadow-lg shadow-blue-500/25 backdrop-blur-sm border border-blue-500/30'
                    : 'text-white/80 hover:text-white hover:bg-white/5 backdrop-blur-sm'
                }`}
              >
                Pricing
              </button>
              <button
                onClick={() => setActiveTab('enterprise')}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeTab === 'enterprise'
                    ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white shadow-lg shadow-blue-500/25 backdrop-blur-sm border border-blue-500/30'
                    : 'text-white/80 hover:text-white hover:bg-white/5 backdrop-blur-sm'
                }`}
              >
                Enterprise
              </button>

              {/* Developer Resources */}
              <div className="relative group">
                <button className="text-white/80 hover:text-white transition-all duration-300 flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-white/5 backdrop-blur-sm">
                  <span className="text-sm font-medium">Developers</span>
                  <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
                </button>
                <div className="absolute top-full left-0 mt-3 w-52 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="py-3">
                    <a href="/api" className="block px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200 text-sm font-medium">API Documentation</a>
                    <a href="/resources" className="block px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200 text-sm font-medium">Resources</a>
                  </div>
                </div>
              </div>

              {/* Company Pages */}
              <div className="relative group">
                <button className="text-white/80 hover:text-white transition-all duration-300 flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-white/5 backdrop-blur-sm">
                  <span className="text-sm font-medium">Company</span>
                  <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
                </button>
                <div className="absolute top-full left-0 mt-3 w-52 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="py-3">
                    <a href="/about" className="block px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200 text-sm font-medium">About</a>
                    <a href="/blog" className="block px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200 text-sm font-medium">Blog</a>
                    <a href="/security" className="block px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200 text-sm font-medium">Security</a>
                    <a href="/contact" className="block px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200 text-sm font-medium">Contact</a>
                  </div>
                </div>
              </div>

              <button className="bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 hover:from-blue-600 hover:via-purple-600 hover:to-green-600 text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105">
                Get Started
              </button>
            </div>

            <div className="md:hidden">
              <Menu className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </nav>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Hero Section */}
            <section className="relative z-10 pt-32 pb-40">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  {/* Left Content */}
                  <div className="text-center lg:text-left">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                    >
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-md border border-blue-500/20 rounded-full mb-12 shadow-lg shadow-blue-500/10">
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                        <span className="text-sm text-blue-300 font-medium">Powered by Advanced AI</span>
                      </div>

                      <h1 className="text-6xl md:text-8xl font-black text-white mb-8 leading-none tracking-tight">
                        Transform Your
                        <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent animate-gradient">
                          Restaurant with AI
                        </span>
                      </h1>

                      <p className="text-xl md:text-2xl text-white/90 mb-16 max-w-4xl mx-auto leading-relaxed font-light">
                        Intelligent restaurant management powered by cutting-edge AI.
                        Optimize operations, reduce costs, and increase profits with data-driven insights.
                      </p>

                      <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start items-center mb-20">
                        <button className="bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 hover:from-blue-600 hover:via-purple-600 hover:to-green-600 text-white px-10 py-5 rounded-2xl text-xl font-bold transition-all duration-300 flex items-center gap-3 group shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105">
                          Start Free Trial
                          <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                        </button>
                        <button className="bg-white/5 hover:bg-white/10 backdrop-blur-md text-white px-10 py-5 rounded-2xl text-xl font-semibold transition-all duration-300 flex items-center gap-3 border border-white/10 hover:border-white/20 shadow-lg hover:shadow-xl">
                          <Play className="w-6 h-6" />
                          Watch Demo
                        </button>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto lg:mx-0">
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.2 }}
                          className="text-center group"
                        >
                          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-md border border-blue-500/20 rounded-2xl p-6 hover:bg-blue-500/20 transition-all duration-300 shadow-lg shadow-blue-500/10">
                            <div className="text-4xl md:text-5xl font-black text-white mb-3 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">30%</div>
                            <div className="text-white/80 font-medium">Cost Reduction</div>
                            <div className="text-white/60 text-sm mt-1">Average savings</div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.4 }}
                          className="text-center group"
                        >
                          <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 backdrop-blur-md border border-green-500/20 rounded-2xl p-6 hover:bg-green-500/20 transition-all duration-300 shadow-lg shadow-green-500/10">
                            <div className="text-4xl md:text-5xl font-black text-white mb-3 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">25%</div>
                            <div className="text-white/80 font-medium">Profit Increase</div>
                            <div className="text-white/60 text-sm mt-1">Revenue growth</div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.6 }}
                          className="text-center group"
                        >
                          <div className="bg-gradient-to-r from-purple-500/10 to-green-500/10 backdrop-blur-md border border-purple-500/20 rounded-2xl p-6 hover:bg-purple-500/20 transition-all duration-300 shadow-lg shadow-purple-500/10">
                            <div className="text-4xl md:text-5xl font-black text-white mb-3 bg-gradient-to-r from-purple-400 to-green-400 bg-clip-text text-transparent">500+</div>
                            <div className="text-white/80 font-medium">Restaurants</div>
                            <div className="text-white/60 text-sm mt-1">Trusted clients</div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Right 3D Scene */}
                  <div className="relative">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="w-full h-[600px] rounded-2xl overflow-hidden shadow-2xl"
                    >
                      <Spline
                        scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode"
                        style={{ width: '100%', height: '100%' }}
                      />
                    </motion.div>
                  </div>
                </div>
              </div>
            </section>

            {/* Value Proposition Section */}
            <section className="relative z-10 py-32 bg-gradient-to-b from-black via-slate-900/30 to-black">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                  >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 backdrop-blur-md border border-emerald-500/20 rounded-full mb-8 shadow-lg shadow-emerald-500/10">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                      <span className="text-sm text-emerald-300 font-medium">Proven Results</span>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
                      Intelligence That
                      <span className="block bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">Drives Success</span>
                    </h2>
                    <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed font-light">
                      Every major restaurant decision powered by AI. From inventory to staffing, pricing to operations - we optimize it all.
                    </p>
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    {
                      metric: "40%",
                      label: "Average Profit Increase",
                      description: "Across all restaurant types and sizes",
                      trend: "+12% YoY"
                    },
                    {
                      metric: "$2.8M",
                      label: "Average Annual Savings",
                      description: "Per restaurant through optimization",
                      trend: "+18% YoY"
                    },
                    {
                      metric: "500+",
                      label: "Restaurants Optimized",
                      description: "From local favorites to national chains",
                      trend: "+35% MoM"
                    }
                  ].map((metric, index) => (
                    <motion.div
                      key={metric.label}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:scale-105 transition-all duration-300 shadow-2xl"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-3xl md:text-4xl font-black text-white">{metric.metric}</div>
                        <div className="text-sm text-emerald-400 font-semibold bg-emerald-500/20 px-2 py-1 rounded-full">
                          {metric.trend}
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2">{metric.label}</h3>
                      <p className="text-white/70 text-sm">{metric.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Interactive Demo Section */}
            <section className="relative z-10 py-32 bg-gradient-to-b from-slate-900/30 via-black to-slate-900/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500/10 to-red-500/10 backdrop-blur-md border border-orange-500/20 rounded-full mb-8 shadow-lg shadow-orange-500/10">
                      <Play className="w-4 h-4 text-orange-400" />
                      <span className="text-sm text-orange-300 font-medium">Interactive Experience</span>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-black text-white mb-8 leading-tight">
                      See Bionoryx AI in
                      <span className="block bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">Real Action</span>
                    </h2>
                    <p className="text-xl text-white/80 mb-10 leading-relaxed font-light">
                      Experience how our AI predicts demand, optimizes inventory, and maximizes profits in real-time with our interactive demo
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6">
                      <button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all duration-300 flex items-center gap-3 group shadow-2xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105">
                        <Play className="w-6 h-6" />
                        Try Interactive Demo
                        <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                      </button>
                      <button className="bg-white/5 hover:bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 flex items-center gap-3 border border-white/10 hover:border-white/20 shadow-lg hover:shadow-xl">
                        <Clock className="w-6 h-6" />
                        Watch 2-Min Video
                      </button>
                    </div>
                    <div className="mt-12 flex items-center gap-6">
                      <div className="flex -space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-black shadow-lg shadow-blue-500/25"></div>
                        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full border-4 border-black shadow-lg shadow-green-500/25"></div>
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full border-4 border-black shadow-lg shadow-purple-500/25"></div>
                        <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full border-4 border-black shadow-lg shadow-orange-500/25"></div>
                      </div>
                      <div>
                        <p className="text-white font-semibold">500+ Restaurants</p>
                        <p className="text-white/60 text-sm">Already optimizing with AI</p>
                      </div>
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                      <div className="aspect-video bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-green-500/20 rounded-2xl flex items-center justify-center mb-8 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
                        <div className="text-center relative z-10">
                          <Play className="w-20 h-20 text-white/80 mx-auto mb-6 drop-shadow-lg" />
                          <p className="text-white font-bold text-xl mb-2">Interactive Demo Preview</p>
                          <p className="text-white/70 text-sm">Experience real-time AI optimization</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 backdrop-blur-md border border-green-500/20 rounded-2xl p-6 hover:bg-green-500/20 transition-all duration-300">
                          <TrendingUp className="w-10 h-10 text-green-400 mb-4" />
                          <p className="text-white font-semibold text-lg mb-2">Revenue Prediction</p>
                          <p className="text-white/70 text-sm">Real-time forecasting with 98% accuracy</p>
                        </div>
                        <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-md border border-blue-500/20 rounded-2xl p-6 hover:bg-blue-500/20 transition-all duration-300">
                          <Target className="w-10 h-10 text-blue-400 mb-4" />
                          <p className="text-white font-semibold text-lg mb-2">Demand Optimization</p>
                          <p className="text-white/70 text-sm">Smart inventory management</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Core Technology Section */}
            <section id="features" className="relative z-10 py-32 bg-gradient-to-b from-black via-slate-900/20 to-black overflow-hidden">
              <div className="absolute inset-0">
                <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-to-r from-green-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
              </div>
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                  >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-500/10 to-purple-500/10 backdrop-blur-md border border-violet-500/20 rounded-full mb-8 shadow-lg shadow-violet-500/10">
                      <div className="w-2 h-2 bg-violet-400 rounded-full animate-pulse"></div>
                      <span className="text-sm text-violet-300 font-medium">Advanced AI Technology</span>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
                      Built for
                      <span className="block bg-gradient-to-r from-violet-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Scale & Performance</span>
                    </h2>
                    <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed font-light">
                      Enterprise-grade AI infrastructure designed to handle millions of data points with lightning-fast processing
                    </p>
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    {
                      icon: Brain,
                      title: "Neural Intelligence",
                      description: "Advanced machine learning models that continuously learn from your data, providing increasingly accurate predictions and insights.",
                      features: ["98% prediction accuracy", "Real-time learning", "Adaptive algorithms"],
                      gradient: "from-blue-500/20 to-indigo-500/20",
                      border: "border-blue-500/30",
                      iconColor: "text-blue-400",
                      shadow: "shadow-blue-500/20",
                      glow: "hover:shadow-blue-500/40"
                    },
                    {
                      icon: Zap,
                      title: "Lightning Automation",
                      description: "Instant automation of complex workflows with intelligent decision-making that scales with your business.",
                      features: ["Sub-second processing", "Zero downtime", "Auto-scaling infrastructure"],
                      gradient: "from-amber-500/20 to-orange-500/20",
                      border: "border-amber-500/30",
                      iconColor: "text-amber-400",
                      shadow: "shadow-amber-500/20",
                      glow: "hover:shadow-amber-500/40"
                    },
                    {
                      icon: TrendingUp,
                      title: "Predictive Optimization",
                      description: "Forecast market trends, optimize pricing strategies, and maximize profitability with data-driven precision.",
                      features: ["30-day forecasting", "Dynamic pricing", "Revenue optimization"],
                      gradient: "from-emerald-500/20 to-teal-500/20",
                      border: "border-emerald-500/30",
                      iconColor: "text-emerald-400",
                      shadow: "shadow-emerald-500/20",
                      glow: "hover:shadow-emerald-500/40"
                    }
                  ].map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className={`group bg-gradient-to-br ${feature.gradient} backdrop-blur-xl border ${feature.border} rounded-3xl p-8 hover:scale-105 transition-all duration-500 shadow-2xl ${feature.shadow} ${feature.glow} hover:-translate-y-2 relative overflow-hidden`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="relative z-10">
                        <div className="w-20 h-20 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:shadow-xl transition-all duration-300">
                          <feature.icon className={`w-10 h-10 ${feature.iconColor} group-hover:scale-110 transition-transform duration-300`} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-6 leading-tight group-hover:text-white transition-colors duration-300">{feature.title}</h3>
                        <p className="text-white/80 leading-relaxed font-light mb-6 group-hover:text-white/90 transition-colors duration-300">{feature.description}</p>

                        <div className="space-y-3">
                          {feature.features.map((item, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.4, delay: (index * 0.1) + (idx * 0.1) }}
                              viewport={{ once: true }}
                              className="flex items-center gap-3"
                            >
                              <div className={`w-1.5 h-1.5 rounded-full ${feature.iconColor.replace('text-', 'bg-')} opacity-60`}></div>
                              <span className="text-white/70 text-sm font-medium">{item}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

      {/* Social Proof Section */}
      <section className="relative z-10 py-32 bg-gradient-to-b from-black via-slate-900/20 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-md border border-purple-500/20 rounded-full mb-8 shadow-lg shadow-purple-500/10">
              <Star className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-300 font-medium">Trusted Worldwide</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
              Trusted by
              <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">Restaurant Leaders</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed font-light">
              Join hundreds of restaurants that have transformed their operations with Bionoryx AI
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {[
              {
                quote: "Bionoryx AI helped us reduce food waste by 40% and increase profits by 25% in just 3 months. The ROI was immediate and impressive.",
                author: "Sarah Chen",
                role: "Owner, Fusion Kitchen",
                initials: "SC",
                gradient: "from-blue-500/10 to-purple-500/10",
                border: "border-blue-500/20"
              },
              {
                quote: "The AI insights are incredible. We now know exactly what to order and when, saving us thousands monthly in inventory costs.",
                author: "Mike Rodriguez",
                role: "Manager, Pizza Palace",
                initials: "MR",
                gradient: "from-green-500/10 to-blue-500/10",
                border: "border-green-500/20"
              },
              {
                quote: "Finally, a solution that understands the restaurant business. The staff scheduling alone has been a game-changer for our operations.",
                author: "Emma Thompson",
                role: "CEO, Fresh Bites",
                initials: "ET",
                gradient: "from-orange-500/10 to-red-500/10",
                border: "border-orange-500/20"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`bg-gradient-to-br ${testimonial.gradient} backdrop-blur-xl border ${testimonial.border} rounded-3xl p-8 hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-2xl`}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mb-6 shadow-lg">
                  <span className="text-white font-bold text-lg">{testimonial.initials}</span>
                </div>
                <p className="text-white/90 italic mb-8 leading-relaxed font-light">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="border-t border-white/10 pt-6">
                  <p className="text-white font-bold text-lg mb-1">{testimonial.author}</p>
                  <p className="text-white/70 text-sm font-medium">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                number: "500+",
                label: "Restaurants",
                gradient: "from-blue-500/10 to-purple-500/10",
                border: "border-blue-500/20",
                textColor: "text-blue-300"
              },
              {
                number: "30%",
                label: "Avg. Cost Reduction",
                gradient: "from-green-500/10 to-blue-500/10",
                border: "border-green-500/20",
                textColor: "text-green-300"
              },
              {
                number: "25%",
                label: "Avg. Profit Increase",
                gradient: "from-purple-500/10 to-pink-500/10",
                border: "border-purple-500/20",
                textColor: "text-purple-300"
              },
              {
                number: "99.9%",
                label: "Uptime",
                gradient: "from-orange-500/10 to-red-500/10",
                border: "border-orange-500/20",
                textColor: "text-orange-300"
              }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`text-center bg-gradient-to-br ${stat.gradient} backdrop-blur-xl border ${stat.border} rounded-2xl p-6 hover:scale-105 transition-all duration-300 shadow-xl`}
              >
                <div className={`text-4xl md:text-5xl font-black ${stat.textColor} mb-3`}>{stat.number}</div>
                <div className="text-white/80 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Safety Section */}
      <section className="relative z-10 py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 backdrop-blur-sm border border-green-500/30 rounded-full mb-8">
                <Shield className="w-4 h-4 text-green-400" />
                <span className="text-sm text-green-400 font-semibold">Enterprise-Grade Security</span>
              </div>
              <h2 className="text-4xl font-bold text-white mb-4">
                Secure & Responsible AI
              </h2>
              <p className="text-xl text-white/70 max-w-3xl mx-auto">
                Enterprise-grade security with transparent AI practices that protect your data and ensure reliable operations
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "SOC 2 Certified",
                description: "Industry-leading security standards with regular third-party audits",
                color: "text-green-400"
              },
              {
                icon: Lock,
                title: "GDPR Compliant",
                description: "Full compliance with global data protection regulations",
                color: "text-blue-400"
              },
              {
                icon: Eye,
                title: "Transparent AI",
                description: "Explainable AI decisions with complete audit trails",
                color: "text-purple-400"
              },
              {
                icon: Server,
                title: "99.9% Uptime",
                description: "Reliable infrastructure you can depend on 24/7",
                color: "text-orange-400"
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-colors text-center"
              >
                <div className="w-16 h-16 bg-white/10 rounded-lg flex items-center justify-center mb-6 mx-auto">
                  <item.icon className={`w-8 h-8 ${item.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{item.title}</h3>
                <p className="text-white/70 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-16 bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20 rounded-xl p-8 text-center"
          >
            <Award className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-white mb-4">AI Safety First</h3>
            <p className="text-white/70 max-w-2xl mx-auto">
              Our AI systems undergo rigorous safety testing and include multiple fail-safe mechanisms to ensure reliable, ethical, and secure operations for your restaurant.
            </p>
            <div className="mt-6 flex justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                <span className="text-white/80 text-sm">Bias Detection</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                <span className="text-white/80 text-sm">Error Recovery</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                <span className="text-white/80 text-sm">Human Oversight</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="relative z-10 py-20 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 backdrop-blur-sm border border-blue-500/30 rounded-full mb-8">
                <BarChart3 className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-blue-400 font-semibold">Proven Results</span>
              </div>
              <h2 className="text-4xl font-bold text-white mb-4">
                Real Restaurant Transformations
              </h2>
              <p className="text-xl text-white/70 max-w-3xl mx-auto">
                See measurable results from restaurants using Bionoryx AI across different scenarios and business sizes
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: BarChart3,
                title: "Pizza Chain Optimization",
                before: "15% food waste",
                after: "3% food waste",
                result: "60% reduction in waste",
                savings: "$45K annual savings",
                color: "green"
              },
              {
                icon: TrendingUp,
                title: "Fine Dining Revenue Boost",
                before: "$2.1M monthly revenue",
                after: "$2.6M monthly revenue",
                result: "24% revenue increase",
                savings: "Dynamic pricing optimization",
                color: "blue"
              },
              {
                icon: Users,
                title: "Café Chain Scaling",
                before: "78% staff utilization",
                after: "92% staff utilization",
                result: "18% labor efficiency gain",
                savings: "AI-powered scheduling",
                color: "purple"
              }
            ].map((useCase, index) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-colors"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center mb-6">
                  <useCase.icon className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-6">{useCase.title}</h3>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="text-white/70 text-sm">Before Bionoryx</span>
                    <span className="text-red-400 font-semibold">{useCase.before}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="text-white/70 text-sm">After Bionoryx</span>
                    <span className={`text-${useCase.color}-400 font-semibold`}>{useCase.after}</span>
                  </div>
                </div>

                <div className={`bg-${useCase.color}-500/20 border border-${useCase.color}-500/30 rounded-lg p-4`}>
                  <p className={`text-${useCase.color}-400 font-semibold mb-1`}>{useCase.result}</p>
                  <p className={`text-${useCase.color}-400/80 text-sm`}>{useCase.savings}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-xl p-8">
              <Users className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-4">Join Industry Leaders</h3>
              <p className="text-white/70 max-w-2xl mx-auto mb-6">
                Restaurants of all sizes are achieving remarkable results. From local favorites to national chains, Bionoryx AI delivers measurable impact.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-white">500+</div>
                  <div className="text-white/60 text-sm">Restaurants</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">$120M+</div>
                  <div className="text-white/60 text-sm">Revenue Optimized</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">40%</div>
                  <div className="text-white/60 text-sm">Avg. Profit Increase</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">99.9%</div>
                  <div className="text-white/60 text-sm">Customer Satisfaction</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technical Infrastructure Section */}
      <section className="relative z-10 py-32 bg-gradient-to-b from-slate-900/20 via-black to-slate-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-md border border-cyan-500/20 rounded-full mb-8 shadow-lg shadow-cyan-500/10">
                <Server className="w-4 h-4 text-cyan-400" />
                <span className="text-sm text-cyan-300 font-medium">Enterprise Infrastructure</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
                Built for
                <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Global Scale</span>
              </h2>
              <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed font-light">
                Enterprise-grade infrastructure that processes billions of data points with 99.9% uptime and sub-millisecond latency
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {
                metric: "99.9%",
                label: "Uptime SLA",
                description: "Guaranteed availability",
                icon: Server,
                color: "text-green-400"
              },
              {
                metric: "<50ms",
                label: "Response Time",
                description: "Global average latency",
                icon: Zap,
                color: "text-yellow-400"
              },
              {
                metric: "10B+",
                label: "Data Points",
                description: "Processed daily",
                icon: BarChart3,
                color: "text-blue-400"
              },
              {
                metric: "256-bit",
                label: "Encryption",
                description: "End-to-end security",
                icon: Shield,
                color: "text-purple-400"
              }
            ].map((spec, index) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl text-center"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-md rounded-xl flex items-center justify-center mb-4 mx-auto shadow-lg">
                  <spec.icon className={`w-6 h-6 ${spec.color}`} />
                </div>
                <div className="text-2xl md:text-3xl font-black text-white mb-2">{spec.metric}</div>
                <div className="text-lg font-bold text-white mb-1">{spec.label}</div>
                <div className="text-white/60 text-sm">{spec.description}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-slate-800/50 via-slate-900/50 to-slate-800/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-bold text-white mb-4">Global Data Centers</h3>
                <p className="text-white/70 mb-4">Distributed infrastructure across 12 regions worldwide</p>
                <div className="flex justify-center lg:justify-start gap-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                  <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                  <span className="text-white/60 text-sm ml-2">12 Regions Active</span>
                </div>
              </div>

              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-4 relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full animate-pulse"></div>
                  <div className="relative w-full h-full bg-gradient-to-r from-slate-700 to-slate-800 rounded-full flex items-center justify-center">
                    <Server className="w-12 h-12 text-blue-400" />
                  </div>
                </div>
                <p className="text-white/80 font-semibold">Auto-Scaling Architecture</p>
              </div>

              <div className="text-center lg:text-right">
                <h3 className="text-2xl font-bold text-white mb-4">Zero Downtime</h3>
                <p className="text-white/70 mb-4">Continuous deployment with instant failover</p>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-green-400 text-sm font-semibold">All Systems Operational</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-32 bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 via-purple-600/80 to-green-600/80 backdrop-blur-sm"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white/5 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-8 shadow-lg shadow-white/10">
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-sm text-white font-medium">Start Your AI Journey Today</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 leading-tight">
              Ready to Transform
              <span className="block">Your Restaurant?</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-4xl mx-auto leading-relaxed font-light">
              Join thousands of restaurants that have already optimized their operations with Bionoryx AI
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="bg-white text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 hover:bg-white hover:text-white px-10 py-5 rounded-2xl text-xl font-bold transition-all duration-300 flex items-center gap-3 group shadow-2xl shadow-black/25 hover:shadow-black/40 hover:scale-105 border-2 border-white">
                <span>Start Free Trial</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-10 py-5 rounded-2xl text-xl font-semibold transition-all duration-300 flex items-center gap-3 border border-white/20 hover:border-white/30 shadow-lg hover:shadow-xl">
                <Clock className="w-6 h-6" />
                Schedule Demo
              </button>
            </div>
            <div className="mt-12 flex items-center justify-center gap-8 text-white/80">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-sm font-medium">Free 14-day trial</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span className="text-sm font-medium">No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span className="text-sm font-medium">Cancel anytime</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
          </motion.div>
        )}

        {/* Solutions Tab */}
        {activeTab === 'solutions' && (
          <motion.div
            key="solutions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 pt-20"
          >
            <section className="py-20 bg-black">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h1 className="text-5xl font-bold text-white mb-6">
                    AI Solutions for Restaurants
                  </h1>
                  <p className="text-xl text-white/70 max-w-3xl mx-auto">
                    Comprehensive AI-powered solutions designed to transform every aspect of your restaurant operations
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                    {
                      title: "Inventory Optimization",
                      description: "AI-powered inventory management that predicts demand, reduces waste, and optimizes ordering.",
                      features: ["Demand forecasting", "Automatic reordering", "Waste reduction analytics"]
                    },
                    {
                      title: "Staff Scheduling",
                      description: "Intelligent staff scheduling that optimizes labor costs while ensuring optimal service levels.",
                      features: ["Peak hour prediction", "Labor cost optimization", "Shift planning"]
                    },
                    {
                      title: "Menu Engineering",
                      description: "Data-driven menu optimization to maximize profitability and customer satisfaction.",
                      features: ["Profit analysis", "Customer preferences", "Dynamic pricing"]
                    },
                    {
                      title: "Customer Insights",
                      description: "Understand your customers better with AI-powered analytics and personalization.",
                      features: ["Customer segmentation", "Preference analysis", "Personalized recommendations"]
                    },
                    {
                      title: "Financial Analytics",
                      description: "Comprehensive financial insights to drive better business decisions.",
                      features: ["Revenue optimization", "Cost analysis", "Profit forecasting"]
                    },
                    {
                      title: "Operations Automation",
                      description: "Automate routine tasks and focus on what matters most - your customers.",
                      features: ["Process automation", "Quality control", "Performance monitoring"]
                    }
                  ].map((solution, index) => (
                    <motion.div
                      key={solution.title}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-colors"
                    >
                      <h3 className="text-2xl font-semibold text-white mb-4">{solution.title}</h3>
                      <p className="text-white/70 mb-6">{solution.description}</p>
                      <ul className="space-y-2">
                        {solution.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-white/80">
                            <CheckCircle className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {/* Features Tab */}
        {activeTab === 'features' && (
          <motion.div
            key="features"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 pt-20"
          >
            <section className="py-20 bg-black">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h1 className="text-5xl font-bold text-white mb-6">
                    Powerful AI Features
                  </h1>
                  <p className="text-xl text-white/70 max-w-3xl mx-auto">
                    Cutting-edge AI capabilities designed specifically for restaurant success
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  {[
                    {
                      icon: Brain,
                      title: "Advanced Machine Learning",
                      description: "Our proprietary AI models learn from millions of data points to provide accurate predictions and insights.",
                      details: [
                        "Neural network-based forecasting",
                        "Continuous learning from your data",
                        "Industry-leading accuracy rates"
                      ]
                    },
                    {
                      icon: Zap,
                      title: "Real-time Processing",
                      description: "Process vast amounts of data in real-time to provide instant insights and recommendations.",
                      details: [
                        "Sub-second response times",
                        "24/7 continuous monitoring",
                        "Instant alerts and notifications"
                      ]
                    },
                    {
                      icon: Sparkles,
                      title: "Predictive Analytics",
                      description: "Anticipate trends, demands, and opportunities before they happen.",
                      details: [
                        "Demand forecasting up to 30 days",
                        "Seasonal trend analysis",
                        "Competitor intelligence"
                      ]
                    },
                    {
                      icon: Bot,
                      title: "Intelligent Automation",
                      description: "Automate complex decision-making processes while maintaining human oversight.",
                      details: [
                        "Automated inventory reordering",
                        "Smart staff scheduling",
                        "Dynamic pricing optimization"
                      ]
                    }
                  ].map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8"
                    >
                      <div className="flex items-start space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                          <feature.icon className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-semibold text-white mb-4">{feature.title}</h3>
                          <p className="text-white/70 mb-6">{feature.description}</p>
                          <ul className="space-y-2">
                            {feature.details.map((detail, idx) => (
                              <li key={idx} className="flex items-center text-white/80">
                                <div className="w-2 h-2 bg-blue-400 rounded-full mr-3 flex-shrink-0"></div>
                                {detail}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {/* Pricing Tab */}
        {activeTab === 'pricing' && (
          <motion.div
            key="pricing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 pt-20"
          >
            <section className="py-20 bg-black">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h1 className="text-5xl font-bold text-white mb-6">
                    Simple, Transparent Pricing
                  </h1>
                  <p className="text-xl text-white/70 max-w-3xl mx-auto">
                    Choose the plan that fits your restaurant&apos;s needs and scale as you grow
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                  {[
                    {
                      name: "Starter",
                      price: "$99",
                      period: "/month",
                      description: "Perfect for small restaurants getting started with AI",
                      features: [
                        "Basic inventory tracking",
                        "Staff scheduling assistant",
                        "Email support",
                        "Basic analytics",
                        "Up to 50 orders/day"
                      ],
                      popular: false
                    },
                    {
                      name: "Professional",
                      price: "$299",
                      period: "/month",
                      description: "Advanced AI features for growing restaurants",
                      features: [
                        "Advanced inventory optimization",
                        "AI-powered scheduling",
                        "Predictive analytics",
                        "Priority support",
                        "Custom integrations",
                        "Unlimited orders"
                      ],
                      popular: true
                    },
                    {
                      name: "Enterprise",
                      price: "Custom",
                      period: "",
                      description: "Full-suite AI solution for large restaurant chains",
                      features: [
                        "Everything in Professional",
                        "Custom AI models",
                        "Dedicated success manager",
                        "White-label solution",
                        "API access",
                        "Multi-location support"
                      ],
                      popular: false
                    }
                  ].map((plan, index) => (
                    <motion.div
                      key={plan.name}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className={`relative bg-white/5 backdrop-blur-sm border rounded-xl p-8 ${
                        plan.popular
                          ? 'border-blue-400/50 bg-white/10'
                          : 'border-white/10 hover:bg-white/10'
                      } transition-colors`}
                    >
                      {plan.popular && (
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                          <span className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                            Most Popular
                          </span>
                        </div>
                      )}

                      <div className="text-center mb-8">
                        <h3 className="text-2xl font-semibold text-white mb-4">{plan.name}</h3>
                        <div className="flex items-baseline justify-center">
                          <span className="text-4xl font-bold text-white">{plan.price}</span>
                          <span className="text-white/70 ml-1">{plan.period}</span>
                        </div>
                        <p className="text-white/70 mt-2">{plan.description}</p>
                      </div>

                      <ul className="space-y-4 mb-8">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-white/80">
                            <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                        plan.popular
                          ? 'bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white'
                          : 'bg-white/10 hover:bg-white/20 text-white'
                      }`}>
                        {plan.name === 'Enterprise' ? 'Contact Sales' : 'Start Free Trial'}
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {/* Enterprise Tab */}
        {activeTab === 'enterprise' && (
          <motion.div
            key="enterprise"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 pt-20"
          >
            <section className="py-20 bg-black">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h1 className="text-5xl font-bold text-white mb-6">
                    Enterprise AI Solutions
                  </h1>
                  <p className="text-xl text-white/70 max-w-3xl mx-auto">
                    Custom AI solutions designed for large restaurant chains and enterprise-level operations
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-8">Why Choose Enterprise?</h2>
                    <div className="space-y-6">
                      {[
                        {
                          title: "Custom AI Models",
                          description: "Tailored AI models trained on your specific data and business requirements."
                        },
                        {
                          title: "Multi-Location Support",
                          description: "Seamlessly manage operations across hundreds of locations with centralized intelligence."
                        },
                        {
                          title: "Advanced Integrations",
                          description: "Connect with your existing enterprise systems, ERPs, and third-party services."
                        },
                        {
                          title: "Dedicated Support",
                          description: "24/7 dedicated support team with enterprise-grade SLAs and response times."
                        }
                      ].map((item, index) => (
                        <div key={index} className="flex items-start space-x-4">
                          <CheckCircle className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                          <div>
                            <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                            <p className="text-white/70">{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8">
                    <h3 className="text-2xl font-semibold text-white mb-6">Enterprise Features</h3>
                    <div className="grid grid-cols-1 gap-4">
                      {[
                        "Custom AI model development",
                        "White-label solutions",
                        "Advanced API access",
                        "Real-time data synchronization",
                        "Custom reporting dashboards",
                        "Priority feature requests",
                        "On-premise deployment options",
                        "Compliance & security audits"
                      ].map((feature, index) => (
                        <div key={index} className="flex items-center text-white/80">
                          <Star className="w-4 h-4 text-yellow-400 mr-3 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <div className="bg-gradient-to-r from-blue-500 to-green-500 rounded-xl p-8 mb-8">
                    <h3 className="text-2xl font-bold text-white mb-4">Ready to Scale with AI?</h3>
                    <p className="text-white/90 mb-6">
                      Contact our enterprise sales team to discuss your specific requirements and get a custom solution tailored for your business.
                    </p>
                    <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
                      Contact Enterprise Sales
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Chatbot */}
      <div className="fixed bottom-6 right-6 z-50">
        {/* Chat Toggle Button */}
        <motion.button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isChatOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <MessageCircle className="w-6 h-6 text-white" />
          )}
        </motion.button>

        {/* Chat Window */}
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-20 right-0 w-96 h-[500px] bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden"
            >
              {/* Chat Header */}
              <div className="bg-gradient-to-r from-blue-500 to-green-500 p-4 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Bot className="w-6 h-6" />
                    <div>
                      <h3 className="font-semibold">Bionoryx AI Assistant</h3>
                      <p className="text-sm text-white/80">Online • Restaurant Expert</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsChatOpen(false)}
                    className="text-white/80 hover:text-white"
                  >
                    <Close className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Chat Messages */}
              <div 
                ref={chatContainerRef}
                className="flex-1 p-4 overflow-y-auto bg-gray-50 h-[380px]"
              >
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.sender === 'user'
                            ? 'bg-blue-500 text-white'
                            : 'bg-white text-gray-800 border border-gray-200'
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {message.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-white text-gray-800 border border-gray-200 px-4 py-2 rounded-lg">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input */}
              <div className="p-4 bg-white border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask me about restaurant optimization..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim()}
                    className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Newsletter Section */}
      <section className="relative z-10 py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Stay Updated with AI Restaurant Insights
          </h2>
          <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
            Get the latest tips, industry trends, and product updates delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2">
              Subscribe
              <Mail className="w-4 h-4" />
            </button>
          </div>
          <p className="text-sm text-white/50 mt-4">
            Join 10,000+ restaurant owners getting weekly insights • Unsubscribe anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Bionoryx</span>
              </div>
              <p className="text-white/70 mb-6 max-w-md">
                Transforming restaurants worldwide with AI-powered insights, automation, and optimization tools designed for the modern food service industry.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-white/50 hover:text-white transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-white/50 hover:text-white transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="text-white/50 hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-white/50 hover:text-white transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Product */}
            <div>
              <h3 className="text-white font-semibold mb-4">Product</h3>
              <ul className="space-y-3">
                <li><a href="/solutions" className="text-white/70 hover:text-white transition-colors">Solutions</a></li>
                <li><a href="/features" className="text-white/70 hover:text-white transition-colors">Features</a></li>
                <li><a href="/pricing" className="text-white/70 hover:text-white transition-colors">Pricing</a></li>
                <li><a href="/enterprise" className="text-white/70 hover:text-white transition-colors">Enterprise</a></li>
                <li><a href="/api" className="text-white/70 hover:text-white transition-colors">API</a></li>
                <li><a href="/security" className="text-white/70 hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-white font-semibold mb-4">Resources</h3>
              <ul className="space-y-3">
                <li><a href="/resources" className="text-white/70 hover:text-white transition-colors">Documentation</a></li>
                <li><a href="/blog" className="text-white/70 hover:text-white transition-colors">Blog</a></li>
                <li><a href="/help" className="text-white/70 hover:text-white transition-colors">Help Center</a></li>
                <li><a href="/status" className="text-white/70 hover:text-white transition-colors">System Status</a></li>
                <li><a href="/changelog" className="text-white/70 hover:text-white transition-colors">Changelog</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-white font-semibold mb-4">Company</h3>
              <ul className="space-y-3">
                <li><a href="/about" className="text-white/70 hover:text-white transition-colors">About</a></li>
                <li><a href="/contact" className="text-white/70 hover:text-white transition-colors">Contact</a></li>
                <li><a href="/press" className="text-white/70 hover:text-white transition-colors">Press Kit</a></li>
                <li><a href="/privacy" className="text-white/70 hover:text-white transition-colors">Privacy</a></li>
                <li><a href="/terms" className="text-white/70 hover:text-white transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/50 text-sm">
              © 2024 Bionoryx AI. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <a href="/status" className="text-green-400 flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                All systems operational
              </a>
              <a href="/changelog" className="text-white/50 hover:text-white text-sm transition-colors">
                v2.1.0
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-10 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-20 w-3 h-3 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 left-1/4 w-1 h-1 bg-yellow-400 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
    </div>
    </>
  )
}