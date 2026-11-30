import { motion } from 'framer-motion';

const sections = [
  {
    title: 'Introduction',
    content: `This Privacy Policy explains how DreamHouse ("we," "us," or "our") collects, uses, and protects your personal information when you use our platform. We are committed to ensuring the privacy and security of your personal and financial information, including cryptocurrency transactions.`,
  },
  {
    title: 'Information We Collect',
    content: `We collect information that you provide directly to us, including:

• Personal identification information (name, email address, phone number)
• Government-issued ID for KYC verification
• Cryptocurrency wallet addresses
• Investment preferences and history
• Communication records with our platform

We also automatically collect certain information about your device and how you interact with our platform, including:

• IP address and device identifiers
• Browser type and operating system
• Usage data and interaction with our services
• Blockchain transaction data`,
  },
  {
    title: 'How We Use Your Information',
    content: `We use the collected information for:

• Processing your property investments and cryptocurrency transactions
• Verifying your identity and preventing fraud
• Providing customer support and responding to inquiries
• Sending important updates about your investments
• Improving our platform and services
• Complying with legal and regulatory requirements

All data processing is conducted in accordance with applicable laws and regulations.`,
  },
  {
    title: 'Cryptocurrency Transaction Privacy',
    content: `While blockchain transactions are publicly visible, we implement additional privacy measures:

• We never share your wallet addresses publicly
• Transaction details are encrypted in our database
• We use separate wallet addresses for each transaction
• Smart contracts are audited for privacy vulnerabilities

Please note that blockchain transactions are irreversible and publicly recorded on the respective networks.`,
  },
  {
    title: 'Data Security',
    content: `We implement robust security measures to protect your information:

• End-to-end encryption for sensitive data
• Regular security audits and penetration testing
• Multi-factor authentication
• Secure cold storage for cryptocurrency assets
• Regular backup and disaster recovery procedures

Despite our best efforts, no method of transmission over the Internet is 100% secure.`,
  },
  {
    title: 'Information Sharing',
    content: `We may share your information with:

• Property management partners for investment processing
• Identity verification services for KYC compliance
• Legal authorities when required by law
• Service providers who assist in platform operations

We never sell your personal information to third parties.`,
  },
  {
    title: 'Your Rights',
    content: `You have the right to:

• Access your personal information
• Correct inaccurate information
• Request deletion of your data (where legally possible)
• Opt-out of marketing communications
• Export your data in a portable format

Contact our privacy team to exercise these rights.`,
  },
  {
    title: 'Cookies and Tracking',
    content: `We use cookies and similar technologies to:

• Maintain your session security
• Remember your preferences
• Analyze platform usage
• Improve user experience

You can control cookie settings through your browser preferences.`,
  },
  {
    title: 'Changes to Privacy Policy',
    content: `We may update this Privacy Policy periodically. Significant changes will be notified through:

• Email notifications
• Platform announcements
• Website updates

Continue using our platform after changes constitutes acceptance of the updated policy.`,
  },
  {
    title: 'Contact Us',
    content: `For privacy-related inquiries:

Email: privacy@dreaminghouse.org
Address: 318 W Adams St, Chicago, IL 60606

We aim to respond to all inquiries within 48 hours.`,
  },
];

function Privacy() {
  return (
    <div>
      <section className="border-b border-white/5">
        <div className="container py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <p className="section-label">Legal</p>
            <h1 className="section-title mt-3">Privacy policy</h1>
            <p className="mt-4 max-w-xl text-ink-400">
              How DreamHouse handles personal data, wallet addresses, and AI/analytics signals
              across our 3D, investment, and marketplace experiences.
            </p>
            <p className="mt-3 text-sm text-ink-500">Last updated: March 15, 2024</p>
          </motion.div>
        </div>
      </section>

      <section className="container max-w-3xl py-12 sm:py-16">
        <div className="glass space-y-0 divide-y divide-white/5 overflow-hidden px-6 sm:px-8">
          {sections.map((section, index) => (
            <motion.article
              key={section.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(index * 0.04, 0.3) }}
              className="py-8"
            >
              <h2 className="font-display text-xl font-semibold text-white">
                {section.title}
              </h2>
              <div className="mt-4 whitespace-pre-line text-sm leading-relaxed text-ink-400">
                {section.content}
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Privacy;
