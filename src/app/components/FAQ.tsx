import { motion } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useState } from 'react';

export function FAQ({ darkMode }: { darkMode: boolean }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'When should I file my Income Tax Return (ITR)?',
      answer:
        "For individuals, the deadline is typically July 31st of the assessment year. However, it's advisable to file early to avoid last-minute rush and potential penalties.",
    },
    {
      question: 'What are the benefits of GST registration?',
      answer:
        'GST registration provides legal recognition, enables input tax credit claims, allows interstate business operations, builds credibility with customers, and is mandatory for businesses with turnover above ₹40 lakhs (₹20 lakhs for special category states).',
    },
    {
      question: 'How does a Digital Signature (DSC) work?',
      answer:
        'A Digital Signature Certificate (DSC) is the electronic equivalent of a physical signature. It uses cryptographic algorithms to ensure document authenticity and is mandatory for filing income tax returns, company registrations, and various government forms.',
    },
    {
      question: 'What documents are required for GST Registration?',
      answer:
        'You need PAN card, Aadhaar card, business registration proof, address proof of business premises, bank account details, photographs, and a board resolution (for companies).',
    },
    {
      question: 'What is TDS and who needs to file TDS returns?',
      answer:
        'TDS (Tax Deducted at Source) is tax collected at the source of income. Any individual or entity making specified payments (like salary, rent, professional fees) exceeding prescribed limits must deduct TDS and file quarterly returns.',
    },
    {
      question: 'How can I claim deductions under Section 80C?',
      answer:
        'Section 80C allows deductions up to ₹1.5 lakhs for investments in PPF, ELSS, life insurance premiums, EPF contributions, home loan principal repayment, tuition fees, and more.',
    },
    {
      question: 'What is MSME/Udyam Registration and its benefits?',
      answer:
        'Udyam Registration is for Micro, Small & Medium Enterprises. Benefits include easier bank loan access, lower interest rates, government subsidy eligibility, protection against delayed payments, and various tax benefits.',
    },
    {
      question: 'Do I need to maintain books of accounts?',
      answer:
        'Businesses with turnover exceeding specified limits must maintain proper books of accounts. For professionals, if gross receipts exceed ₹1.5 lakhs in any of the preceding 3 years, books must be maintained.',
    },
  ];

  return (
    <section
      id="faq"
      className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div
            className={`inline-block px-4 py-2 rounded-full mb-4 ${
              darkMode
                ? 'bg-gray-800 text-blue-400'
                : 'bg-blue-100 text-blue-700'
            }`}
          >
            <HelpCircle className="w-4 h-4 inline mr-2" />
            Frequently Asked Questions
          </div>

          <h2 className={`${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
            Got Questions? We've Got Answers
          </h2>

          <p
            className={`${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            } max-w-2xl mx-auto`}
          >
            Find answers to common questions about our services
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`rounded-xl overflow-hidden transition-shadow ${
                darkMode
                  ? 'bg-gray-800 border border-gray-700 hover:shadow-gray-900'
                  : 'bg-white border border-gray-200 hover:shadow-lg'
              }`}
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className={`w-full px-6 py-4 flex items-center justify-between text-left transition-colors ${
                  darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
                }`}
              >
                <span
                  className={`pr-8 ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {faq.question}
                </span>

                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-blue-600 flex-shrink-0" />
                </motion.div>
              </button>

              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div
                  className={`px-6 pb-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}
                >
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-4`}>
            Still have questions?
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Contact Our Experts
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
