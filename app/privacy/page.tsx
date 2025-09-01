'use client'

import { motion } from 'framer-motion'
import { Shield, Eye, Lock, Users, FileText, AlertTriangle } from 'lucide-react'

export default function PrivacyPage() {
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
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 backdrop-blur-sm border border-blue-500/30 rounded-full mb-8">
                <Shield className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-blue-300">Privacy Policy</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Your Privacy
                <span className="block bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                  Matters to Us
                </span>
              </h1>

              <p className="text-xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed">
                We are committed to protecting your privacy and being transparent about how we collect, use, and protect your data.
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
                {/* Introduction */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <Eye className="w-6 h-6 text-blue-400" />
                    Introduction
                  </h2>
                  <p className="text-white/70 leading-relaxed mb-4">
                    Bionoryx AI ("we," "our," or "us") respects your privacy and is committed to protecting your personal data.
                    This privacy policy will inform you about how we look after your personal data when you visit our website
                    and use our services, and tell you about your privacy rights and how the law protects you.
                  </p>
                  <p className="text-white/70 leading-relaxed">
                    This privacy policy is provided in a layered format so you can click through to the specific areas set out below.
                  </p>
                </div>

                {/* Data Collection */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <FileText className="w-6 h-6 text-green-400" />
                    What Data We Collect
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3">Personal Data</h3>
                      <ul className="text-white/70 space-y-2 ml-6">
                        <li>• Name, email address, and contact information</li>
                        <li>• Restaurant information and business details</li>
                        <li>• Payment information (processed securely by third parties)</li>
                        <li>• User preferences and settings</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3">Usage Data</h3>
                      <ul className="text-white/70 space-y-2 ml-6">
                        <li>• How you interact with our platform</li>
                        <li>• Features you use and time spent</li>
                        <li>• Device information and browser data</li>
                        <li>• Performance metrics and error logs</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* How We Use Data */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <Users className="w-6 h-6 text-purple-400" />
                    How We Use Your Data
                  </h2>
                  <p className="text-white/70 leading-relaxed mb-4">We use your data to:</p>
                  <ul className="text-white/70 space-y-2 ml-6">
                    <li>• Provide and maintain our AI-powered restaurant management services</li>
                    <li>• Process transactions and manage your account</li>
                    <li>• Improve our AI algorithms and service quality</li>
                    <li>• Communicate with you about your account and our services</li>
                    <li>• Send you marketing communications (with your consent)</li>
                    <li>• Ensure platform security and prevent fraud</li>
                    <li>• Comply with legal obligations</li>
                  </ul>
                </div>

                {/* Data Sharing */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <AlertTriangle className="w-6 h-6 text-yellow-400" />
                    Data Sharing and Disclosure
                  </h2>
                  <p className="text-white/70 leading-relaxed mb-4">
                    We do not sell, trade, or rent your personal information to third parties. We may share your data only in the following circumstances:
                  </p>
                  <ul className="text-white/70 space-y-2 ml-6">
                    <li>• With your explicit consent</li>
                    <li>• To comply with legal obligations</li>
                    <li>• To protect our rights and prevent fraud</li>
                    <li>• With trusted service providers who assist our operations (under strict confidentiality agreements)</li>
                    <li>• In connection with a business transfer or acquisition</li>
                  </ul>
                </div>

                {/* Data Security */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <Lock className="w-6 h-6 text-red-400" />
                    Data Security
                  </h2>
                  <p className="text-white/70 leading-relaxed mb-4">
                    We implement industry-leading security measures to protect your data:
                  </p>
                  <ul className="text-white/70 space-y-2 ml-6">
                    <li>• End-to-end encryption for all data transmission</li>
                    <li>• AES-256 encryption for data at rest</li>
                    <li>• Regular security audits and penetration testing</li>
                    <li>• Multi-factor authentication for all accounts</li>
                    <li>• Secure data centers with 24/7 monitoring</li>
                    <li>• Regular backups with disaster recovery procedures</li>
                  </ul>
                </div>

                {/* Your Rights */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <Shield className="w-6 h-6 text-green-400" />
                    Your Rights and Choices
                  </h2>
                  <p className="text-white/70 leading-relaxed mb-4">You have the right to:</p>
                  <ul className="text-white/70 space-y-2 ml-6">
                    <li>• Access your personal data</li>
                    <li>• Correct inaccurate data</li>
                    <li>• Delete your data (right to be forgotten)</li>
                    <li>• Export your data (data portability)</li>
                    <li>• Object to processing or restrict processing</li>
                    <li>• Withdraw consent at any time</li>
                    <li>• Lodge a complaint with supervisory authorities</li>
                  </ul>
                </div>

                {/* Cookies */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Cookies and Tracking</h2>
                  <p className="text-white/70 leading-relaxed mb-4">
                    We use cookies and similar technologies to enhance your experience, analyze usage, and improve our services.
                    You can control cookie preferences through your browser settings.
                  </p>
                  <p className="text-white/70 leading-relaxed">
                    Essential cookies are required for the platform to function. Analytics cookies help us understand
                    how you use our service. Marketing cookies are used to deliver relevant advertisements.
                  </p>
                </div>

                {/* Data Retention */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Data Retention</h2>
                  <p className="text-white/70 leading-relaxed mb-4">
                    We retain your personal data only as long as necessary for the purposes outlined in this policy,
                    unless a longer retention period is required by law.
                  </p>
                  <ul className="text-white/70 space-y-2 ml-6">
                    <li>• Account data: Retained while your account is active and for 3 years after deactivation</li>
                    <li>• Transaction data: Retained for 7 years for tax and legal compliance</li>
                    <li>• Analytics data: Anonymized after 2 years</li>
                    <li>• Marketing data: Retained until you unsubscribe or withdraw consent</li>
                  </ul>
                </div>

                {/* International Transfers */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">International Data Transfers</h2>
                  <p className="text-white/70 leading-relaxed">
                    Your data may be transferred to and processed in countries other than your own. We ensure that
                    such transfers comply with applicable data protection laws and implement appropriate safeguards,
                    including standard contractual clauses and adequacy decisions.
                  </p>
                </div>

                {/* Contact Information */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Contact Us</h2>
                  <p className="text-white/70 leading-relaxed mb-4">
                    If you have any questions about this privacy policy or our data practices, please contact us:
                  </p>
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-white font-semibold mb-2">Data Protection Officer</p>
                        <p className="text-white/70">privacy@bionoryx.ai</p>
                      </div>
                      <div>
                        <p className="text-white font-semibold mb-2">General Inquiries</p>
                        <p className="text-white/70">support@bionoryx.ai</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Changes to Policy */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Changes to This Policy</h2>
                  <p className="text-white/70 leading-relaxed">
                    We may update this privacy policy from time to time. We will notify you of any material changes
                    by email or through a prominent notice on our website. Your continued use of our services after
                    such modifications constitutes acceptance of the updated policy.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
