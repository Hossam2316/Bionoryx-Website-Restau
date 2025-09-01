'use client'

import { motion } from 'framer-motion'
import { 
  Shield, 
  Users, 
  Building, 
  Globe, 
  Lock, 
  Zap, 
  BarChart3, 
  Headphones,
  CheckCircle,
  Star,
  ArrowRight,
  Building2,
  Network,
  Database,
  Cloud
} from 'lucide-react'

export default function EnterprisePage() {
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
                <Building2 className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-blue-300">Enterprise Solutions</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Enterprise
                <span className="block bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                  Restaurant Intelligence
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed">
                Scale your restaurant empire with enterprise-grade AI solutions. 
                Trusted by Fortune 500 companies and global restaurant chains.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center gap-2 group">
                  Contact Sales
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors flex items-center gap-2">
                  <Headphones className="w-5 h-5" />
                  Schedule Demo
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enterprise Features */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Enterprise-Grade Features
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Built for scale, security, and compliance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Enterprise Security",
                description: "SOC 2 Type II, GDPR, HIPAA compliant with end-to-end encryption and advanced threat protection.",
                features: ["SSO Integration", "Role-based Access", "Audit Logs"]
              },
              {
                icon: Globe,
                title: "Global Infrastructure",
                description: "Multi-region deployment with 99.9% uptime SLA and disaster recovery across continents.",
                features: ["CDN Network", "Auto-scaling", "Backup Systems"]
              },
              {
                icon: Users,
                title: "Unlimited Users",
                description: "Scale from 10 to 10,000+ users with advanced team management and collaboration tools.",
                features: ["Team Hierarchies", "Permission Groups", "Activity Tracking"]
              },
              {
                icon: Database,
                title: "Advanced Analytics",
                description: "Real-time business intelligence with custom dashboards and predictive modeling.",
                features: ["Custom Reports", "Data Export", "API Access"]
              },
              {
                icon: Network,
                title: "API & Integrations",
                description: "Connect with your existing systems through our comprehensive API and 100+ integrations.",
                features: ["REST API", "Webhooks", "Custom Connectors"]
              },
              {
                icon: Headphones,
                title: "24/7 Support",
                description: "Dedicated account managers, priority support, and custom training programs.",
                features: ["Phone Support", "On-site Training", "Success Manager"]
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-colors"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{feature.title}</h3>
                <p className="text-white/70 leading-relaxed mb-6">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.features.map((item) => (
                    <li key={item} className="flex items-center text-sm text-white/60">
                      <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Join thousands of enterprise restaurants worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8">
              <div className="text-4xl font-bold text-white mb-2">500+</div>
              <div className="text-white/60">Enterprise Customers</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8">
              <div className="text-4xl font-bold text-white mb-2">99.9%</div>
              <div className="text-white/60">Uptime SLA</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8">
              <div className="text-4xl font-bold text-white mb-2">24/7</div>
              <div className="text-white/60">Enterprise Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Scale Your Restaurant Empire?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Get in touch with our enterprise team to discuss your specific needs and requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Contact Sales Team
            </button>
            <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Download Enterprise Brochure
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
