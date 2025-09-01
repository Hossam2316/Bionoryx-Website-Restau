'use client'

import { motion } from 'framer-motion'
import { 
  Shield, 
  Lock, 
  Eye, 
  CheckCircle, 
  Award, 
  Star, 
  ArrowRight, 
  FileText,
  Globe,
  Database,
  Network,
  Users,
  Clock,
  AlertTriangle,
  Zap,
  Building,
  FileCheck
} from 'lucide-react'

export default function SecurityPage() {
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
                <Shield className="w-4 h-4 text-green-400" />
                <span className="text-sm text-green-300">Security & Trust</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Enterprise-Grade
                <span className="block bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                  Security
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed">
                Your data security is our top priority. We implement industry-leading security measures 
                to protect your restaurant's sensitive information and ensure compliance with global standards.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center gap-2 group">
                  Security Whitepaper
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors flex items-center gap-2">
                  <FileCheck className="w-5 h-5" />
                  View Certifications
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Security Features
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Comprehensive security measures to protect your data
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Lock,
                title: "End-to-End Encryption",
                description: "All data is encrypted in transit and at rest using AES-256 encryption.",
                features: ["TLS 1.3", "AES-256", "Key Management"],
                color: "from-blue-500 to-cyan-500"
              },
              {
                icon: Shield,
                title: "SOC 2 Type II",
                description: "Certified compliance with SOC 2 Type II standards for security and availability.",
                features: ["Annual Audits", "Continuous Monitoring", "Compliance Reports"],
                color: "from-green-500 to-emerald-500"
              },
              {
                icon: Users,
                title: "Role-Based Access",
                description: "Granular access controls with role-based permissions and SSO integration.",
                features: ["RBAC", "SSO Support", "Audit Logs"],
                color: "from-purple-500 to-pink-500"
              },
              {
                icon: Network,
                title: "Network Security",
                description: "Advanced network security with DDoS protection and intrusion detection.",
                features: ["DDoS Protection", "WAF", "Intrusion Detection"],
                color: "from-orange-500 to-red-500"
              },
              {
                icon: Database,
                title: "Data Protection",
                description: "Comprehensive data protection with backup, recovery, and retention policies.",
                features: ["Automated Backups", "Point-in-Time Recovery", "Data Retention"],
                color: "from-indigo-500 to-purple-500"
              },
              {
                icon: Globe,
                title: "Global Compliance",
                description: "Compliance with GDPR, HIPAA, and other global data protection regulations.",
                features: ["GDPR", "HIPAA", "CCPA"],
                color: "from-yellow-500 to-orange-500"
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
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center mb-6`}>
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

      {/* Compliance & Certifications */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Compliance & Certifications
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Meeting the highest standards for security and compliance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "SOC 2 Type II",
                description: "Security, availability, and confidentiality controls",
                status: "Certified",
                icon: Certificate,
                color: "from-green-500 to-emerald-500"
              },
              {
                name: "GDPR",
                description: "EU data protection and privacy regulation",
                status: "Compliant",
                icon: Globe,
                color: "from-blue-500 to-cyan-500"
              },
              {
                name: "HIPAA",
                description: "Healthcare data protection standards",
                status: "Compliant",
                icon: Shield,
                color: "from-purple-500 to-pink-500"
              },
              {
                name: "ISO 27001",
                description: "Information security management system",
                status: "In Progress",
                icon: Award,
                color: "from-orange-500 to-red-500"
              }
            ].map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center hover:bg-white/10 transition-colors"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${cert.color} rounded-lg flex items-center justify-center mx-auto mb-6`}>
                  <cert.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{cert.name}</h3>
                <p className="text-white/70 text-sm mb-4">{cert.description}</p>
                <span className="text-sm bg-green-500/20 text-green-300 px-3 py-1 rounded-full">
                  {cert.status}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Stats */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Security by the Numbers
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Our commitment to security in action
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "99.99%", label: "Uptime SLA", icon: Clock },
              { number: "0", label: "Security Breaches", icon: Shield },
              { number: "256-bit", label: "Encryption", icon: Lock },
              { number: "24/7", label: "Security Monitoring", icon: Eye }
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

      {/* Trust Center */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Trust Center
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Transparency and accountability in everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-8">Data Privacy</h3>
              <div className="space-y-6">
                {[
                  "We never sell your data to third parties",
                  "You own and control your data completely",
                  "Data is processed only for service delivery",
                  "Right to data deletion and portability",
                  "Transparent data processing practices"
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-white/70">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-8">Security Practices</h3>
              <div className="space-y-6">
                {[
                  "Regular security audits and penetration testing",
                  "Employee security training and background checks",
                  "Incident response and disaster recovery plans",
                  "Vendor security assessments",
                  "Security bug bounty program"
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-white/70">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Have Security Questions?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Our security team is here to answer your questions and provide detailed information about our security practices.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Contact Security Team
            </button>
            <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Download Security Whitepaper
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
