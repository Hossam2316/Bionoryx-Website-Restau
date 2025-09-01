'use client'

import { motion } from 'framer-motion'
import { 
  Code, 
  FileCode, 
  Zap, 
  BookOpen, 
  ArrowRight, 
  Copy, 
  CheckCircle,
  Search,
  Filter,
  Terminal,
  Database,
  Globe,
  Shield,
  Clock,
  Star,
  Download,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  Play,
  Key
} from 'lucide-react'

export default function APIPage() {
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
                <Code className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-blue-300">API Documentation</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Bionoryx
                <span className="block bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                  API Reference
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed">
                Integrate Bionoryx AI into your applications with our comprehensive REST API. 
                Build powerful restaurant management solutions with real-time data and AI insights.
              </p>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto mb-8">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search API endpoints, methods, or examples..."
                    className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg pl-12 pr-4 py-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  All Endpoints
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
                  <Code className="w-4 h-4" />
                  Code Examples
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Guides
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Quick Start
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Get up and running with the Bionoryx API in minutes
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Get Your API Key",
                description: "Sign up for a free account and generate your API key from the dashboard.",
                code: "curl -X POST https://api.bionoryx.com/v1/auth\n  -H 'Content-Type: application/json'\n  -d '{\"email\": \"your@email.com\"}'",
                icon: Key
              },
              {
                step: "2",
                title: "Make Your First Request",
                description: "Test the API with a simple request to get restaurant analytics.",
                code: "curl -X GET https://api.bionoryx.com/v1/analytics\n  -H 'Authorization: Bearer YOUR_API_KEY'\n  -H 'Content-Type: application/json'",
                icon: Zap
              },
              {
                step: "3",
                title: "Integrate & Scale",
                description: "Build your application using our comprehensive endpoints and SDKs.",
                code: "npm install @bionoryx/sdk\n\nimport { BionoryxAPI } from '@bionoryx/sdk';\nconst api = new BionoryxAPI('YOUR_API_KEY');",
                icon: Code
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">{item.step}</span>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{item.title}</h3>
                <p className="text-white/70 leading-relaxed mb-6">{item.description}</p>
                <div className="bg-gray-800 rounded-lg p-4 font-mono text-sm text-green-400 overflow-x-auto">
                  <pre>{item.code}</pre>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* API Endpoints */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              API Endpoints
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Complete reference for all available endpoints
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                method: "GET",
                endpoint: "/v1/analytics",
                title: "Get Analytics",
                description: "Retrieve comprehensive analytics data for your restaurant.",
                color: "from-green-500 to-emerald-500"
              },
              {
                method: "POST",
                endpoint: "/v1/inventory/optimize",
                title: "Optimize Inventory",
                description: "Get AI-powered inventory optimization recommendations.",
                color: "from-blue-500 to-cyan-500"
              },
              {
                method: "GET",
                endpoint: "/v1/staff/schedule",
                title: "Get Staff Schedule",
                description: "Retrieve current and optimized staff scheduling data.",
                color: "from-purple-500 to-pink-500"
              },
              {
                method: "POST",
                endpoint: "/v1/menu/analyze",
                title: "Analyze Menu Performance",
                description: "Get detailed analysis of menu item performance and recommendations.",
                color: "from-orange-500 to-red-500"
              },
              {
                method: "GET",
                endpoint: "/v1/customers/insights",
                title: "Customer Insights",
                description: "Retrieve customer behavior insights and segmentation data.",
                color: "from-indigo-500 to-purple-500"
              },
              {
                method: "POST",
                endpoint: "/v1/predictions/demand",
                title: "Demand Prediction",
                description: "Get AI-powered demand forecasts for menu items and ingredients.",
                color: "from-yellow-500 to-orange-500"
              }
            ].map((endpoint, index) => (
              <motion.div
                key={endpoint.endpoint}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-colors cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className={`px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r ${endpoint.color} text-white`}>
                      {endpoint.method}
                    </div>
                    <code className="text-lg font-mono text-blue-400">{endpoint.endpoint}</code>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{endpoint.title}</h3>
                <p className="text-white/70 mb-4">{endpoint.description}</p>
                <div className="flex items-center gap-4 text-sm text-white/50">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    Real-time
                  </span>
                  <span className="flex items-center gap-1">
                    <Shield className="w-4 h-4" />
                    Authenticated
                  </span>
                  <span className="flex items-center gap-1">
                    <Database className="w-4 h-4" />
                    JSON Response
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Examples */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Code Examples
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Ready-to-use code snippets in your favorite programming languages
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              {
                language: "JavaScript",
                title: "Get Restaurant Analytics",
                description: "Fetch comprehensive analytics data using JavaScript.",
                code: `const response = await fetch('https://api.bionoryx.com/v1/analytics', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
});

const analytics = await response.json();
console.log(analytics);`,
                color: "from-yellow-500 to-orange-500"
              },
              {
                language: "Python",
                title: "Optimize Inventory",
                description: "Get AI-powered inventory recommendations using Python.",
                code: `import requests

response = requests.post(
    'https://api.bionoryx.com/v1/inventory/optimize',
    headers={
        'Authorization': 'Bearer YOUR_API_KEY',
        'Content-Type': 'application/json'
    },
    json={
        'restaurant_id': 'your_restaurant_id',
        'optimization_type': 'waste_reduction'
    }
)

optimization = response.json()
print(optimization)`,
                color: "from-blue-500 to-cyan-500"
              },
              {
                language: "cURL",
                title: "Staff Scheduling",
                description: "Retrieve staff scheduling data using cURL.",
                code: `curl -X GET https://api.bionoryx.com/v1/staff/schedule \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "restaurant_id": "your_restaurant_id",
    "date_range": {
      "start": "2024-01-01",
      "end": "2024-01-31"
    }
  }'`,
                color: "from-green-500 to-emerald-500"
              },
              {
                language: "React",
                title: "Real-time Dashboard",
                description: "Build a real-time dashboard with React hooks.",
                code: `import { useState, useEffect } from 'react';

function AnalyticsDashboard() {
  const [analytics, setAnalytics] = useState(null);
  
  useEffect(() => {
    const fetchAnalytics = async () => {
      const response = await fetch('/api/analytics');
      const data = await response.json();
      setAnalytics(data);
    };
    
    fetchAnalytics();
    const interval = setInterval(fetchAnalytics, 30000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div>
      {analytics && (
        <div>Revenue: ${analytics.revenue}</div>
      )}
    </div>
  );
}`,
                color: "from-purple-500 to-pink-500"
              }
            ].map((example, index) => (
              <motion.div
                key={example.language}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 bg-gradient-to-r ${example.color} rounded-lg flex items-center justify-center`}>
                    <Code className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{example.language}</h3>
                    <p className="text-sm text-white/60">{example.title}</p>
                  </div>
                </div>
                <p className="text-white/70 mb-6">{example.description}</p>
                <div className="bg-gray-800 rounded-lg p-4 font-mono text-sm text-green-400 overflow-x-auto">
                  <pre>{example.code}</pre>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SDKs & Libraries */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              SDKs & Libraries
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Official SDKs and libraries for popular programming languages
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "JavaScript/TypeScript",
                version: "v2.1.0",
                install: "npm install @bionoryx/sdk",
                icon: "⚡",
                color: "from-yellow-500 to-orange-500"
              },
              {
                name: "Python",
                version: "v1.8.2",
                install: "pip install bionoryx",
                icon: "🐍",
                color: "from-blue-500 to-cyan-500"
              },
              {
                name: "React",
                version: "v1.5.0",
                install: "npm install @bionoryx/react",
                icon: "⚛️",
                color: "from-purple-500 to-pink-500"
              },
              {
                name: "Node.js",
                version: "v2.0.1",
                install: "npm install bionoryx-node",
                icon: "🟢",
                color: "from-green-500 to-emerald-500"
              }
            ].map((sdk, index) => (
              <motion.div
                key={sdk.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center hover:bg-white/10 transition-colors cursor-pointer"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${sdk.color} rounded-lg flex items-center justify-center mx-auto mb-6 text-3xl`}>
                  {sdk.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{sdk.name}</h3>
                <p className="text-sm text-blue-400 mb-4">v{sdk.version}</p>
                <div className="bg-gray-800 rounded-lg p-3 font-mono text-sm text-green-400 mb-4">
                  {sdk.install}
                </div>
                <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors text-sm">
                  View Docs
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Build with Bionoryx API?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Start integrating AI-powered restaurant management into your applications today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Get API Key
            </button>
            <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              View Full Documentation
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
