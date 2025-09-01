'use client'

import { motion } from 'framer-motion'
import { FileText, Scale, AlertTriangle, Users, Shield } from 'lucide-react'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative pt-20 pb-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full mb-8">
                <Scale className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-purple-300">Terms of Service</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Terms of
                <span className="block bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                  Service
                </span>
              </h1>

              <p className="text-xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed">
                Please read these terms carefully before using Bionoryx AI services.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="relative z-10 py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg prose-invert max-w-none">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-white/60 mb-8">Last updated: December 15, 2024</p>

              <div className="space-y-12">
                {/* Agreement */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <FileText className="w-6 h-6 text-blue-400" />
                    Agreement to Terms
                  </h2>
                  <p className="text-white/70 leading-relaxed">
                    By accessing or using Bionoryx AI ("we," "our," or "us"), you agree to be bound by these Terms of Service
                    ("Terms"). If you disagree with any part of these terms, you may not access our services.
                  </p>
                </div>

                {/* Services */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Services</h2>
                  <p className="text-white/70 leading-relaxed mb-4">
                    Bionoryx AI provides AI-powered restaurant management solutions including:
                  </p>
                  <ul className="text-white/70 space-y-2 ml-6">
                    <li>• Inventory management and optimization</li>
                    <li>• Staff scheduling and labor management</li>
                    <li>• Sales analytics and forecasting</li>
                    <li>• Menu engineering and pricing optimization</li>
                    <li>• Customer insights and personalization</li>
                    <li>• Operational efficiency tools</li>
                  </ul>
                </div>

                {/* User Accounts */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <Users className="w-6 h-6 text-green-400" />
                    User Accounts
                  </h2>
                  <p className="text-white/70 leading-relaxed mb-4">
                    To use our services, you must create an account. You agree to:
                  </p>
                  <ul className="text-white/70 space-y-2 ml-6">
                    <li>• Provide accurate and complete information</li>
                    <li>• Maintain the security of your account credentials</li>
                    <li>• Notify us immediately of any unauthorized use</li>
                    <li>• Be responsible for all activities under your account</li>
                    <li>• Use only one account per restaurant location</li>
                  </ul>
                </div>

                {/* Acceptable Use */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <Shield className="w-6 h-6 text-yellow-400" />
                    Acceptable Use Policy
                  </h2>
                  <p className="text-white/70 leading-relaxed mb-4">You agree not to:</p>
                  <ul className="text-white/70 space-y-2 ml-6">
                    <li>• Use the service for any illegal or unauthorized purpose</li>
                    <li>• Share your account credentials with others</li>
                    <li>• Attempt to reverse engineer or modify our AI models</li>
                    <li>• Upload malicious code or viruses</li>
                    <li>• Violate any applicable laws or regulations</li>
                    <li>• Interfere with the service's security or performance</li>
                    <li>• Use automated tools to access the service without permission</li>
                  </ul>
                </div>

                {/* Payment Terms */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Payment Terms</h2>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3">Billing</h3>
                      <ul className="text-white/70 space-y-2 ml-6">
                        <li>• Services are billed in advance on a monthly or annual basis</li>
                        <li>• Payment is due on the date specified in your invoice</li>
                        <li>• We accept major credit cards and ACH transfers</li>
                        <li>• All fees are non-refundable except as expressly stated</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3">Free Trial</h3>
                      <ul className="text-white/70 space-y-2 ml-6">
                        <li>• Free trial period is 14 days from account creation</li>
                        <li>• You must cancel before trial ends to avoid charges</li>
                        <li>• Trial includes full access to all features</li>
                        <li>• We may terminate trial access at any time</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Intellectual Property */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Intellectual Property</h2>
                  <p className="text-white/70 leading-relaxed mb-4">
                    Bionoryx AI and its licensors retain all rights, title, and interest in:
                  </p>
                  <ul className="text-white/70 space-y-2 ml-6">
                    <li>• Our AI models, algorithms, and technology</li>
                    <li>• Software, code, and user interfaces</li>
                    <li>• Brand names, trademarks, and logos</li>
                    <li>• Content, documentation, and materials</li>
                  </ul>
                  <p className="text-white/70 leading-relaxed mt-4">
                    You retain ownership of your data and content. You grant us a license to use your data
                    solely for providing our services to you.
                  </p>
                </div>

                {/* Data Privacy */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Data Privacy and Security</h2>
                  <p className="text-white/70 leading-relaxed mb-4">
                    Your privacy is important to us. Our data practices are governed by our Privacy Policy, which:
                  </p>
                  <ul className="text-white/70 space-y-2 ml-6">
                    <li>• Explains what data we collect and how we use it</li>
                    <li>• Describes our security measures and safeguards</li>
                    <li>• Outlines your rights regarding your data</li>
                    <li>• Details how we protect and store your information</li>
                  </ul>
                </div>

                {/* Service Availability */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Service Availability</h2>
                  <p className="text-white/70 leading-relaxed mb-4">
                    We strive for high availability but cannot guarantee uninterrupted service:
                  </p>
                  <ul className="text-white/70 space-y-2 ml-6">
                    <li>• Service Level Agreement: 99.9% uptime</li>
                    <li>• Scheduled maintenance windows: Announced in advance</li>
                    <li>• Emergency maintenance: May occur without notice</li>
                    <li>• Third-party service dependencies may affect availability</li>
                  </ul>
                </div>

                {/* Termination */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <AlertTriangle className="w-6 h-6 text-red-400" />
                    Termination
                  </h2>
                  <p className="text-white/70 leading-relaxed mb-4">Either party may terminate this agreement:</p>
                  <ul className="text-white/70 space-y-2 ml-6">
                    <li>• You may cancel your account at any time</li>
                    <li>• We may terminate for violation of these terms</li>
                    <li>• We may terminate with 30 days notice for non-payment</li>
                    <li>• Termination does not relieve payment obligations</li>
                    <li>• We will provide data export within 30 days of termination</li>
                  </ul>
                </div>

                {/* Limitation of Liability */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Limitation of Liability</h2>
                  <p className="text-white/70 leading-relaxed mb-4">
                    To the maximum extent permitted by law, Bionoryx AI shall not be liable for:
                  </p>
                  <ul className="text-white/70 space-y-2 ml-6">
                    <li>• Indirect, incidental, or consequential damages</li>
                    <li>• Loss of profits, revenue, or data</li>
                    <li>• Service interruptions or downtime</li>
                    <li>• Third-party actions or content</li>
                    <li>• Damages exceeding the amount paid in the 12 months preceding the claim</li>
                  </ul>
                </div>

                {/* Dispute Resolution */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Dispute Resolution</h2>
                  <p className="text-white/70 leading-relaxed mb-4">
                    Any disputes arising from these terms shall be resolved through:
                  </p>
                  <ul className="text-white/70 space-y-2 ml-6">
                    <li>• Good faith negotiation between the parties</li>
                    <li>• Mediation before commencing legal action</li>
                    <li>• Binding arbitration in accordance with applicable laws</li>
                    <li>• Courts of competent jurisdiction for legal proceedings</li>
                  </ul>
                </div>

                {/* Governing Law */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Governing Law</h2>
                  <p className="text-white/70 leading-relaxed">
                    These terms shall be governed by and construed in accordance with the laws of [Jurisdiction],
                    without regard to its conflict of law principles. Any legal action must be brought within
                    one year of the cause of action arising.
                  </p>
                </div>

                {/* Changes to Terms */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Changes to Terms</h2>
                  <p className="text-white/70 leading-relaxed">
                    We may update these terms from time to time. Material changes will be communicated via email
                    or through a prominent notice on our platform. Your continued use of our services after such
                    changes constitutes acceptance of the new terms.
                  </p>
                </div>

                {/* Contact Information */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Contact Us</h2>
                  <p className="text-white/70 leading-relaxed mb-4">
                    If you have questions about these terms, please contact us:
                  </p>
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-white font-semibold mb-2">Legal Department</p>
                        <p className="text-white/70">legal@bionoryx.ai</p>
                      </div>
                      <div>
                        <p className="text-white font-semibold mb-2">General Support</p>
                        <p className="text-white/70">support@bionoryx.ai</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
